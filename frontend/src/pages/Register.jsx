import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import registerImage from '../images/register.jpg'; // Import the image

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('All fields are required.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    try {
      const response = await axios.post('http://localhost:1000/api/register', formData);
      alert('Registration successful!');
      navigate('/login'); // Redirect to login page after successful registration
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="bg-dark text-white d-flex align-items-center" style={{ minHeight: '91.5vh', padding: '20px' }}>
      <div className="container d-flex justify-content-center align-items-center">
        <div className="row w-100 g-4" style={{ maxWidth: '900px', gap: '20px' }}>
          {/* Image Section */}
          <div
            className="col-md-6"
            style={{
              borderRadius: '10px',
              overflow: 'hidden',
              background: '#495057',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 1, // Make it flex like the form
              padding: '20px',
            }}
          >
            <img
              src={registerImage}
              alt="Register"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '10px',
              }}
            />
          </div>

          {/* Form Section */}
          <div
            className="col-md-6 d-flex flex-column justify-content-center align-items-center"
            style={{
              background: '#6c757d',
              borderRadius: '10px',
              padding: '20px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
              flex: 1, // Make it the same size as the image
            }}
          >
            <h2 className="mb-4">Register</h2>
            {error && <p className="text-danger">{error}</p>}
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Confirm Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100">
                Register
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
