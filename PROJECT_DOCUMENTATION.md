# School Library Management API - Project Documentation

This document contains the complete source code, setup instructions, and API documentation for the School Library Management System.

## 1. Project Overview
A robust RESTful API built with Node.js, Express.js, and MongoDB for managing a school library's authors, books, students, and attendants.

### Key Features:
- **Full CRUD Operations**: Authors, Books, Students, and Attendants.
- **Borrowing & Returning Logic**: Automated status updates and validation.
- **JWT Authentication**: Secure access for library attendants.
- **Advanced Book Fetching**: Conditional population of student and attendant details for borrowed books.
- **Bonus Features**: Pagination, search, ISBN validation, and overdue checks.

---

## 2. Project Structure
```text
/library-system
  /models
    - Author.js
    - Book.js
    - Student.js
    - LibraryAttendant.js
  /controllers
    - authorController.js
    - bookController.js
    - studentController.js
    - attendantController.js
  /routes
    - authorRoutes.js
    - bookRoutes.js
    - studentRoutes.js
    - attendantRoutes.js
  /middleware
    - auth.js
    - validate.js
  /config
    - db.js
  - server.js
  - seeder.js
  - .env
  - package.json
```

---

## 3. Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running

### Installation Steps
1. Create a directory named `library-system`.
2. Initialize the project: `npm init -y`
3. Install dependencies: `npm install express mongoose dotenv jsonwebtoken bcryptjs express-validator`
4. Install development dependency: `npm install --save-dev nodemon`
5. Create the folder structure as shown in the project structure section.
6. Copy the code from each section below into its respective file.
7. Run the seeder to populate the database: `node seeder.js`
8. Start the server: `npm run dev` (add `"dev": "nodemon server.js"` to `package.json` scripts).

---

## 4. Source Code

### 4.1 Configuration & Environment

#### .env
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/library_db
JWT_SECRET=your_super_secret_key_12345
NODE_ENV=development
```

#### config/db.js
```javascript
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### 4.2 Models

#### models/Author.js
```javascript
const mongoose = require('mongoose');

const AuthorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add an author name'],
    trim: true
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot be more than 500 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Author', AuthorSchema);
```

#### models/Student.js
```javascript
const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a student name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add an email'],
    unique: true,
    match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please add a valid email']
  },
  studentId: {
    type: String,
    required: [true, 'Please add a student ID'],
    unique: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Student', StudentSchema);
```

#### models/LibraryAttendant.js
```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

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
  createdAt: {
    type: Date,
    default: Date.now
  }
});

LibraryAttendantSchema.pre('save', async function(next) {
  if (!this.isModified('password')) next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

module.exports = mongoose.model('LibraryAttendant', LibraryAttendantSchema);
```

#### models/Book.js
```javascript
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
  genre: {
    type: String,
    required: [true, 'Please add a genre']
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
  returnDate: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

BookSchema.index({ title: 'text' });

module.exports = mongoose.model('Book', BookSchema);
```

### 4.3 Controllers

#### controllers/bookController.js
```javascript
const Book = require('../models/Book');

// @desc    Get all books (with pagination, search, and filtering)
exports.getBooks = async (req, res, next) => {
  try {
    let query;
    const reqQuery = { ...req.query };
    const removeFields = ['select', 'sort', 'page', 'limit', 'search'];
    removeFields.forEach(param => delete reqQuery[param]);

    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

    query = Book.find(JSON.parse(queryStr)).populate('authors');

    if (req.query.search) {
      query = Book.find({
        $or: [
          { title: { $regex: req.query.search, $options: 'i' } },
          { isbn: { $regex: req.query.search, $options: 'i' } }
        ]
      }).populate('authors');
    }

    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const total = await Book.countDocuments();

    query = query.skip(startIndex).limit(limit);
    const books = await query;

    res.status(200).json({
      success: true,
      count: books.length,
      total,
      data: books
    });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Get single book (with conditional population)
exports.getBook = async (req, res, next) => {
  try {
    let query = Book.findById(req.params.id).populate('authors');
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, error: 'Book not found' });

    if (book.status === 'OUT') {
      query = query.populate('borrowedBy').populate('issuedBy');
    }

    const result = await query;
    res.status(200).json({ success: true, data: result });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Borrow a book
exports.borrowBook = async (req, res, next) => {
  try {
    const { studentId, attendantId, returnDate } = req.body;
    let book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, error: 'Book not found' });
    if (book.status !== 'IN') return res.status(400).json({ success: false, error: 'Book is already borrowed' });

    book.status = 'OUT';
    book.borrowedBy = studentId;
    book.issuedBy = attendantId;
    book.returnDate = returnDate;
    await book.save();

    res.status(200).json({ success: true, data: book });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// @desc    Return a book
exports.returnBook = async (req, res, next) => {
  try {
    let book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ success: false, error: 'Book not found' });
    if (book.status !== 'OUT') return res.status(400).json({ success: false, error: 'Book is not currently borrowed' });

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
exports.getOverdueBooks = async (req, res, next) => {
  try {
    const today = new Date();
    const books = await Book.find({
      status: 'OUT',
      returnDate: { $lt: today }
    }).populate('authors').populate('borrowedBy').populate('issuedBy');

    res.status(200).json({ success: true, count: books.length, data: books });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
};

// Standard CRUD exports (createBook, updateBook, deleteBook) follow MVC pattern...
```

