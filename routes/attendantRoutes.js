const express = require('express');
const {
  getAttendants,
  registerAttendant,
  loginAttendant
} = require('../controllers/attendantController');

const router = express.Router();

router.route('/').get(getAttendants).post(registerAttendant);
router.post('/login', loginAttendant);

module.exports = router;
