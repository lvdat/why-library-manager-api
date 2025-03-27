import Borrowing from '../models/borrowing.model.js';
import Book from '../models/book.model.js';

// Create a new borrowing request
export const createBorrowing = async (req, res) => {
  try {
    // Check if book is available
    const book = await Book.findById(req.body.book);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    if (book.availableQuantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Book is not available for borrowing'
      });
    }

    // Create borrowing request
    const borrowing = await Borrowing.create({
      ...req.body,
      user: req.user.id,
      status: 'pending'
    });

    res.status(201).json({
      success: true,
      data: {
        borrowing
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating borrowing request',
      error: error.message
    });
  }
};

// Get all borrowings (for admin/librarian)
export const getAllBorrowings = async (req, res) => {
  try {
    const borrowings = await Borrowing.find()
      .populate('user', 'username fullName email')
      .populate('book', 'title author isbn')
      .populate('approvedBy', 'username');

    res.status(200).json({
      success: true,
      results: borrowings.length,
      data: {
        borrowings
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error getting borrowings',
      error: error.message
    });
  }
};

// Get user's borrowings
export const getMyBorrowings = async (req, res) => {
  try {
    const borrowings = await Borrowing.find({ user: req.user.id })
      .populate('book', 'title author isbn')
      .populate('approvedBy', 'username');

    res.status(200).json({
      success: true,
      results: borrowings.length,
      data: {
        borrowings
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error getting your borrowings',
      error: error.message
    });
  }
};

// Update borrowing status (approve/reject/return)
export const updateBorrowingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const borrowing = await Borrowing.findById(req.params.id);

    if (!borrowing) {
      return res.status(404).json({
        success: false,
        message: 'Borrowing not found'
      });
    }

    // Update book availability
    const book = await Book.findById(borrowing.book);
    
    if (status === 'approved' && borrowing.status === 'pending') {
      if (book.availableQuantity < 1) {
        return res.status(400).json({
          success: false,
          message: 'Book is not available for borrowing'
        });
      }
      book.availableQuantity -= 1;
      await book.save();
    } else if (status === 'returned' && borrowing.status === 'borrowed') {
      book.availableQuantity += 1;
      await book.save();
    }

    // Update borrowing
    borrowing.status = status;
    if (status === 'approved' || status === 'rejected') {
      borrowing.approvedBy = req.user.id;
    }
    if (status === 'returned') {
      borrowing.returnDate = Date.now();
    }
    await borrowing.save();

    res.status(200).json({
      success: true,
      data: {
        borrowing
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating borrowing status',
      error: error.message
    });
  }
};

// Get overdue borrowings
export const getOverdueBorrowings = async (req, res) => {
  try {
    const overdueBorrowings = await Borrowing.find({
      status: 'borrowed',
      dueDate: { $lt: new Date() }
    })
      .populate('user', 'username fullName email')
      .populate('book', 'title author isbn');

    res.status(200).json({
      success: true,
      results: overdueBorrowings.length,
      data: {
        borrowings: overdueBorrowings
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error getting overdue borrowings',
      error: error.message
    });
  }
}; 