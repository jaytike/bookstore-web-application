// routes/forgotPassword.js
const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const connection = require('../connection/conn'); // MySQL connection

router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;

  try {
    // Query the users table to find the user by email
    const query = 'SELECT * FROM users WHERE email = ?';
    connection.query(query, [email], (error, results) => {
      if (error) {
        console.error('Database query error:', error);
        return res.status(500).json({ message: 'Database error' });
      }

      // Check if the user exists
      if (results.length === 0) {
        return res.status(404).json({ message: 'User  not found' });
      }

      const user = results[0]; // Get the first matching user

      // Create a transporter for sending emails
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false, // Use STARTTLS
        auth: {
          user: 'tiketest22@gmail.com', // Your Gmail address
          pass: 'dega gzyy yqxo wcvj', // Your Gmail app password
        },
      });

      // Define the email content
      const mailOptions = {
        from: 'tiketest22@gmail.com',
        to: email,
        subject: 'Forgot Password',
        text: `Your password is: ${user.password}`,
      };

      // Send the email
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error('Error sending email:', error);
          return res.status(500).json({ message: 'Error sending email' });
        }
        console.log('Email sent:', info.response);
        res.json({ message: 'Password recovery Email sent successfully on registered email address' });
      });
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;