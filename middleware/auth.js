const jwt = require('jsonwebtoken');
const LibraryAttendant = require('../models/LibraryAttendant');
const Student = require('../models/Student');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'Not authorized to access this route' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let user;
    if (decoded.role === 'attendant') {
      user = await LibraryAttendant.findById(decoded.id);
    } else if (decoded.role === 'student') {
      user = await Student.findById(decoded.id);
    }

    if (!user) {
      return res.status(401).json({ success: false, error: 'Not authorized to access this route' });
    }

    req.user = user;
    req.user.role = decoded.role;

    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Not authorized to access this route' });
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ success: false, error: `User role ${req.user ? req.user.role : 'unknown'} is not authorized` });
    }
    next();
  };
};
