const express = require('express');
const {
  getAuthors,
  getAuthor,
  createAuthor,
  updateAuthor,
  deleteAuthor
} = require('../controllers/authorController');

const { protect } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getAuthors)
  .post(protect, createAuthor);

router
  .route('/:id')
  .get(getAuthor)
  .put(protect, updateAuthor)
  .delete(protect, deleteAuthor);

module.exports = router;
