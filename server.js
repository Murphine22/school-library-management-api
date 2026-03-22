const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json());

// Mount routers
app.use('/authors', require('./routes/authorRoutes'));
app.use('/books', require('./routes/bookRoutes'));
app.use('/students', require('./routes/studentRoutes'));
app.use('/attendants', require('./routes/attendantRoutes'));

app.get('/', (req, res) => {
  res.send('School Library Management API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
