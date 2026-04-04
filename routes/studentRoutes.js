const express = require('express');
const {
  getStudents,
  getStudent,
  createStudent,
  registerStudent,
  loginStudent
} = require('../controllers/studentController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/register', registerStudent);
router.post('/login', loginStudent);

router
  .route('/')
  .get(getStudents)
  .post(protect, authorize('attendant'), createStudent);

router
  .route('/:id')
  .get(getStudent);

module.exports = router;
