import mongoose from 'mongoose';

const borrowingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User is required']
  },
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: [true, 'Book is required']
  },
  borrowDate: {
    type: Date,
    required: [true, 'Borrow date is required'],
    default: Date.now
  },
  dueDate: {
    type: Date,
    required: [true, 'Due date is required']
  },
  returnDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'borrowed', 'returned', 'overdue'],
    default: 'pending'
  },
  fine: {
    type: Number,
    default: 0
  },
  notes: {
    type: String
  },
  approvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

// Index for efficient querying
borrowingSchema.index({ user: 1, book: 1, status: 1 });

// Pre-save middleware to calculate fine for overdue books
borrowingSchema.pre('save', function(next) {
  if (this.returnDate && this.dueDate && this.returnDate > this.dueDate) {
    const daysOverdue = Math.ceil((this.returnDate - this.dueDate) / (1000 * 60 * 60 * 24));
    this.fine = daysOverdue * 1000; // 1000 VND per day overdue
  }
  next();
});

const Borrowing = mongoose.model('Borrowing', borrowingSchema);

export default Borrowing; 