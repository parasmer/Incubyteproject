import mongoose from 'mongoose';

const sweetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Sweet name is required'],
      trim: true,
      minlength: [1, 'Sweet name cannot be empty'],
      maxlength: [100, 'Sweet name cannot exceed 100 characters'],
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      enum: ['chocolate', 'candy', 'cake', 'cookie', 'ice-cream', 'other'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [0, 'Quantity cannot be negative'],
      default: 0,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

// Index for search functionality
sweetSchema.index({ name: 'text', category: 'text' });
sweetSchema.index({ price: 1 });

const Sweet = mongoose.model('Sweet', sweetSchema);

export default Sweet;

