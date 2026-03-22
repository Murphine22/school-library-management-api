const LibraryAttendant = require('../models/LibraryAttendant');
const jwt = require('jsonwebtoken');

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
    
    // Create token
    const token = jwt.sign({ id: attendant._id }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });

    res.status(201).json({ success: true, token, data: attendant });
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

    // Validate staffId & password
    if (!staffId || !password) {
      return res.status(400).json({ success: false, error: 'Please provide staffId and password' });
    }

    // Check for attendant
    const attendant = await LibraryAttendant.findOne({ staffId }).select('+password');
    if (!attendant) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await require('bcryptjs').compare(password, attendant.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    // Create token
    const token = jwt.sign({ id: attendant._id }, process.env.JWT_SECRET, {
      expiresIn: '30d'
    });

    res.status(200).json({ success: true, token });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
