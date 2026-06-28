import React from 'react';
import { Link } from 'react-router-dom';
import Grocery from '../Images/grocery image.jpg';

function Topbar() {
  return (<nav className="container navbar navbar-expand-lg navbar-light fixed-top" style={{ backgroundColor: '#FF937E', paddingTop: '2px', paddingBottom: '2px' }}>


    <div className="container-fluid px-4">
      {/* Brand Logo */}
      <Link className="navbar-brand" to="/">
        <img
          src={Grocery}
          alt="Grocery"
          style={{
            height: '40px',
            width: 'auto',
            objectFit: 'contain',
            marginRight: '10px'
          }}
        />
        <h4 className="mb-0" style={{ color: '#19183B', fontWeight: 'bold' }}>Quick Basket
        </h4>

      </Link>

      {/* Mobile Toggle Button */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNavDropdown"
        aria-controls="navbarNavDropdown"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Navbar Content */}
      <div className="collapse navbar-collapse" id="navbarNavDropdown">
        <div className="d-flex w-100 justify-content-between align-items-center">

          {/* Centered Nav Links */}
          <ul className="navbar-nav mx-auto gap-3">
            <li className="nav-item">
              <Link className="nav-link text-dark" to="/">Home</Link>
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle text-dark"
                href="#"
                id="productsDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Products
              </a>
              <ul className="dropdown-menu" aria-labelledby="productsDropdown">
                <li><Link className="dropdown-item" to="/vegetables">Vegetables</Link></li>
                <li><Link className="dropdown-item" to="/fruits">Fruits</Link></li>
                <li><Link className="dropdown-item" to="/snacks">Snacks</Link></li>
                <li><Link className="dropdown-item" to="/ice-creams">Ice Creams</Link></li>
              </ul>
            </li>

            <li className="nav-item">
              <Link className="nav-link text-dark" to="/faq">FAQ</Link>
            </li>
          </ul>

          {/* Right-Aligned Buttons */}
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <Link to="/order" className="btn btn-primary" style={{ backgroundColor: 'lightyellow', color: 'black' }}>
                Order
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/buy-now" className="btn btn-primary" style={{ backgroundColor: 'lightyellow', color: 'black' }}>
                Buy Now
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/create-account" className="btn btn-primary" style={{ backgroundColor: 'lightyellow', color: 'black' }}>
                Create Account
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/sign-in" className="btn btn-primary" style={{ backgroundColor: 'lightyellow', color: 'black' }}>
                Sign In
              </Link>

            </li>
            <li className="nav-item">
              <Link to="/contact-us" className="btn btn-primary" style={{ backgroundColor: 'lightyellow', color: 'black' }}>
                Contact Us
              </Link>
            </li>

          </ul>

        </div>
      </div>
    </div>
  </nav>
  );
}

export default Topbar;
