const nodemailer = require('nodemailer');
const express = require('express');
const router = express.Router();
const db = require('../connection/conn');

// Email transporter configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'tiketest22@gmail.com', // Replace with your Gmail address
    pass: 'dega gzyy yqxo wcvj',  // Replace with your Gmail app password
  },
});

// Helper function to create an email template
const createInvoiceEmail = (purchaseDetails) => {
  const { totalPrice, paymentMethod, address, phone_no } = purchaseDetails;
  return `
    <h2>Invoice for Your Purchase</h2>
    <p>Dear Customer,</p>
    <p>Thank you for your purchase. Here are the details of your transaction:</p>
    <ul>
      <li><strong>Total Price:</strong> Rs.${totalPrice}</li>
      <li><strong>Payment Method:</strong> ${paymentMethod}</li>
      <li><strong>Address:</strong> ${address}</li>
      <li><strong>Phone Number:</strong> ${phone_no}</li>
    </ul>
    <p>We appreciate your business!</p>
  `;
};

// Store purchase and send email
router.post('/store-purchase', (req, res) => {
  const { userId, totalPrice, paymentMethod, address, phone_no, email } = req.body;

  if (!address || !phone_no || !email) {
    return res.status(400).json({ message: 'Address, phone number, and email are required' });
  }

  const query = `
    INSERT INTO purchases (user_email, total_price, payment_method, address, phone_no) 
    VALUES (?, ?, ?, ?, ?)
  `;
  const values = [userId, totalPrice, paymentMethod, address, phone_no];

  db.query(query, values, (err, results) => {
    if (err) {
      console.error('Error storing purchase details:', err);
      return res.status(500).json({ message: 'Error storing purchase details' });
    }

    // Send invoice email
    const emailTemplate = createInvoiceEmail({ totalPrice, paymentMethod, address, phone_no });
    const mailOptions = {
      from: 'tiketest22@gmail.com',
      to: email,
      subject: 'Invoice for Your Purchase',
      html: emailTemplate,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Error sending email:', error);
        return res.status(500).json({ message: 'Error sending email', error: error.toString() });
      }

      console.log('Email sent:', info.response);
      res.status(200).json({ message: 'Purchase stored and invoice sent successfully' });
    });
  });
});

module.exports = router;
