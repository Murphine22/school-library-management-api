const Book = require('../models/Book');

// @desc    Get all books
// @route   GET /books
// @access  Public
exports.getBooks = async (req, res, next) => {
  try {
    let query;

    // Copy req.query
    const reqQuery = { ...req.query };

    // Fields to exclude
    const removeFields = ['select', 'sort', 'page', 'limit', 'search'];

    // Loop over removeFields and delete them from reqQuery
    removeFields.forEach(param => delete reqQuery[param]);

    // Create query string
    let queryStr = JSON.stringify(reqQuery);

    // Create operators ($gt, $gte, etc)
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    // Finding resource
    query = Book.find(JSON.parse(queryStr))
      .populate('authors')
      .populate('borrowedBy', 'name studentId')
      .populate('issuedBy', 'name staffId');

    // Search functionality
    if (req.query.search) {
      query = Book.find({
        $or: [
          { title: { $regex: req.query.search, $options: 'i' } },
          { isbn: { $regex: req.query.search, $options: 'i' } }
        ]
      })
      .populate('authors')
      .populate('borrowedBy', 'name studentId')
      .populate('issuedBy', 'name staffId');
    }

    // Select Fields
    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    // Sort
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Book.countDocuments();

    query = query.skip(startIndex).limit(limit);

    // Executing query
    const books = await query;

    // Pagination result
    const pagination = {};

    if (endIndex < total) {
      pagination.next = {
        page: page + 1,
        limit
      };
    }

    if (startIndex > 0) {
      pagination.prev = {
        page: page - 1,
        limit
      };
    }

    res.status(200).json({
      success: true,
      count: books.length,
      pagination,
      data: books
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get single book
// @route   GET /books/:id
// @access  Public
exports.getBook = async (req, res, next) => {
  try {
    let query = Book.findById(req.params.id).populate('authors');

    const book = await Book.findById(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, error: 'Book not found' });
    }

    // Special requirement: If book is OUT, populate student and attendant with specific fields
    if (book.status === 'OUT') {
      query = query
        .populate('borrowedBy', 'name studentId')
        .populate('issuedBy', 'name staffId');
    }

    const result = await query;
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Create new book
// @route   POST /books
// @access  Private
exports.createBook = async (req, res, next) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Update book
// @route   PUT /books/:id
// @access  Private
exports.updateBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!book) {
      return res.status(404).json({ success: false, error: 'Book not found' });
    }
    res.status(200).json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Borrow a book
// @route   POST /books/:id/borrow
// @access  Private - attendant only
exports.borrowBook = async (req, res, next) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;
    let book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ success: false, error: 'Book not found' });
    }

    if (book.status !== 'IN') {
      return res.status(400).json({ success: false, error: 'Book is already borrowed' });
    }

    book.status = 'OUT';
    book.borrowedBy = studentId;
    book.issuedBy = attendantId;
    book.returnDate = returnDate;
    book.borrowedAt = new Date();

    await book.save();

    res.status(200).json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Borrow a book as a student
// @route   POST /books/:id/borrow/student
// @access  Private - student only
exports.borrowBookStudent = async (req, res, next) => {
  try {
    const { returnDate } = req.body;
    let book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ success: false, error: 'Book not found' });
    }

    if (book.status !== 'IN') {
      return res.status(400).json({ success: false, error: 'Book is already borrowed' });
    }

    book.status = 'OUT';
    book.borrowedBy = req.user._id;
    book.issuedBy = null;
    book.returnDate = returnDate;
    book.borrowedAt = new Date();

    await book.save();

    res.status(200).json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Delete book
// @route   DELETE /books/:id
// @access  Private
exports.deleteBook = async (req, res, next) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res.status(404).json({ success: false, error: 'Book not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Return a book
// @route   POST /books/:id/return
// @access  Private
exports.returnBook = async (req, res, next) => {
  try {
    let book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ success: false, error: 'Book not found' });
    }

    // Check if book is borrowed
    if (book.status !== 'OUT') {
      return res.status(400).json({ success: false, error: 'Book is not currently borrowed' });
    }

    // Update book
    book.status = 'IN';
    book.borrowedBy = null;
    book.issuedBy = null;
    book.returnDate = null;

    await book.save();

    res.status(200).json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get overdue books
// @route   GET /books/overdue
// @access  Private
exports.getOverdueBooks = async (req, res, next) => {
  try {
    const today = new Date();
    const books = await Book.find({
      status: 'OUT',
      returnDate: { $lt: today }
    }).populate('authors').populate('borrowedBy').populate('issuedBy');

    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
