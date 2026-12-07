const express = require("express");
const router = express.Router();
const { addBook, getAllBooks, getBookById, updateBook, deleteBook } = require("../models/booksModel");
const db = require("../connection/conn"); // MySQL connection

// Middleware to handle errors
const handleErrors = (res, err, message) => {
    console.error(message, err);
    res.status(500).json({ message });
}

// Route to add a book
router.post("/add", (req, res) => {
    const newBook = req.body; // Get the book data from the request body
    console.log("Received data:", newBook); // Debugging line

    addBook(newBook, (err, result) => {
        if (err) return handleErrors(res, err, "Error adding book");

        console.log("Response being sent:", { message: "Book added successfully", book: result }); // Debugging line
        res.status(201).json({ message: "Book added successfully", book: result });
    });
});

// Route to get all books
router.get("/getBooks", (req, res) => {
    getAllBooks((err, books) => {
        if (err) return handleErrors(res, err, "Error fetching books");
        res.status(200).json(books);
    });
});

// Route to get all books with images
router.get("/getBooksWithImages", (req, res) => {
    const query = "SELECT bookname, author, description, image, price FROM books";
    db.query(query, (err, results) => {
        if (err) return handleErrors(res, err, "Error fetching books with images");

        const booksWithImages = results.map(book => ({
            bookname: book.bookname,
            author: book.author,
            description: book.description,
            image: `<img src="${book.image}" width="100" height="150">`,
            price: book.price
        }));

        res.status(200).json(booksWithImages);
    });
});

// Route to get a book by id
router.get("/getBooks/:id", (req, res) => {
    const id = req.params.id;
    const query = "SELECT * FROM books WHERE id = ?";

    db.query(query, [id], (err, results) => {
        if (err) return handleErrors(res, err, "Error fetching book by ID");

        if (results.length === 0) return res.status(404).json({ message: "Book not found" });

        res.status(200).json(results[0]);
    });
});

router.put("/updateBook/:id", (req, res) => {
    const id = req.params.id;
    const { bookname, description, author, image, price } = req.body;

    // Check if at least one field is provided for update
    if (!bookname && !description && !author && !image && !price) {
        return res.status(400).json({ message: "No fields provided for update" });
    }

    let query = `UPDATE books SET `;
    const values = [];

    if (bookname) {
        query += `bookname = ?, `;
        values.push(bookname);
    }
    if (description) {
        query += `description = ?, `;
        values.push(description);
    }
    if (author) {
        query += `author = ?, `;
        values.push(author);
    }
    if (image) {
        query += `image = ?, `;
        values.push(image);
    }
    if (price) {
        query += `price = ?, `;
        values.push(price);
    }

    query = query.slice(0, -2) + ` WHERE id = ?`;
    values.push(id);

    db.query(query, values, (err, results) => {
        if (err) return handleErrors(res, err, "Error updating book");

        if (results.affectedRows === 0) return res.status(404).json({ message: "Book not found" });

        // Fetch the updated row
        const fetchUpdatedQuery = `SELECT * FROM books WHERE id = ?`;
        db.query(fetchUpdatedQuery, [id], (err, updatedResults) => {
            if (err) return handleErrors(res, err, "Error fetching updated book");

            res.status(200).json({ message: "Data updated successfully", book: updatedResults[0] });
        });
    });
});
// Route to delete a book by id
router.delete("/deleteBook/:id", (req, res) => {
    const id = req.params.id;
    const query = "DELETE FROM books WHERE id = ?";

    db.query(query, [id], (err, results) => {
        if (err) return handleErrors(res, err, "Error deleting book");

        if (results.affectedRows === 0) return res.status(404).json({ message: "Book not found" });

        res.status(200).json({ message: "Deleted successfully" });
    });
});

module.exports = router;
