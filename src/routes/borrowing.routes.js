import express from 'express';
import {
  createBorrowing,
  getAllBorrowings,
  getMyBorrowings,
  updateBorrowingStatus,
  getOverdueBorrowings
} from '../controllers/borrowing.controller.js';
import { protect, restrictTo } from '../middleware/auth.middleware.js';

const router = express.Router();

/**
 * @swagger
 * /api/borrowings/my-borrowings:
 *   get:
 *     summary: Get user's borrowings
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's borrowings
 *       401:
 *         description: Not authenticated
 */
router.get('/my-borrowings', protect, getMyBorrowings);

/**
 * @swagger
 * /api/borrowings:
 *   post:
 *     summary: Create a new borrowing request
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - book
 *               - dueDate
 *             properties:
 *               book:
 *                 type: string
 *                 format: uuid
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Borrowing request created successfully
 *       400:
 *         description: Book not available
 *       401:
 *         description: Not authenticated
 */
router.post('/', protect, createBorrowing);

/**
 * @swagger
 * /api/borrowings:
 *   get:
 *     summary: Get all borrowings (Librarian/Admin only)
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of all borrowings
 *       403:
 *         description: Not authorized
 */
router.get('/', protect, restrictTo('admin', 'librarian'), getAllBorrowings);

/**
 * @swagger
 * /api/borrowings/overdue:
 *   get:
 *     summary: Get overdue borrowings (Librarian/Admin only)
 *     tags: [Borrowings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of overdue borrowings
 *       403:
 *         description: Not authorized
 */
router.get('/overdue', protect, restrictTo('admin', 'librarian'), getOverdueBorrowings);

/**
 * @swagger
 * /api/borrowings/{id}/status:
 *   patch:
 *     summary: Update borrowing status (Librarian/Admin only)
 *     tags: [Borrowings]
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
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [approved, rejected, borrowed, returned]
 *     responses:
 *       200:
 *         description: Status updated successfully
 *       400:
 *         description: Invalid status or book not available
 *       403:
 *         description: Not authorized
 *       404:
 *         description: Borrowing not found
 */
router.patch('/:id/status', protect, restrictTo('admin', 'librarian'), updateBorrowingStatus);

export default router; 