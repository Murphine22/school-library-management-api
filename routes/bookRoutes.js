const express = require('express');
const {
  getBooks,
  getBook,
  createBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
  getOverdueBooks
} = require('../controllers/bookController');

const { protect } = require('../middleware/auth');
const { validateBook } = require('../middleware/validate');

const router = express.Router();

router.get('/overdue', protect, getOverdueBooks);

router
  .route('/')
  .get(getBooks)
  .post(protect, validateBook, createBook);

router
  .route('/:id')
  .get(getBook)
  .put(protect, updateBook)
  .delete(protect, deleteBook);

router.post('/:id/borrow', protect, borrowBook);
router.post('/:id/return', protect, returnBook);

module.exports = router;