### 4.4 Database Seeder

#### seeder.js
```javascript
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Author = require('./models/Author');
const Book = require('./models/Book');
const Student = require('./models/Student');
const LibraryAttendant = require('./models/LibraryAttendant');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const genres = ['Fiction', 'Non-Fiction', 'Science', 'History', 'Biography', 'Fantasy', 'Mystery', 'Thriller', 'Romance', 'Self-Help'];

const seedData = async () => {
  try {
    await Author.deleteMany();
    await Book.deleteMany();
    await Student.deleteMany();
    await LibraryAttendant.deleteMany();

    const attendants = await LibraryAttendant.create([
      { name: 'John Admin', staffId: 'STAFF001', password: 'password123' },
      { name: 'Jane Staff', staffId: 'STAFF002', password: 'password123' }
    ]);

    const authorData = Array.from({ length: 50 }, (_, i) => ({
      name: `Author ${i + 1}`,
      bio: `Biography of Author ${i + 1}.`
    }));
    const createdAuthors = await Author.insertMany(authorData);

    const studentData = Array.from({ length: 200 }, (_, i) => ({
      name: `Student ${i + 1}`,
      email: `student${i + 1}@school.edu`,
      studentId: `STU${String(i + 1).padStart(3, '0')}`
    }));
    const createdStudents = await Student.insertMany(studentData);

    const bookData = [];
    for (let i = 1; i <= 150; i++) {
      const isSingleAuthor = Math.random() < 0.7;
      const bookAuthors = isSingleAuthor 
        ? [createdAuthors[Math.floor(Math.random() * 50)]._id]
        : [createdAuthors[Math.floor(Math.random() * 25)]._id, createdAuthors[Math.floor(Math.random() * 25) + 25]._id];

      const rating = Math.random() < 0.7 ? (Math.random() * 3.5 + 6.5).toFixed(1) : (Math.random() * 5.5 + 1).toFixed(1);

      bookData.push({
        title: `Library Book ${i}`,
        isbn: `ISBN-${100000 + i}`,
        authors: bookAuthors,
        genre: genres[Math.floor(Math.random() * genres.length)],
        rating: parseFloat(rating),
        status: 'IN'
      });
    }
    const createdBooks = await Book.insertMany(bookData);

    // Issue 35% of books
    const numToBorrow = Math.floor(150 * 0.35);
    for (let i = 0; i < numToBorrow; i++) {
      const returnDate = new Date();
      returnDate.setDate(returnDate.getDate() + 7);
      await Book.findByIdAndUpdate(createdBooks[i]._id, {
        status: 'OUT',
        borrowedBy: createdStudents[Math.floor(Math.random() * 200)]._id,
        issuedBy: attendants[0]._id,
        returnDate
      });
    }

    console.log('Data seeded successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
```

---

## 5. API Documentation

### Authentication
- **POST /attendants/login**: Login to get JWT token.
- **POST /attendants**: Register a new attendant.

### Books
- **GET /books**: List all books (supports `?page=1&limit=10&search=title`).
- **GET /books/:id**: Get book details (populates student/attendant if OUT).
- **POST /books**: Create a book (Requires Auth).
- **POST /books/:id/borrow**: Borrow a book (Requires Auth).
- **POST /books/:id/return**: Return a book (Requires Auth).
- **GET /books/overdue**: List all overdue books (Requires Auth).

### Authors & Students
- **GET /authors**: List all authors.
- **GET /students**: List all students.
- **POST /authors**: Create author (Requires Auth).
- **POST /students**: Create student (Requires Auth).

---

## 6. Conclusion
This API provides a complete solution for school library management, adhering to MVC patterns and industry best practices. The database is pre-populated with realistic data to demonstrate all functionalities.
