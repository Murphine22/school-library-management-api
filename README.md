# School Library Management API

A robust RESTful API built with **Node.js**, **Express.js**, and **MongoDB** (with **Mongoose**) for managing a school library's authors, books, students, and attendants. Includes book borrowing and returning logic with full CRUD operations.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Environment Variables](#environment-variables)
- [API Documentation](#api-documentation)
- [Database Seeder](#database-seeder)
- [Bonus Features](#bonus-features)

---

## Features

- **Full CRUD Operations** for Authors, Books, Students, and Library Attendants
- **Borrowing & Returning Logic** with automated status updates and validation
- **Conditional Population** — When a book is borrowed (OUT), the response includes student details, attendant details, and return date
- **JWT Authentication** — Secure access for library attendants
- **Pagination** — Paginated book listings
- **Search** — Search books by title or ISBN
- **ISBN Uniqueness** — Prevents duplicate ISBN entries
- **Validation Middleware** — Input validation using express-validator
- **Overdue Check** — Identify books past their return date

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | NoSQL database |
| Mongoose | ODM for MongoDB |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| express-validator | Input validation |
| nodemon | Development server |

---

## Project Structure

```
/school-library-management-api
  /models
    ├── Author.js
    ├── Book.js
    ├── Student.js
    └── LibraryAttendant.js
  /controllers
    ├── authorController.js
    ├── bookController.js
    ├── studentController.js
    └── attendantController.js
  /routes
    ├── authorRoutes.js
    ├── bookRoutes.js
    ├── studentRoutes.js
    └── attendantRoutes.js
  /middleware
    ├── auth.js
    └── validate.js
  /config
    └── db.js
  ├── server.js
  ├── seeder.js
  ├── .env
  ├── package.json
  └── README.md
```

---

## Setup Instructions

### Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** installed and running locally (or MongoDB Atlas)
- **MongoDB Compass** (optional — for viewing data visually)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd school-library-management-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory (see [Environment Variables](#environment-variables))

4. **Seed the database** with sample data:
   ```bash
   node seeder.js
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

6. **Server will run at:** `http://localhost:5000`

---

## Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/library_db
JWT_SECRET=your_super_secret_key_12345
NODE_ENV=development
```

---

## API Documentation

### Base URL

```
http://localhost:5000
```

---

### 1. Author Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/authors` | Create a new author | ✅ Required |
| GET | `/authors` | Get all authors | ❌ Public |
| GET | `/authors/:id` | Get single author | ❌ Public |
| PUT | `/authors/:id` | Update author | ✅ Required |
| DELETE | `/authors/:id` | Delete author | ✅ Required |

**Create Author (POST /authors):**
```json
{
  "name": "Chinua Achebe",
  "bio": "Nigerian novelist and critic"
}
```

---

### 2. Book Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/books` | Create a new book | ✅ Required |
| GET | `/books` | Get all books (paginated) | ❌ Public |
| GET | `/books/:id` | Get single book | ❌ Public |
| PUT | `/books/:id` | Update book | ✅ Required |
| DELETE | `/books/:id` | Delete book | ✅ Required |
| GET | `/books/overdue` | Get overdue books | ✅ Required |

**Create Book (POST /books):**
```json
{
  "title": "Things Fall Apart",
  "isbn": "978-0385474542",
  "authors": ["<author_id>"],
  "genre": "Fiction",
  "rating": 9.2
}
```

**Query Parameters for GET /books:**
- `page` — Page number (default: 1)
- `limit` — Items per page (default: 10)
- `search` — Search by title or ISBN
- `sort` — Sort field (e.g., `rating`, `-createdAt`)
- `select` — Select specific fields (e.g., `title,isbn,status`)

**Example:** `GET /books?page=1&limit=10&search=Things&sort=-rating`

---

### 3. Student Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/students` | Create a new student | ✅ Required |
| GET | `/students` | Get all students | ❌ Public |
| GET | `/students/:id` | Get single student | ❌ Public |

**Create Student (POST /students):**
```json
{
  "name": "Adaeze Okonkwo",
  "email": "adaeze.okonkwo@school.edu",
  "studentId": "STU001"
}
```

---

### 4. Library Attendant Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/attendants` | Register a new attendant | ❌ Public |
| GET | `/attendants` | Get all attendants | ❌ Public |
| POST | `/attendants/login` | Login (get JWT token) | ❌ Public |

**Register Attendant (POST /attendants):**
```json
{
  "name": "John Okafor",
  "staffId": "STAFF001",
  "password": "password123"
}
```

**Login (POST /attendants/login):**
```json
{
  "staffId": "STAFF001",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

---

### 5. Borrowing & Returning

#### 📤 Borrow a Book

**Endpoint:** `POST /books/:id/borrow`
**Auth:** ✅ Required

**Request Body:**
```json
{
  "studentId": "<student_object_id>",
  "attendantId": "<attendant_object_id>",
  "returnDate": "2026-04-01"
}
```

**Rules:**
- Book must have status `"IN"` (available)
- After borrowing:
  - `status` → `"OUT"`
  - `borrowedBy` → set to student ID
  - `issuedBy` → set to attendant ID
  - `returnDate` → set to provided date

#### 📥 Return a Book

**Endpoint:** `POST /books/:id/return`
**Auth:** ✅ Required

**Rules:**
- Book must have status `"OUT"` (borrowed)
- After return:
  - `status` → `"IN"`
  - `borrowedBy` → cleared (null)
  - `issuedBy` → cleared (null)
  - `returnDate` → cleared (null)

---

### Special Requirement

When fetching a **single book** (`GET /books/:id`):

📌 If the book status is `"OUT"`, the response **automatically includes**:
- **Student details** (who borrowed it)
- **Library Attendant details** (who issued it)
- **Return date**

This is achieved via conditional `.populate()`:
```javascript
if (book.status === 'OUT') {
  query = query.populate('borrowedBy').populate('issuedBy');
}
```

---

### Authentication

Protected routes require a **Bearer Token** in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

**Steps to authenticate:**
1. Login via `POST /attendants/login` with staffId and password
2. Copy the token from the response
3. Include it in the Authorization header for protected routes

---

## Database Seeder

The seeder (`seeder.js`) populates the database with realistic sample data:

| Data | Count | Details |
|------|-------|---------|
| Authors | 50 | Real author names with bios and nationalities |
| Students | 200 | Diverse names, unique emails and student IDs |
| Books | 150 | Real titles, 10 genres, descriptions, ratings 1-10 |
| Attendants | 2 | Staff members with login credentials |

### Data Distribution

- **70%** of books have a single author, **30%** have multiple authors
- **~65%+** of books have ratings above 6.5
- **~35%** of books are currently issued out to students
- **~15%** of books simulate completed returns

### Run the Seeder

```bash
node seeder.js
```

### Default Login Credentials

| Staff ID | Password |
|----------|----------|
| STAFF001 | password123 |
| STAFF002 | password123 |

---

## Bonus Features

| Feature | Implementation |
|---------|---------------|
| ✅ Pagination | `GET /books?page=1&limit=10` |
| ✅ Search | `GET /books?search=keyword` (by title or ISBN) |
| ✅ Duplicate ISBN Prevention | Unique constraint in Book model |
| ✅ Validation Middleware | express-validator in `/middleware/validate.js` |
| ✅ Overdue Check | `GET /books/overdue` (books past return date) |
| ✅ JWT Authentication | Bearer token authentication for protected routes |

---

## Viewing Data in MongoDB Compass

1. Open **MongoDB Compass**
2. Connect to: `mongodb://localhost:27017`
3. Select database: **library_db**
4. Browse collections: `authors`, `books`, `students`, `libraryattendants`

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with nodemon |
| `npm start` | Start production server |
| `node seeder.js` | Seed the database with sample data |

---

## Author

**TS Academy — Backend Development Phoenix Cohort**

Assignment 1 — School Library Management API
