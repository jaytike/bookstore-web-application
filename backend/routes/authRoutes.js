// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../connection/conn'); // MySQL connection

// Registration endpoint
router.post('/register', async (req, res) => {
  const { username, email, password, confirmPassword } = req.body;

  // Validate input
  if (!username || !email || !password || !confirmPassword) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Check if user already exists
  const existingUserQuery = 'SELECT * FROM users WHERE username = ? OR email = ?';
  db.query(existingUserQuery, [username, email], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (results.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Check if password and confirm password match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    // Insert new user
    const insertUserQuery = 'INSERT INTO users (username, email, password) VALUES (?, ?, ?)';
    db.query(insertUserQuery, [username, email, password], (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.status(201).json({ message: 'User registered successfully' });
    });
  });
});

// Login endpoint
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  console.log(`Login attempt with username: ${username}`);

  const userQuery = 'SELECT * FROM users WHERE username = ?';
  db.query(userQuery, [username], (err, results) => {
    if (err) {
      console.error(`Error querying database: ${err}`);
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length === 0) {
      console.log(`User not found with username: ${username}`);
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const user = results[0];
    if (user.password !== password) {
      console.log(`Password mismatch for user: ${username}`);
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    console.log(`Login successful for user: ${username}`);
    res.status(200).json({ 
      message: 'Login successful', 
      user: { username: user.username, email: user.email } 
    });
  });
});

module.exports = router;
