const express = require('express');
const {
  getStudents,
  getStudent,
  createStudent
} = require('../controllers/studentController');

const { protect } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(getStudents)
  .post(protect, createStudent);

router
  .route('/:id')
  .get(getStudent);

module.exports = router;
