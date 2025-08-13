import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: [true, 'Car is required']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required'],
    validate: {
      validator: function(v) {
        return v > new Date();
      },
      message: 'Start date must be in the future'
    }
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required'],
    validate: {
      validator: function(v) {
        return v > this.startDate;
      },
      message: 'End date must be after start date'
    }
  },
  pickupLocation: {
    address: {
      type: String,
      required: [true, 'Pickup address is required']
    },
    city: {
      type: String,
      required: [true, 'Pickup city is required']
    },
    state: {
      type: String,
      required: [true, 'Pickup state is required']
    },
    zipCode: {
      type: String,
      required: [true, 'Pickup ZIP code is required']
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  returnLocation: {
    address: {
      type: String,
      required: [true, 'Return address is required']
    },
    city: {
      type: String,
      required: [true, 'Return city is required']
    },
    state: {
      type: String,
      required: [true, 'Return state is required']
    },
    zipCode: {
      type: String,
      required: [true, 'Return ZIP code is required']
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  duration: {
    days: {
      type: Number,
      required: true,
      min: [1, 'Booking must be at least 1 day']
    },
    hours: {
      type: Number,
      default: 0
    }
  },
  pricing: {
    basePrice: {
      type: Number,
      required: true,
      min: [0, 'Base price cannot be negative']
    },
    dailyRate: {
      type: Number,
      required: true,
      min: [0, 'Daily rate cannot be negative']
    },
    weeklyDiscount: {
      type: Number,
      default: 0,
      min: [0, 'Weekly discount cannot be negative'],
      max: [100, 'Weekly discount cannot exceed 100%']
    },
    monthlyDiscount: {
      type: Number,
      default: 0,
      min: [0, 'Monthly discount cannot be negative'],
      max: [100, 'Monthly discount cannot exceed 100%']
    },
    insuranceCost: {
      type: Number,
      default: 0,
      min: [0, 'Insurance cost cannot be negative']
    },
    additionalFees: {
      type: Number,
      default: 0,
      min: [0, 'Additional fees cannot be negative']
    },
    taxes: {
      type: Number,
      default: 0,
      min: [0, 'Taxes cannot be negative']
    },
    totalPrice: {
      type: Number,
      required: true,
      min: [0, 'Total price cannot be negative']
    },
    deposit: {
      type: Number,
      default: 0,
      min: [0, 'Deposit cannot be negative']
    }
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'active', 'completed', 'cancelled', 'no-show'],
    default: 'pending'
  },
  payment: {
    method: {
      type: String,
      enum: ['credit-card', 'debit-card', 'paypal', 'cash', 'bank-transfer'],
      required: [true, 'Payment method is required']
    },
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded', 'partial'],
      default: 'pending'
    },
    transactionId: String,
    paidAt: Date,
    amount: {
      type: Number,
      required: true,
      min: [0, 'Payment amount cannot be negative']
    }
  },
  driverInfo: {
    licenseNumber: {
      type: String,
      required: [true, 'Driver license number is required']
    },
    licenseExpiry: {
      type: Date,
      required: [true, 'License expiry date is required']
    },
    licenseState: {
      type: String,
      required: [true, 'License state is required']
    },
    age: {
      type: Number,
      required: [true, 'Driver age is required'],
      min: [18, 'Driver must be at least 18 years old']
    },
    drivingExperience: {
      type: Number,
      required: [true, 'Driving experience is required'],
      min: [0, 'Driving experience cannot be negative']
    }
  },
  additionalDrivers: [{
    name: {
      type: String,
      required: true
    },
    licenseNumber: {
      type: String,
      required: true
    },
    licenseExpiry: {
      type: Date,
      required: true
    },
    age: {
      type: Number,
      required: true,
      min: [18, 'Additional driver must be at least 18 years old']
    },
    additionalCost: {
      type: Number,
      default: 0
    }
  }],
  insurance: {
    type: {
      type: String,
      enum: ['basic', 'standard', 'premium', 'none'],
      default: 'basic'
    },
    coverage: {
      liability: Number,
      collision: Number,
      comprehensive: Number,
      personalAccident: Number,
      roadsideAssistance: Boolean
    },
    cost: {
      type: Number,
      default: 0
    }
  },
  extras: [{
    name: {
      type: String,
      required: true
    },
    description: String,
    cost: {
      type: Number,
      required: true,
      min: [0, 'Extra cost cannot be negative']
    },
    quantity: {
      type: Number,
      default: 1,
      min: [1, 'Quantity must be at least 1']
    }
  }],
  mileage: {
    start: {
      type: Number,
      min: [0, 'Start mileage cannot be negative']
    },
    end: {
      type: Number,
      min: [0, 'End mileage cannot be negative']
    },
    limit: {
      type: Number,
      default: 100, // miles per day
      min: [0, 'Mileage limit cannot be negative']
    },
    overage: {
      type: Number,
      default: 0,
      min: [0, 'Mileage overage cannot be negative']
    },
    overageCost: {
      type: Number,
      default: 0,
      min: [0, 'Overage cost cannot be negative']
    }
  },
  fuel: {
    startLevel: {
      type: String,
      enum: ['empty', 'quarter', 'half', 'three-quarters', 'full'],
      default: 'full'
    },
    endLevel: {
      type: String,
      enum: ['empty', 'quarter', 'half', 'three-quarters', 'full']
    },
    refuelCost: {
      type: Number,
      default: 0,
      min: [0, 'Refuel cost cannot be negative']
    }
  },
  notes: {
    customer: String,
    staff: String,
    pickup: String,
    return: String
  },
  cancellation: {
    reason: String,
    cancelledBy: {
      type: String,
      enum: ['customer', 'staff', 'system'],
      required: function() {
        return this.status === 'cancelled';
      }
    },
    cancelledAt: Date,
    refundAmount: {
      type: Number,
      default: 0,
      min: [0, 'Refund amount cannot be negative']
    },
    cancellationFee: {
      type: Number,
      default: 0,
      min: [0, 'Cancellation fee cannot be negative']
    }
  },
  rating: {
    score: {
      type: Number,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    comment: String,
    ratedAt: Date
  },
  documents: [{
    name: String,
    type: {
      type: String,
      enum: ['license', 'insurance', 'contract', 'receipt', 'other']
    },
    url: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  reminders: [{
    type: {
      type: String,
      enum: ['pickup', 'return', 'payment', 'review']
    },
    scheduledFor: Date,
    sent: {
      type: Boolean,
      default: false
    },
    sentAt: Date
  }]
}, {
  timestamps: true
});

// Indexes for better query performance
bookingSchema.index({ user: 1 });
bookingSchema.index({ car: 1 });
bookingSchema.index({ status: 1 });
bookingSchema.index({ startDate: 1 });
bookingSchema.index({ endDate: 1 });
bookingSchema.index({ 'payment.status': 1 });
bookingSchema.index({ createdAt: -1 });

// Virtual for booking duration in days
bookingSchema.virtual('durationInDays').get(function() {
  if (!this.startDate || !this.endDate) return 0;
  const diffTime = Math.abs(this.endDate - this.startDate);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
});

// Virtual for total extras cost
bookingSchema.virtual('totalExtrasCost').get(function() {
  return this.extras.reduce((total, extra) => total + (extra.cost * extra.quantity), 0);
});

// Virtual for total additional drivers cost
bookingSchema.virtual('totalAdditionalDriversCost').get(function() {
  return this.additionalDrivers.reduce((total, driver) => total + driver.additionalCost, 0);
});

// Virtual for is active booking
bookingSchema.virtual('isActive').get(function() {
  const now = new Date();
  return this.status === 'active' && this.startDate <= now && this.endDate >= now;
});

// Virtual for is upcoming booking
bookingSchema.virtual('isUpcoming').get(function() {
  const now = new Date();
  return this.status === 'confirmed' && this.startDate > now;
});

// Virtual for is past booking
bookingSchema.virtual('isPast').get(function() {
  const now = new Date();
  return this.endDate < now;
});

// Pre-save middleware to calculate duration and pricing
bookingSchema.pre('save', function(next) {
  if (this.startDate && this.endDate) {
    // Calculate duration
    const diffTime = Math.abs(this.endDate - this.startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    this.duration.days = diffDays;
    
    // Calculate pricing if not already set
    if (!this.pricing.totalPrice && this.pricing.dailyRate) {
      this.pricing.basePrice = this.pricing.dailyRate * diffDays;
      
      // Apply discounts
      let finalPrice = this.pricing.basePrice;
      
      if (diffDays >= 7 && this.pricing.weeklyDiscount > 0) {
        const weeklyDiscount = (this.pricing.weeklyDiscount / 100) * this.pricing.basePrice;
        finalPrice -= weeklyDiscount;
      }
      
      if (diffDays >= 30 && this.pricing.monthlyDiscount > 0) {
        const monthlyDiscount = (this.pricing.monthlyDiscount / 100) * this.pricing.basePrice;
        finalPrice -= monthlyDiscount;
      }
      
      // Add additional costs
      finalPrice += this.pricing.insuranceCost;
      finalPrice += this.pricing.additionalFees;
      finalPrice += this.pricing.taxes;
      finalPrice += this.totalExtrasCost;
      finalPrice += this.totalAdditionalDriversCost;
      
      this.pricing.totalPrice = finalPrice;
    }
  }
  next();
});

// Method to calculate total cost
bookingSchema.methods.calculateTotalCost = function() {
  let total = this.pricing.basePrice;
  
  // Add insurance cost
  total += this.pricing.insuranceCost;
  
  // Add additional fees
  total += this.pricing.additionalFees;
  
  // Add taxes
  total += this.pricing.taxes;
  
  // Add extras
  total += this.totalExtrasCost;
  
  // Add additional drivers
  total += this.totalAdditionalDriversCost;
  
  // Add mileage overage
  total += this.mileage.overageCost;
  
  // Add refuel cost
  total += this.fuel.refuelCost;
  
  return total;
};

// Method to check if booking can be cancelled
bookingSchema.methods.canBeCancelled = function() {
  const now = new Date();
  const hoursUntilPickup = (this.startDate - now) / (1000 * 60 * 60);
  
  return this.status === 'confirmed' && hoursUntilPickup > 24;
};

// Method to calculate cancellation fee
bookingSchema.methods.calculateCancellationFee = function() {
  const now = new Date();
  const hoursUntilPickup = (this.startDate - now) / (1000 * 60 * 60);
  
  if (hoursUntilPickup > 48) {
    return 0; // No fee if cancelled more than 48 hours before
  } else if (hoursUntilPickup > 24) {
    return this.pricing.totalPrice * 0.1; // 10% fee
  } else {
    return this.pricing.totalPrice * 0.25; // 25% fee
  }
};

// Ensure virtual fields are serialized
bookingSchema.set('toJSON', {
  virtuals: true,
  transform: function(doc, ret) {
    return ret;
  }
});

export default mongoose.model('Booking', bookingSchema); 