const Student = require('../models/Student');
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

// @desc    Get all students
// @route   GET /students
// @access  Public
exports.getStudents = async (req, res, next) => {
  try {
    const students = await Student.find();
    res.status(200).json({ success: true, count: students.length, data: students });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get single student
// @route   GET /students/:id
// @access  Public
exports.getStudent = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, error: 'Student not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Create new student
// @route   POST /students
// @access  Private
exports.createStudent = async (req, res, next) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Register a student
// @route   POST /students/register
// @access  Public
exports.registerStudent = async (req, res, next) => {
  try {
    const { name, email, studentId, password } = req.body;
    const student = await Student.create({ name, email, studentId, password });
    sendTokenResponse(student, 'student', 201, res);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Login student
// @route   POST /students/login
// @access  Public
exports.loginStudent = async (req, res, next) => {
  try {
    const { studentId, email, password } = req.body;

    if ((!studentId && !email) || !password) {
      return res.status(400).json({ success: false, error: 'Please provide email or studentId and password' });
    }

    const query = studentId ? { studentId } : { email };
    const student = await Student.findOne(query).select('+password');
    if (!student) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    sendTokenResponse(student, 'student', 200, res);
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
