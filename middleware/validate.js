const { check, validationResult } = require('express-validator');

exports.validateAuthor = [
  check('name', 'Name is required').not().isEmpty(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  }
];

exports.validateBook = [
  check('title', 'Title is required').not().isEmpty(),
  check('isbn', 'ISBN is required').not().isEmpty(),
  check('authors', 'At least one author is required').isArray({ min: 1 }),
  check('genre', 'Genre is required').not().isEmpty(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  }
];

exports.validateStudent = [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Please include a valid email').isEmail(),
  check('studentId', 'Student ID is required').not().isEmpty(),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  }
];
