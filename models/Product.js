const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: [true, 'Product name is required'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  
  productId: {
    type: Number,
    required: [true, 'Product ID is required'],
    unique: true,
    min: [1, 'Product ID must be positive']
  },
  
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Electronics', 'Clothing', 'Food', 'Books', 'Toys', 'Others'],
    default: 'Others'
  },
  
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  
  manufactureDate: {
    type: Date,
    required: [true, 'Manufacture date is required'],
    validate: {
      validator: function(value) {
        return value <= new Date();
      },
      message: 'Manufacture date cannot be in the future'
    }
  },
  
  description: {
    type: String,
    maxlength: [500, 'Description cannot exceed 500 characters'],
    default: 'No description available'
  },
  
  inStock: {
    type: Boolean,
    default: true
  },
  
  quantity: {
    type: Number,
    default: 0,
    min: [0, 'Quantity cannot be negative']
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Index for faster queries
ProductSchema.index({ category: 1, price: 1 });

// Virtual for formatted price
ProductSchema.virtual('formattedPrice').get(function() {
  return `₹${this.price.toFixed(2)}`;
});

// Instance method
ProductSchema.methods.getProductInfo = function() {
  return `${this.productName} - ${this.category} - ${this.formattedPrice}`;
};

// Static method
ProductSchema.statics.findByCategory = function(category) {
  return this.find({ category: category });
};

module.exports = mongoose.model('Product', ProductSchema);
