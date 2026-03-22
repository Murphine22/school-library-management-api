const Author = require('../models/Author');

// @desc    Get all authors
// @route   GET /authors
// @access  Public
exports.getAuthors = async (req, res, next) => {
  try {
    const authors = await Author.find();
    res.status(200).json({ success: true, count: authors.length, data: authors });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get single author
// @route   GET /authors/:id
// @access  Public
exports.getAuthor = async (req, res, next) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) {
      return res.status(404).json({ success: false, error: 'Author not found' });
    }
    res.status(200).json({ success: true, data: author });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Create new author
// @route   POST /authors
// @access  Private
exports.createAuthor = async (req, res, next) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json({ success: true, data: author });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Update author
// @route   PUT /authors/:id
// @access  Private
exports.updateAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!author) {
      return res.status(404).json({ success: false, error: 'Author not found' });
    }
    res.status(200).json({ success: true, data: author });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Delete author
// @route   DELETE /authors/:id
// @access  Private
exports.deleteAuthor = async (req, res, next) => {
  try {
    const author = await Author.findByIdAndDelete(req.params.id);
    if (!author) {
      return res.status(404).json({ success: false, error: 'Author not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};
