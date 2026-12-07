const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const app = express();
const booksRoutes = require('./routes/booksRoutes');
const authRoutes = require('./routes/authRoutes');
const forgotPasswordRouter = require('./routes/forgotPassword');
const storePurchaseRouter = require('./routes/storePurchase');

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// Email sending configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'tiketest22@gmail.com', // Replace with your Gmail address
    pass: 'dega gzyy yqxo wcvj' // Replace with your Gmail app password
  }
});

// Mount routes
app.use('/books', booksRoutes);
app.use('/api', authRoutes);
app.use('/api', forgotPasswordRouter);
app.use('/api', storePurchaseRouter);

// Email sending endpoint
app.post('/api/send-invoice', (req, res) => {
  const { email, invoiceText, address, phone_no } = req.body;

  if (!email || !address || !phone_no) {
    return res.status(400).send({ message: 'Email, address, and phone number are required' });
  }

  const mailOptions = {
    from: 'tiketest22@gmail.com', // Replace with your Gmail address
    to: email,
    subject: 'Your Invoice',
    text: `
      ${invoiceText}

      Delivery Address: ${address}
      Contact Phone: ${phone_no}
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      return res.status(500).send({ message: 'Error sending email', error: error.toString() });
    }
    res.status(200).send({ message: 'Invoice sent', info: info.response });
  });
});

// Start server
app.listen(1000, () => {
  console.log('SERVER STARTED SUCCESSFULLY on port 1000');
});
