const express = require('express');
const {
  getAuthors,
  getAuthor,
  createAuthor,
  updateAuthor,
  deleteAuthor
} = require('../controllers/authorController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getAuthors)
  .post(protect, authorize('attendant'), createAuthor);

router
  .route('/:id')
  .get(getAuthor)
  .put(protect, authorize('attendant'), updateAuthor)
  .delete(protect, authorize('attendant'), deleteAuthor);

module.exports = router;
