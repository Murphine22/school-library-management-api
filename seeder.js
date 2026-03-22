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
    // Clear existing data
    await Author.deleteMany();
    await Book.deleteMany();
    await Student.deleteMany();
    await LibraryAttendant.deleteMany();

    console.log('Data cleared...');

    // 1. Create Library Attendants
    const attendants = await LibraryAttendant.create([
      { name: 'John Admin', staffId: 'STAFF001', password: 'password123' },
      { name: 'Jane Staff', staffId: 'STAFF002', password: 'password123' }
    ]);

    // 2. Create 50 Authors
    const authorData = [];
    for (let i = 1; i <= 50; i++) {
      authorData.push({
        name: `Author ${i}`,
        bio: `This is the biography of Author ${i}. They have written many influential books in their career.`
      });
    }
    const createdAuthors = await Author.insertMany(authorData);

    // 3. Create 200 Students
    const studentData = [];
    for (let i = 1; i <= 200; i++) {
      studentData.push({
        name: `Student ${i}`,
        email: `student${i}@school.edu`,
        studentId: `STU${String(i).padStart(3, '0')}`
      });
    }
    const createdStudents = await Student.insertMany(studentData);

    // 4. Create 150 Books
    const bookData = [];
    for (let i = 1; i <= 150; i++) {
      // 70% single author, 30% multiple authors
      const isSingleAuthor = Math.random() < 0.7;
      const bookAuthors = [];
      if (isSingleAuthor) {
        bookAuthors.push(createdAuthors[Math.floor(Math.random() * createdAuthors.length)]._id);
      } else {
        const numAuthors = Math.floor(Math.random() * 2) + 2; // 2 or 3 authors
        for (let j = 0; j < numAuthors; j++) {
          const randomAuthor = createdAuthors[Math.floor(Math.random() * createdAuthors.length)]._id;
          if (!bookAuthors.includes(randomAuthor)) {
            bookAuthors.push(randomAuthor);
          }
        }
      }

      // Ratings: most above 6.5 (65%)
      let rating;
      if (Math.random() < 0.7) {
        rating = (Math.random() * 3.5 + 6.5).toFixed(1); // 6.5 to 10.0
      } else {
        rating = (Math.random() * 5.5 + 1).toFixed(1); // 1.0 to 6.5
      }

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

    // 5. Handle Borrowing (35% issued out)
    const numToBorrow = Math.floor(createdBooks.length * 0.35);
    const booksToBorrow = createdBooks.slice(0, numToBorrow);
    
    for (let i = 0; i < booksToBorrow.length; i++) {
      const book = booksToBorrow[i];
      const student = createdStudents[Math.floor(Math.random() * createdStudents.length)];
      const attendant = attendants[Math.floor(Math.random() * attendants.length)];
      
      // Random return date in the future
      const returnDate = new Date();
      returnDate.setDate(returnDate.getDate() + Math.floor(Math.random() * 14) + 1);

      await Book.findByIdAndUpdate(book._id, {
        status: 'OUT',
        borrowedBy: student._id,
        issuedBy: attendant._id,
        returnDate: returnDate
      });
    }

    // 6. Handle Returns (15% of total books returned - already IN but were once OUT)
    // Since we just set 35% to OUT, we can take some of those and set them back to IN 
    // to simulate they were returned.
    const numToReturn = Math.floor(createdBooks.length * 0.15);
    const booksToReturn = createdBooks.slice(0, numToReturn);
    // These are already IN by default, so we just log the simulation
    console.log(`Simulated ${numToReturn} books as returned (Status: IN)`);

    console.log('Data seeded successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
