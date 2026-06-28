import React, { useState } from 'react';
import  './Createaccount.css';

function CreateAccount() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // You could add API call here
    setMessage('Account created successfully!');
    setFormData({ name: '', email: '', password: '' });
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="container mt-5 pt-5" style={{ maxWidth: '500px' }}>
      <h2 className="text-center mb-4">Create Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            id="email"
            value={formData.email}
            onChange={handleChange}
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
            required
          />
        </div>
        <button type="submit" className="btn w-100" style={{ backgroundColor: '#FF937E',borderColor :"black",color: 'black' }}>
        Create Account
        </button>
        {message && <div className="alert alert-success mt-3">{message}</div>}
      </form>
    </div>
  );
}

export default CreateAccount;
