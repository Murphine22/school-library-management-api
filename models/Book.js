const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a book title'],
    trim: true
  },
  isbn: {
    type: String,
    required: [true, 'Please add an ISBN'],
    unique: true,
    trim: true
  },
  authors: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Author',
    required: true
  }],
  description: {
    type: String,
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  genre: {
    type: String,
    required: [true, 'Please add a genre']
  },
  publishedYear: {
    type: Number,
    min: 1900,
    max: 2026
  },
  rating: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  status: {
    type: String,
    enum: ['IN', 'OUT'],
    default: 'IN'
  },
  borrowedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'Student',
    default: null
  },
  issuedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'LibraryAttendant',
    default: null
  },
  borrowedAt: {
    type: Date,
    default: null
  },
  returnDate: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for search
BookSchema.index({ title: 'text' });

module.exports = mongoose.model('Book', BookSchema);
