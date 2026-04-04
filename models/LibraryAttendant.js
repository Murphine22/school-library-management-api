const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const LibraryAttendantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  staffId: {
    type: String,
    required: [true, 'Please add a staff ID'],
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6,
    select: false
  },
  role: {
    type: String,
    enum: ['attendant', 'student'],
    default: 'attendant'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Encrypt password using bcrypt
LibraryAttendantSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model('LibraryAttendant', LibraryAttendantSchema);
