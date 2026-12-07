import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const PaymentGateway = () => {
  const { cart, setCart } = useContext(CartContext);
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: '',
    email: '',
    address: '',
    phone_no: '',
  });
  const [codDetails, setCodDetails] = useState({
    address: '',
    email: '',
    phone_no: '',
  });
  const [paypalDetails, setPaypalDetails] = useState({
    email: '',
    address: '',
    phone_no: '',
  });
  const navigate = useNavigate();

  const calculateTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const handleInputChange = (setter) => (e) => {
    const { name, value } = e.target;
    setter((prev) => ({ ...prev, [name]: value }));
  };

  const generateInvoiceData = (cart, paymentMethod, address, phone_no) => {
    const invoiceData = {
      books: cart.map((book) => ({
        name: book.bookname,
        price: book.price,
        quantity: book.quantity,
      })),
      totalPrice: cart.reduce((total, book) => total + book.price * book.quantity, 0),
      paymentMethod,
      address,
      phone_no,
    };
    return invoiceData;
  };

  const createEmailTemplate = (invoiceData) => {
    const emailTemplate = `
      <h2>Invoice for Book Purchase</h2>
      <p>Dear Customer,</p>
      <p>Thank you for your purchase. Below is the invoice for your order:</p>
      <table border="1" style="border-collapse: collapse; width: 100%; text-align: left;">
        <thead>
          <tr>
            <th>Book Name</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${invoiceData.books
            .map(
              (book) => `
            <tr>
              <td>${book.name}</td>
              <td>Rs.${book.price}</td>
              <td>${book.quantity}</td>
              <td>Rs.${book.price * book.quantity}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>
      <p><strong>Total Price: Rs.${invoiceData.totalPrice}</strong></p>
      <p>Payment Method: ${invoiceData.paymentMethod}</p>
      <p>Address: ${invoiceData.address}</p>
      <p>Phone Number: ${invoiceData.phone_no}</p>
      <p>Thank you for shopping with us!</p>
    `;
    return emailTemplate;
  };

  const sendEmail = async (email, emailTemplate) => {
    try {
      await axios.post('http://localhost:1000/api/send-invoice', {
        email,
        invoiceText: emailTemplate,
      });
      console.log('Invoice email sent successfully!');
    } catch (error) {
      console.error('Error sending email:', error);
    }
  };

  const handlePayment = async () => {
    try {
      let purchaseDetails = {};
      const user = JSON.parse(localStorage.getItem('user'));
      const userId = user.email;
  
      // Prepare purchase details based on payment method
      if (paymentMethod === 'creditCard') {
        purchaseDetails = {
          userId,
          totalPrice: calculateTotalPrice(),
          paymentMethod,
          address: cardDetails.address,
          phone_no: cardDetails.phone_no,
          email: cardDetails.email, // Capture email for credit card payment
        };
      } else if (paymentMethod === 'cashOnDelivery') {
        purchaseDetails = {
          userId,
          totalPrice: calculateTotalPrice(),
          paymentMethod,
          address: codDetails.address,
          phone_no: codDetails.phone_no,
          email: codDetails.email, // Capture email for COD payment
        };
      } else if (paymentMethod === 'paypal') {
        purchaseDetails = {
          userId,
          totalPrice: calculateTotalPrice(),
          paymentMethod,
          address: paypalDetails.address,
          phone_no: paypalDetails.phone_no,
          email: paypalDetails.email, // Capture email for PayPal payment
        };
      }
  
      // Validate required fields
      if (!purchaseDetails.address || !purchaseDetails.phone_no || !purchaseDetails.email) {
        alert('Please fill in all the required fields.');
        return;
      }
  
      // Store purchase details and send invoice
      const response = await axios.post('http://localhost:1000/api/store-purchase', purchaseDetails);
  
      if (response.status === 200) {
        const invoiceData = generateInvoiceData(cart, purchaseDetails.paymentMethod, purchaseDetails.address, purchaseDetails.phone_no);
        const emailTemplate = createEmailTemplate(invoiceData);

        // Send the email
        await sendEmail(purchaseDetails.email, emailTemplate);

        alert('Purchase successful and invoice sent to your email!');
        setCart([]); // Clear the cart
        navigate('/success'); // Navigate to the success page
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error('Error during payment:', error);
      alert('Payment failed. Please try again later.');
    }
  };

  return (
    <div className="bg-dark" style={{ minHeight: '91.5vh' }}>
      <div className="d-flex justify-content-center align-items-center py-3">
        <h4 className="text-white">Payment Gateway</h4>
      </div>
      <div className="d-flex flex-column align-items-center">
        <h5 className="text-white">Total Price: Rs.{calculateTotalPrice()}</h5>
        <form>
          <div className="mb-3">
            <label className="text-white">Payment Method:</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="form-select"
            >
              <option value="creditCard">Credit/Debit Card</option>
              <option value="paypal">PayPal</option>
              <option value="cashOnDelivery">Cash on Delivery</option>
            </select>
          </div>

          {/* Form fields for each payment method */}
          {paymentMethod === 'creditCard' &&
            Object.keys(cardDetails).map((key) => (
              <div className="mb-3" key={key}>
                <label className="form-label text-white">{key.replace(/_/g, ' ')}</label>
                <input
                  type={key === 'email' ? 'email' : 'text'}
                  className="form-control"
                  name={key}
                  value={cardDetails[key]}
                  onChange={handleInputChange(setCardDetails)}
                  required
                />
              </div>
            ))}

          {paymentMethod === 'paypal' &&
            Object.keys(paypalDetails).map((key) => (
              <div className="mb-3" key={key}>
                <label className="form-label text-white">{key.replace(/_/g, ' ')}</label>
                <input
                  type={key === 'email' ? 'email' : 'text'}
                  className="form-control"
                  name={key}
                  value={paypalDetails[key]}
                  onChange={handleInputChange(setPaypalDetails)}
                  required
                />
              </div>
            ))}

          {paymentMethod === 'cashOnDelivery' &&
            Object.keys(codDetails).map((key) => (
              <div className="mb-3" key={key}>
                <label className="form-label text-white">{key.replace(/_/g, ' ')}</label>
                <input
                  type={key === 'email' ? 'email' : 'text'}
                  className="form-control"
                  name={key}
                  value={codDetails[key]}
                  onChange={handleInputChange(setCodDetails)}
                  required
                />
              </div>
            ))}

          <button type="button" className="btn btn-primary" onClick={handlePayment}>
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentGateway;
