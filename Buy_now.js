import React from 'react';
import './Buy_now.css';

function BuyNow() {
  return (
    <div className="container mt-5 pt-5 text-center">
      <h2 className="mb-3">Buy Now</h2>
      <p style={{ fontSize: '1.2rem' }}>
        Thank you for choosing NaturaMart! Your cart is empty for now. Please browse products and add to cart to proceed with your purchase.
      </p>
      <button className="btn mt-4" style={{ backgroundColor: '#FF937E',borderColor: 'black',color:'black' }}>
        Browse Products
      </button>
    </div>
  );
}

export default BuyNow;
