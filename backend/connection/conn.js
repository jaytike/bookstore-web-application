const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",        // MySQL username (default is "root" for XAMPP)
    password: "",        // MySQL password (leave empty if you didn’t set one in XAMPP)
    database: "bookstore" // Replace with your database name
});

connection.connect((err) => {
    if (err) {
        console.error("Connection failed: " + err.stack);
        return;
    }
    console.log("Connected to MySQL as ID " + connection.threadId);
});

module.exports = connection;
