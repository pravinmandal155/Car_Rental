import express from 'express';
import { body, validationResult, query } from 'express-validator';
import Booking from '../models/Booking.js';
import Car from '../models/Car.js';
import { protect, authorize, checkOwnership } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all bookings (with filters)
// @route   GET /api/bookings
// @access  Private
router.get('/', protect, [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100'),
  query('status')
    .optional()
    .isIn(['pending', 'confirmed', 'active', 'completed', 'cancelled', 'no-show'])
    .withMessage('Invalid status'),
  query('sort')
    .optional()
    .isIn(['startDate', '-startDate', 'endDate', '-endDate', 'createdAt', '-createdAt'])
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
      status,
      sort = '-createdAt'
    } = req.query;

    // Build filter object
    const filter = {};

    // Regular users can only see their own bookings
    if (req.user.role === 'customer') {
      filter.user = req.user.id;
    }

    if (status) filter.status = status;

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
    const bookings = await Booking.find(filter)
      .populate('user', 'firstName lastName email')
      .populate('car', 'name brand model year images')
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await Booking.countDocuments(filter);

    // Calculate pagination info
    const totalPages = Math.ceil(total / parseInt(limit));
    const hasNextPage = parseInt(page) < totalPages;
    const hasPrevPage = parseInt(page) > 1;

    res.json({
      success: true,
      data: {
        bookings,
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
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
router.get('/:id', protect, checkOwnership(Booking), async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('user', 'firstName lastName email phone')
      .populate('car', 'name brand model year images licensePlate vin');

    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    res.json({
      success: true,
      data: { booking }
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
router.post('/', protect, [
  body('carId')
    .isMongoId()
    .withMessage('Valid car ID is required'),
  body('startDate')
    .isISO8601()
    .withMessage('Valid start date is required')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('Start date must be in the future');
      }
      return true;
    }),
  body('endDate')
    .isISO8601()
    .withMessage('Valid end date is required')
    .custom((value, { req }) => {
      if (new Date(value) <= new Date(req.body.startDate)) {
        throw new Error('End date must be after start date');
      }
      return true;
    }),
  body('pickupLocation')
    .isObject()
    .withMessage('Pickup location is required'),
  body('pickupLocation.address')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Pickup address is required'),
  body('pickupLocation.city')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Pickup city is required'),
  body('pickupLocation.state')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Pickup state is required'),
  body('pickupLocation.zipCode')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Pickup ZIP code is required'),
  body('returnLocation')
    .isObject()
    .withMessage('Return location is required'),
  body('returnLocation.address')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Return address is required'),
  body('returnLocation.city')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Return city is required'),
  body('returnLocation.state')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Return state is required'),
  body('returnLocation.zipCode')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Return ZIP code is required'),
  body('driverInfo.licenseNumber')
    .trim()
    .isLength({ min: 1 })
    .withMessage('Driver license number is required'),
  body('driverInfo.licenseExpiry')
    .isISO8601()
    .withMessage('Valid license expiry date is required')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('License must not be expired');
      }
      return true;
    }),
  body('driverInfo.licenseState')
    .trim()
    .isLength({ min: 1 })
    .withMessage('License state is required'),
  body('driverInfo.age')
    .isInt({ min: 18 })
    .withMessage('Driver must be at least 18 years old'),
  body('driverInfo.drivingExperience')
    .isInt({ min: 0 })
    .withMessage('Driving experience must be a positive number'),
  body('payment.method')
    .isIn(['credit-card', 'debit-card', 'paypal', 'cash', 'bank-transfer'])
    .withMessage('Invalid payment method')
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
      carId,
      startDate,
      endDate,
      pickupLocation,
      returnLocation,
      driverInfo,
      additionalDrivers = [],
      insurance = { type: 'basic' },
      extras = [],
      payment
    } = req.body;

    // Check if car exists and is available
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({
        success: false,
        error: 'Car not found'
      });
    }

    if (!car.isActive || car.status !== 'available') {
      return res.status(400).json({
        success: false,
        error: 'Car is not available for booking'
      });
    }

    // Check if car is available for the requested dates
    const conflictingBooking = await Booking.findOne({
      car: carId,
      status: { $in: ['confirmed', 'active'] },
      $or: [
        {
          startDate: { $lte: new Date(endDate) },
          endDate: { $gte: new Date(startDate) }
        }
      ]
    });

    if (conflictingBooking) {
      return res.status(400).json({
        success: false,
        error: 'Car is not available for the selected dates'
      });
    }

    // Calculate duration
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Calculate pricing
    const basePrice = car.pricePerDay * diffDays;
    let totalPrice = basePrice;

    // Add insurance cost
    const insuranceCosts = {
      basic: 15,
      standard: 25,
      premium: 40,
      none: 0
    };
    const insuranceCost = insuranceCosts[insurance.type] * diffDays;
    totalPrice += insuranceCost;

    // Add extras cost
    const extrasCost = extras.reduce((total, extra) => total + (extra.cost * extra.quantity), 0);
    totalPrice += extrasCost;

    // Add additional drivers cost
    const additionalDriversCost = additionalDrivers.reduce((total, driver) => total + driver.additionalCost, 0);
    totalPrice += additionalDriversCost;

    // Add taxes (example: 8.5%)
    const taxes = totalPrice * 0.085;
    totalPrice += taxes;

    // Create booking
    const booking = await Booking.create({
      user: req.user.id,
      car: carId,
      startDate,
      endDate,
      pickupLocation,
      returnLocation,
      duration: { days: diffDays },
      pricing: {
        basePrice,
        dailyRate: car.pricePerDay,
        insuranceCost,
        additionalFees: extrasCost + additionalDriversCost,
        taxes,
        totalPrice
      },
      driverInfo,
      additionalDrivers,
      insurance: {
        ...insurance,
        cost: insuranceCost
      },
      extras,
      payment: {
        ...payment,
        amount: totalPrice
      }
    });

    // Populate booking with car and user details
    await booking.populate('car', 'name brand model year images');
    await booking.populate('user', 'firstName lastName email');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private (Admin/Manager or booking owner)
router.put('/:id/status', protect, [
  body('status')
    .isIn(['pending', 'confirmed', 'active', 'completed', 'cancelled', 'no-show'])
    .withMessage('Invalid status'),
  body('reason')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Reason must be less than 500 characters')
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

    const { status, reason } = req.body;

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    // Check authorization
    if (req.user.role === 'customer' && booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this booking'
      });
    }

    // Update booking status
    booking.status = status;

    // Handle cancellation
    if (status === 'cancelled') {
      booking.cancellation = {
        reason: reason || 'Cancelled by user',
        cancelledBy: req.user.role === 'customer' ? 'customer' : 'staff',
        cancelledAt: new Date(),
        cancellationFee: booking.calculateCancellationFee(),
        refundAmount: booking.pricing.totalPrice - booking.calculateCancellationFee()
      };
    }

    await booking.save();

    // Update car status if needed
    if (status === 'confirmed' || status === 'active') {
      await Car.findByIdAndUpdate(booking.car, { status: 'rented' });
    } else if (status === 'completed' || status === 'cancelled') {
      await Car.findByIdAndUpdate(booking.car, { status: 'available' });
    }

    res.json({
      success: true,
      message: 'Booking status updated successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Cancel booking
// @route   POST /api/bookings/:id/cancel
// @access  Private (Booking owner or admin)
router.post('/:id/cancel', protect, [
  body('reason')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Reason must be less than 500 characters')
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

    const { reason } = req.body;

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    // Check authorization
    if (req.user.role === 'customer' && booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to cancel this booking'
      });
    }

    // Check if booking can be cancelled
    if (!booking.canBeCancelled()) {
      return res.status(400).json({
        success: false,
        error: 'Booking cannot be cancelled at this time'
      });
    }

    // Cancel booking
    booking.status = 'cancelled';
    booking.cancellation = {
      reason: reason || 'Cancelled by user',
      cancelledBy: req.user.role === 'customer' ? 'customer' : 'staff',
      cancelledAt: new Date(),
      cancellationFee: booking.calculateCancellationFee(),
      refundAmount: booking.pricing.totalPrice - booking.calculateCancellationFee()
    };

    await booking.save();

    // Update car status
    await Car.findByIdAndUpdate(booking.car, { status: 'available' });

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: {
        booking,
        cancellationFee: booking.cancellation.cancellationFee,
        refundAmount: booking.cancellation.refundAmount
      }
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

// @desc    Rate booking
// @route   POST /api/bookings/:id/rate
// @access  Private (Booking owner)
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

    const { score, comment } = req.body;

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        error: 'Booking not found'
      });
    }

    // Check if user owns the booking
    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to rate this booking'
      });
    }

    // Check if booking is completed
    if (booking.status !== 'completed') {
      return res.status(400).json({
        success: false,
        error: 'Can only rate completed bookings'
      });
    }

    // Update booking rating
    booking.rating = {
      score,
      comment,
      ratedAt: new Date()
    };

    await booking.save();

    // Update car rating
    await booking.populate('car');
    await booking.car.updateAverageRating(score);

    res.json({
      success: true,
      message: 'Rating submitted successfully',
      data: { booking }
    });
  } catch (error) {
    console.error('Rate booking error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error'
    });
  }
});

export default router; 