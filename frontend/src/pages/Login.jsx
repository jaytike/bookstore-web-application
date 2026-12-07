import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import loginImage from '../images/login.jpg'; // Import the image

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:1000/api/login', formData);
      alert('Login successful!');
      localStorage.setItem('user', JSON.stringify(response.data.user)); // Store user info in localStorage

      // Check if the user is admin
      if (response.data.user.username === 'admin') {
        navigate('/books'); // Redirect to Home page for admin
      } else {
        navigate('/'); // Redirect to User Home page for regular users
      }
    } catch (err) {
      setError('Login failed. Please check your credentials.');
    }
  };

  return (
    <div
      className="bg-dark text-white d-flex align-items-center"
      style={{ minHeight: '91.5vh', padding: '20px' }}
    >
      <div
        className="container d-flex justify-content-between align-items-center"
        style={{
          maxWidth: '900px',
          gap: '70px', // Add gap between the image and form
        }}
      >
        {/* Image Section */}
        <div
  className="image-container"
  style={{
    flex: 1,
    borderRadius: '10px',
    overflow: 'hidden',
    background: '#495057',
    width: '400px', // Set desired width
    height: '300px', // Set desired height
    display: 'flex', // Center the image within the container
    alignItems: 'center',
    justifyContent: 'center',
  }}
>
  <img
    src={loginImage}
    alt="Login"
    style={{
      width: '100%', // Make the image responsive to the container's dimensions
      height: '100%', // Adjust height proportionally
      objectFit: 'cover', // Ensure the image covers the container
    }}
  />
</div>


        {/* Form Section */}
        <div
          className="form-container"
          style={{
            flex: 1,
            background: '#6c757d',
            borderRadius: '10px',
            padding: '20px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
          }}
        >
          <h2 className="mb-4">Login</h2>
          {error && <p className="text-danger">{error}</p>}
          <form onSubmit={handleSubmit}>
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
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <p>
                Forgot password?{' '}
                <a href="/forgot-password" style={{ color: '#0d6efd' }}>
                  Click here
                </a>
              </p>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
