// src/Pages/SignIn.js
import React, { useState } from 'react';
import './Sign_in.css'; // Optional: for custom styles

function SignIn() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Dummy sign-in logic
    if (formData.email === 'user@example.com' && formData.password === 'password') {
      setMessage('Signed in successfully!');
    } else {
      setMessage('Invalid email or password');
    }

    // Reset fields
    setFormData({ email: '', password: '' });

    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="container mt-5 pt-5" style={{ maxWidth: '400px' }}>
      <h2 className="text-center mb-4">Sign In</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter password"
            required
          />
        </div>
        <button type="submit" className="btn w-100" style={{ backgroundColor: '#FF937E',borderColor:'black', color: 'black' }}>
          Sign In
        </button>
        {message && (
          <div className={`alert mt-3 ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
}

export default SignIn;
