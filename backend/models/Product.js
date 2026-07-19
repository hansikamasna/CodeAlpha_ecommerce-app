const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['shirts', 't-shirts', 'hoodies', 'jackets', 'jeans', 'pants', 'shoes', 'caps', 'bracelets', 'watches', 'accessories'],
    },
    size: {
      type: String,
      enum: ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size', 'N/A'],
      default: 'Free Size',
    },
    condition: {
      type: String,
      enum: ['Like New', 'Excellent', 'Good', 'Fair'],
      required: true,
    },
    brand: {
      type: String,
      trim: true,
      default: 'Unknown',
    },
    images: [
      {
        url: String,
        public_id: String,
      },
    ],
    availability: {
      type: String,
      enum: ['In Stock', 'Low Stock', 'Out Of Stock', 'Sold'],
      default: 'In Stock',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isNewArrival: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Text search index
productSchema.index({ name: 'text', description: 'text', brand: 'text' });

module.exports = mongoose.model('Product', productSchema);
