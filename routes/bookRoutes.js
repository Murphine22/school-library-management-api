const express = require('express');
const {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
  borrowBook,
  borrowBookStudent,
  returnBook,
  getOverdueBooks
} = require('../controllers/bookController');

const { protect, authorize } = require('../middleware/auth');
const { validateBook } = require('../middleware/validate');

const router = express.Router();

router.get('/overdue', protect, authorize('attendant'), getOverdueBooks);

router
  .route('/')
  .get(getBooks)
  .post(protect, authorize('attendant'), validateBook, createBook);

router
  .route('/:id')
  .get(getBook)
  .put(protect, authorize('attendant'), updateBook)
  .delete(protect, authorize('attendant'), deleteBook);

router.post('/:id/borrow', protect, authorize('attendant'), borrowBook);
router.post('/:id/borrow/student', protect, authorize('student'), borrowBookStudent);
router.post('/:id/return', protect, authorize('attendant'), returnBook);

module.exports = router;
