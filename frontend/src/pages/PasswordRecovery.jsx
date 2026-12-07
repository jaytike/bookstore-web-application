// PasswordRecovery.jsx
import React, { useState } from 'react';
import axios from 'axios';

const PasswordRecovery = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:1000/api/forgot-password', { email });
      console.log(response.data); // Check the response
      setSuccess('Email sent successfully!');
    } catch (error) {
      console.error('Error:', error.response?.data || error.message);
      setError('Error sending email. Please try again.');
    }
  };

  return (
    <div className="bg-dark text-white" style={{ minHeight: "91.5vh", padding: "20px" }}>
      <h2>Forgot Password</h2>
      {error && <p className="text-danger">{error}</p>}
      {success && <p className="text-success">{success}</p>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email Address:</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default PasswordRecovery;