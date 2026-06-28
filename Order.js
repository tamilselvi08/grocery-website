import React, { useState } from 'react';
import './Order.css';

function Order() {
  const [orderDetails, setOrderDetails] = useState({
    product: '',
    quantity: '',
    address: '',
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setOrderDetails((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    setOrderDetails({ product: '', quantity: '', address: '' });
    setTimeout(() => setOrderPlaced(false), 3000);
  };

  return (
    <div className="container mt-5 pt-5" style={{ maxWidth: '500px' }}>
      <h2 className="text-center mb-4">Place Your Order</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="product" className="form-label">Product Name</label>
          <input
            type="text"
            id="product"
            className="form-control"
            value={orderDetails.product}
            onChange={handleChange}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="quantity" className="form-label">Quantity</label>
          <input
            type="number"
            id="quantity"
            className="form-control"
            value={orderDetails.quantity}
            onChange={handleChange}
            required
            min="1"
          />
        </div>
        <div className="mb-3">
          <label htmlFor="address" className="form-label">Delivery Address</label>
          <textarea
            id="address"
            className="form-control"
            rows="3"
            value={orderDetails.address}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit" className="btn w-100" style={{ backgroundColor: '#FF937E',borderColor:'black', color: 'black' }}>
          Place Order
        </button>
        {orderPlaced && (
          <div className="alert alert-success mt-3">
            Order placed successfully!
          </div>
        )}
      </form>
    </div>
  );
}

export default Order;
