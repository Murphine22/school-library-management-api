const LibraryAttendant = require('../models/LibraryAttendant');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const sendTokenResponse = (user, role, statusCode, res) => {
  const token = jwt.sign({ id: user._id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });

  const userData = user.toObject ? user.toObject() : { ...user };
  delete userData.password;

  res.status(statusCode).json({ success: true, token, data: userData });
};

// @desc    Get all attendants
// @route   GET /attendants
// @access  Public
exports.getAttendants = async (req, res, next) => {
  try {
    const attendants = await LibraryAttendant.find();
    res.status(200).json({ success: true, count: attendants.length, data: attendants });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Register an attendant
// @route   POST /attendants
// @access  Public
exports.registerAttendant = async (req, res, next) => {
  try {
    const { name, staffId, password } = req.body;
    const attendant = await LibraryAttendant.create({ name, staffId, password });
    sendTokenResponse(attendant, 'attendant', 201, res);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Login attendant
// @route   POST /attendants/login
// @access  Public
exports.loginAttendant = async (req, res, next) => {
  try {
    const { staffId, password } = req.body;

    if (!staffId || !password) {
      return res.status(400).json({ success: false, error: 'Please provide staffId and password' });
    }

    const attendant = await LibraryAttendant.findOne({ staffId }).select('+password');
    if (!attendant) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, attendant.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    sendTokenResponse(attendant, 'attendant', 200, res);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
