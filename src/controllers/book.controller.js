import Book from '../models/book.model.js';

// Create a new book
export const createBook = async (req, res) => {
  try {
    const newBook = await Book.create(req.body);

    res.status(201).json({
      success: true,
      data: {
        book: newBook
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating book',
      error: error.message
    });
  }
};

// Get all books with filtering, sorting, and pagination
export const getAllBooks = async (req, res) => {
  try {
    // Build query
    const queryObj = { ...req.query };
    const excludedFields = ['page', 'sort', 'limit', 'fields'];
    excludedFields.forEach(el => delete queryObj[el]);

    // Advanced filtering
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
    
    let query = Book.find(JSON.parse(queryStr));

    // Sorting
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Field limiting
    if (req.query.fields) {
      const fields = req.query.fields.split(',').join(' ');
      query = query.select(fields);
    } else {
      query = query.select('-__v');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    // Execute query
    const books = await query;

    res.status(200).json({
      success: true,
      results: books.length,
      data: {
        books
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error getting books',
      error: error.message
    });
  }
};

// Get a single book
export const getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate('category');

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'No book found with that ID'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        book
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error getting book',
      error: error.message
    });
  }
};

// Update a book
export const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'No book found with that ID'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        book
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating book',
      error: error.message
    });
  }
};

// Delete a book
export const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'No book found with that ID'
      });
    }

    res.status(204).json({
      success: true,
      data: null
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error deleting book',
      error: error.message
    });
  }
};

// Search books
export const searchBooks = async (req, res) => {
  try {
    const { query } = req.query;
    
    const books = await Book.find(
      { $text: { $search: query } },
      { score: { $meta: 'textScore' } }
    )
      .sort({ score: { $meta: 'textScore' } })
      .populate('category');

    res.status(200).json({
      success: true,
      results: books.length,
      data: {
        books
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error searching books',
      error: error.message
    });
  }
};