import mongoose from 'mongoose';

const carSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Car name is required'],
    trim: true,
    maxlength: [100, 'Car name cannot exceed 100 characters']
  },
  brand: {
    type: String,
    required: [true, 'Brand is required'],
    trim: true
  },
  model: {
    type: String,
    required: [true, 'Model is required'],
    trim: true
  },
  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: [1900, 'Year must be after 1900'],
    max: [new Date().getFullYear() + 1, 'Year cannot be in the future']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['economy', 'compact', 'midsize', 'fullsize', 'luxury', 'suv', 'minivan', 'sports', 'electric', 'hybrid']
  },
  transmission: {
    type: String,
    required: [true, 'Transmission type is required'],
    enum: ['automatic', 'manual']
  },
  fuelType: {
    type: String,
    required: [true, 'Fuel type is required'],
    enum: ['gasoline', 'diesel', 'electric', 'hybrid', 'hydrogen']
  },
  seats: {
    type: Number,
    required: [true, 'Number of seats is required'],
    min: [1, 'Car must have at least 1 seat'],
    max: [15, 'Car cannot have more than 15 seats']
  },
  doors: {
    type: Number,
    required: [true, 'Number of doors is required'],
    min: [2, 'Car must have at least 2 doors'],
    max: [5, 'Car cannot have more than 5 doors']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  pricePerDay: {
    type: Number,
    required: [true, 'Price per day is required'],
    min: [0, 'Price per day cannot be negative']
  },
  pricePerWeek: {
    type: Number,
    min: [0, 'Price per week cannot be negative']
  },
  pricePerMonth: {
    type: Number,
    min: [0, 'Price per month cannot be negative']
  },
  mileage: {
    type: Number,
    required: [true, 'Mileage is required'],
    min: [0, 'Mileage cannot be negative']
  },
  mileageLimit: {
    type: Number,
    default: 100, // miles per day
    min: [0, 'Mileage limit cannot be negative']
  },
  color: {
    type: String,
    required: [true, 'Color is required'],
    trim: true
  },
  licensePlate: {
    type: String,
    required: [true, 'License plate is required'],
    unique: true,
    trim: true,
    uppercase: true
  },
  vin: {
    type: String,
    required: [true, 'VIN is required'],
    unique: true,
    trim: true,
    uppercase: true,
    validate: {
      validator: function(v) {
        return /^[A-HJ-NPR-Z0-9]{17}$/.test(v);
      },
      message: 'VIN must be exactly 17 characters and contain only valid characters'
    }
  },
  images: [{
    url: {
      type: String,
      required: true
    },
    alt: String,
    isPrimary: {
      type: Boolean,
      default: false
    }
  }],
  features: [{
    type: String,
    enum: [
      'air-conditioning', 'bluetooth', 'gps', 'backup-camera', 'parking-sensors',
      'cruise-control', 'heated-seats', 'leather-seats', 'sunroof', 'all-wheel-drive',
      'four-wheel-drive', 'child-seat', 'roof-rack', 'bike-rack', 'ski-rack',
      'usb-charging', 'apple-carplay', 'android-auto', 'wifi-hotspot', 'satellite-radio',
      'autopilot', 'electric-vehicle', 'hybrid-system', 'premium-sound', 'navigation',
      'remote-start', 'blind-spot-monitoring', 'lane-departure-warning', 'adaptive-cruise-control'
    ]
  }],
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  specifications: {
    engine: {
      size: String,
      cylinders: Number,
      horsepower: Number,
      torque: Number
    },
    dimensions: {
      length: Number,
      width: Number,
      height: Number,
      wheelbase: Number
    },
    weight: Number,
    fuelCapacity: Number,
    trunkCapacity: Number
  },
  location: {
    address: {
      type: String,
      required: [true, 'Location address is required']
    },
    city: {
      type: String,
      required: [true, 'City is required']
    },
    state: {
      type: String,
      required: [true, 'State is required']
    },
    zipCode: {
      type: String,
      required: [true, 'ZIP code is required']
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  status: {
    type: String,
    enum: ['available', 'rented', 'maintenance', 'out-of-service'],
    default: 'available'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  maintenanceHistory: [{
    date: {
      type: Date,
      required: true
    },
    type: {
      type: String,
      enum: ['oil-change', 'tire-rotation', 'brake-service', 'engine-repair', 'other'],
      required: true
    },
    description: String,
    cost: Number,
    mileage: Number,
    performedBy: String
  }],
  insurance: {
    provider: String,
    policyNumber: String,
    expiryDate: Date,
    coverage: {
      liability: Number,
      collision: Number,
      comprehensive: Number
    }
  },
  registration: {
    number: String,
    expiryDate: Date,
    state: String
  },
  lastInspection: {
    date: Date,
    result: {
      type: String,
      enum: ['pass', 'fail', 'pending']
    },
    notes: String
  },
  ratings: {
    average: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    count: {
      type: Number,
      default: 0
    }
  },
  tags: [String],
  specialOffers: [{
    title: String,
    description: String,
    discountPercentage: Number,
    validFrom: Date,
    validTo: Date,
    isActive: {
      type: Boolean,
      default: true
    }
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
carSchema.index({ brand: 1, model: 1 });
carSchema.index({ category: 1 });
carSchema.index({ status: 1 });
carSchema.index({ isActive: 1 });
// carSchema.index({ location: '2dsphere' }); // Removed due to GeoJSON format issues
carSchema.index({ pricePerDay: 1 });
carSchema.index({ 'ratings.average': -1 });

// Virtual for full car name
carSchema.virtual('fullName').get(function() {
  return `${this.year} ${this.brand} ${this.model}`;
});

// Virtual for primary image
carSchema.virtual('primaryImage').get(function() {
  const primary = this.images.find(img => img.isPrimary);
  return primary ? primary.url : (this.images.length > 0 ? this.images[0].url : null);
});

// Virtual for car age
carSchema.virtual('age').get(function() {
  return new Date().getFullYear() - this.year;
});

// Method to check if car is available for booking
carSchema.methods.isAvailableForBooking = function(startDate, endDate) {
  if (this.status !== 'available' || !this.isActive) {
    return false;
  }
  
  // Additional logic can be added here to check against existing bookings
  return true;
};

// Method to update average rating
carSchema.methods.updateAverageRating = function(newRating) {
  const totalRating = this.ratings.average * this.ratings.count + newRating;
  this.ratings.count += 1;
  this.ratings.average = totalRating / this.ratings.count;
  return this.save();
};

// Pre-save middleware to ensure only one primary image
carSchema.pre('save', function(next) {
  if (this.images && this.images.length > 0) {
    const primaryImages = this.images.filter(img => img.isPrimary);
    if (primaryImages.length > 1) {
      // Keep only the first primary image
      let foundPrimary = false;
      this.images.forEach(img => {
        if (img.isPrimary && !foundPrimary) {
          foundPrimary = true;
        } else if (img.isPrimary) {
          img.isPrimary = false;
        }
      });
    }
  }
  next();
});

// Ensure virtual fields are serialized
carSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    return ret;
  }
});

export default mongoose.model('Car', carSchema); 