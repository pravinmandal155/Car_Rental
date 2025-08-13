import express from 'express';
import { body, validationResult, query } from 'express-validator';
import Car from '../models/Car.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all cars with filtering and pagination
// @route   GET /api/cars
// @access  Public
router.get('/', optionalAuth, [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('category')
    .optional()
    .isIn(['economy', 'compact', 'midsize', 'fullsize', 'luxury', 'suv', 'minivan', 'sports', 'electric', 'hybrid'])
    .withMessage('Invalid category'),
  query('brand')
    .optional()
    .trim()
    .isLength({ min: 1 })
    .withMessage('Brand cannot be empty'),
  query('minPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Min price must be a positive number'),
  query('maxPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Max price must be a positive number'),
  query('transmission')
    .optional()
    .isIn(['automatic', 'manual'])
    .withMessage('Invalid transmission type'),
  query('fuelType')
    .optional()
    .isIn(['gasoline', 'diesel', 'electric', 'hybrid', 'hydrogen'])
    .withMessage('Invalid fuel type'),
  query('seats')
    .optional()
    .isInt({ min: 1, max: 15 })
    .withMessage('Seats must be between 1 and 15'),
  query('sort')
    .optional()
    .isIn(['price', '-price', 'name', '-name', 'year', '-year', 'rating', '-rating'])
    .withMessage('Invalid sort parameter')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: errors.array()[0].msg
      });
    }

    const {
      page = 1,
      limit = 10,
      category,
      brand,
      minPrice,
      maxPrice,
      transmission,
      fuelType,
      seats,
      sort = 'name',
      search
    } = req.query;

    // Build filter object
    const filter = { isActive: true, status: 'available' };

    if (category) filter.category = category;
    if (brand) filter.brand = { $regex: brand, $options: 'i' };
    if (transmission) filter.transmission = transmission;
    if (fuelType) filter.fuelType = fuelType;
    if (seats) filter.seats = { $gte: parseInt(seats) };

    // Price range filter
    if (minPrice || maxPrice) {
      filter.pricePerDay = {};
      if (minPrice) filter.pricePerDay.$gte = parseFloat(minPrice);
      if (maxPrice) filter.pricePerDay.$lte = parseFloat(maxPrice);
    }

    // Search filter
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build sort object
    const sortObj = {};
    if (sort.startsWith('-')) {
      sortObj[sort.slice(1)] = -1;
    } else {
      sortObj[sort] = 1;
    }

    // Execute query
    const cars = await Car.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('ratings');

    // Get total count for pagination
    const total = await Car.countDocuments(filter);

    // Calculate pagination info
    const totalPages = Math.ceil(total / parseInt(limit));
    const hasNextPage = parseInt(page) < totalPages;
    const hasPrevPage = parseInt(page) > 1;

    res.json({
      success: true,
      data: {
        cars,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalItems: total,
          itemsPerPage: parseInt(limit),
          hasNextPage,
          hasPrevPage
        }
      }
    });
  } catch (error) {
    console.error('Get cars error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id)
      .populate('ratings');

    if (!car) {
      return res.status(404).json({
        success: false,
        error: 'Car not found'
      });
    }

    if (!car.isActive) {
      return res.status(404).json({
        success: false,
        error: 'Car not available'
      });
    }

    res.json({
      success: true,
      data: { car }
    });
  } catch (error) {
    console.error('Get car error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Create new car
// @route   POST /api/cars
// @access  Private (Admin/Manager only)
router.post('/', protect, authorize('admin', 'manager'), [
  body('name')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Car name is required and must be less than 100 characters'),
  body('brand')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Brand is required'),
  body('model')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Model is required'),
  body('year')
    .isInt({ min: 1900, max: new Date().getFullYear() + 1 })
    .withMessage('Year must be between 1900 and next year'),
  body('category')
    .isIn(['economy', 'compact', 'midsize', 'fullsize', 'luxury', 'suv', 'minivan', 'sports', 'electric', 'hybrid'])
    .withMessage('Invalid category'),
  body('transmission')
    .isIn(['automatic', 'manual'])
    .withMessage('Invalid transmission type'),
  body('fuelType')
    .isIn(['gasoline', 'diesel', 'electric', 'hybrid', 'hydrogen'])
    .withMessage('Invalid fuel type'),
  body('seats')
    .isInt({ min: 1, max: 15 })
    .withMessage('Seats must be between 1 and 15'),
  body('doors')
    .isInt({ min: 2, max: 5 })
    .withMessage('Doors must be between 2 and 5'),
  body('pricePerDay')
    .isFloat({ min: 0 })
    .withMessage('Price per day must be a positive number'),
  body('mileage')
    .isFloat({ min: 0 })
    .withMessage('Mileage must be a positive number'),
  body('color')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Color is required'),
  body('licensePlate')
    .trim()
    .isLength({ min: 1 })
    .withMessage('License plate is required'),
  body('vin')
    .trim()
    .isLength({ min: 17, max: 17 })
    .withMessage('VIN must be exactly 17 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Description must be between 10 and 1000 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: errors.array()[0].msg
      });
    }

    // Check if license plate or VIN already exists
    const existingCar = await Car.findOne({
      $or: [
        { licensePlate: req.body.licensePlate.toUpperCase() },
        { vin: req.body.vin.toUpperCase() }
      ]
    });

    if (existingCar) {
      return res.status(400).json({
        success: false,
        error: 'Car with this license plate or VIN already exists'
      });
    }

    const car = await Car.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Car created successfully',
      data: { car }
    });
  } catch (error) {
    console.error('Create car error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Update car
// @route   PUT /api/cars/:id
// @access  Private (Admin/Manager only)
router.put('/:id', protect, authorize('admin', 'manager'), [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Car name must be less than 100 characters'),
  body('pricePerDay')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price per day must be a positive number'),
  body('status')
    .optional()
    .isIn(['available', 'rented', 'maintenance', 'out-of-service'])
    .withMessage('Invalid status')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: errors.array()[0].msg
      });
    }

    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        error: 'Car not found'
      });
    }

    // Update car
    const updatedCar = await Car.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Car updated successfully',
      data: { car: updatedCar }
    });
  } catch (error) {
    console.error('Update car error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Delete car
// @route   DELETE /api/cars/:id
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        error: 'Car not found'
      });
    }

    // Soft delete - set isActive to false
    car.isActive = false;
    await car.save();

    res.json({
      success: true,
      message: 'Car deleted successfully'
    });
  } catch (error) {
    console.error('Delete car error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Get car categories
// @route   GET /api/cars/categories
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Car.distinct('category');
    
    res.json({
      success: true,
      data: { categories }
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Get car brands
// @route   GET /api/cars/brands
// @access  Public
router.get('/brands', async (req, res) => {
  try {
    const brands = await Car.distinct('brand');
    
    res.json({
      success: true,
      data: { brands }
    });
  } catch (error) {
    console.error('Get brands error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Rate a car
// @route   POST /api/cars/:id/rate
// @access  Private
router.post('/:id/rate', protect, [
  body('score')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('comment')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Comment must be less than 500 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        error: errors.array()[0].msg
      });
    }

    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({
        success: false,
        error: 'Car not found'
      });
    }

    const { score, comment } = req.body;

    // Update car rating
    await car.updateAverageRating(score);

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      data: {
        newAverage: car.ratings.average,
        totalRatings: car.ratings.count
      }
    });
  } catch (error) {
    console.error('Rate car error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

export default router; 