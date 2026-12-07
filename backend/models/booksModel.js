const db = require("../connection/conn"); // assuming conn.js exports the MySQL connection

// Function to add a book
const addBook = (book, callback) => {
    const query = `INSERT INTO books (bookname, description, author, image, price) VALUES (?, ?, ?, ?, ?)`;
    const values = [book.bookname, book.description, book.author, book.image, book.price];
  
    db.query(query, values, (err, results) => {
      if (err) {
        callback(err);
      } else {
        callback(null, results);
      }
    });
  };

// Function to get all books
const getAllBooks = (callback) => {
    const query = "SELECT * FROM books";
    db.query(query, (err, results) => {
        if (err) return callback(err);
        callback(null, results);
    });
};

// Export the functions
module.exports = { addBook, getAllBooks };