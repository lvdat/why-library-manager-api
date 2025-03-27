import express from 'express';
import {
  createBook,
  getAllBooks,
  getBook,
  updateBook,
  deleteBook,
  searchBooks
} from '../controllers/book.controller.js';
import { protect, restrictTo } from '../middleware/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Get all books with filtering, sorting, and pagination
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           example: -createdAt,title
 *       - in: query
 *         name: fields
 *         schema:
 *           type: string
 *           example: title,author,isbn
 *     responses:
 *       200:
 *         description: List of books
 */
router.get('/', getAllBooks);

/**
 * @swagger
 * /api/books/search:
 *   get:
 *     summary: Search books by title, author, or ISBN
 *     tags: [Books]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/search', searchBooks);

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Get a specific book by ID
 *     tags: [Books]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Book details
 *       404:
 *         description: Book not found
 */
router.get('/:id', getBook);

// Protected routes - only librarians and admins can modify books
router.use(protect);
router.use(restrictTo('admin', 'librarian'));

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Create a new book (Librarian/Admin only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - author
 *               - isbn
 *               - category
 *               - publisher
 *               - publicationYear
 *               - quantity
 *               - location
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *                 unique: true
 *               category:
 *                 type: string
 *                 format: uuid
 *               publisher:
 *                 type: string
 *               publicationYear:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *                 minimum: 0
 *               location:
 *                 type: string
 *               description:
 *                 type: string
 *               coverImage:
 *                 type: string
 *     responses:
 *       201:
 *         description: Book created successfully
 *       403:
 *         description: Not authorized
 */
router.post('/', createBook);

/**
 * @swagger
 * /api/books/{id}:
 *   patch:
 *     summary: Update a book (Librarian/Admin only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *               category:
 *                 type: string
 *                 format: uuid
 *               publisher:
 *                 type: string
 *               publicationYear:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *               location:
 *                 type: string
 *               description:
 *                 type: string
 *               coverImage:
 *                 type: string
 *     responses:
 *       200:
 *         description: Book updated successfully
 *       403:
 *         description: Not authorized
 *       404:
 *         description: Book not found
 */
router.patch('/:id', updateBook);

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Delete a book (Librarian/Admin only)
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Book deleted successfully
 *       403:
 *         description: Not authorized
 *       404:
 *         description: Book not found
 */
router.delete('/:id', deleteBook);

export default router; 