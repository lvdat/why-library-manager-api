import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true
  },
  isbn: {
    type: String,
    required: [true, 'ISBN is required'],
    unique: true,
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: [true, 'Category is required']
  },
  publisher: {
    type: String,
    required: [true, 'Publisher is required']
  },
  publicationYear: {
    type: Number,
    required: [true, 'Publication year is required']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative']
  },
  availableQuantity: {
    type: Number,
    required: true,
    min: [0, 'Available quantity cannot be negative']
  },
  location: {
    type: String,
    required: [true, 'Book location is required']
  },
  description: {
    type: String
  },
  coverImage: {
    type: String
  },
  status: {
    type: String,
    enum: ['available', 'unavailable'],
    default: 'available'
  }
}, {
  timestamps: true
});

// Index for searching
bookSchema.index({ title: 'text', author: 'text', isbn: 'text' });

// Pre-save middleware to ensure availableQuantity doesn't exceed quantity
bookSchema.pre('save', function(next) {
  if (this.isModified('quantity')) {
    this.availableQuantity = Math.min(this.availableQuantity, this.quantity);
  }
  next();
});

const Book = mongoose.model('Book', bookSchema);

export default Book; 