import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Grocery from '../Images/grocery image.jpg';
const Footer = () => {
  return (
    <footer
      className="pt-5 border-top"
      style={{ backgroundColor: "#FF937E", borderTop: "2px solid black" }}
      role="contentinfo"
    >
      <Container>
        <Row>
          <Col md={6}>
            <div className="d-flex align-items-center mb-3">
              <img
                      src={Grocery}
                                     alt="Grocery Logo"
                         style={{ width: 100, height: 100, marginRight: 10, objectFit: "cover", borderRadius: "8px" }}
                      />

            </div>
            <p style={{ maxWidth: 300, color: "black" }}>
              Your trusted store for farm-fresh produce, organic groceries, and
              same-day delivery.
            </p>
          </Col>

          <Col md={3}>
            <h6 className="fw-bold text-dark">Shop</h6>
            <nav>
              <ul className="list-unstyled">
                <li><a href="#home" className="text-dark text-decoration-none">Home</a></li>
                <li><a href="#fruits" className="text-dark text-decoration-none">Fruits</a></li>
                <li><a href="#vegetables" className="text-dark text-decoration-none">Vegetables</a></li>
                <li><a href="#dairy" className="text-dark text-decoration-none">Dairy</a></li>
              </ul>
            </nav>
          </Col>

          <Col md={3}>
            <h6 className="fw-bold text-dark">Customer Service</h6>
            <nav>
              <ul className="list-unstyled">
                <li><a href="#contact" className="text-dark text-decoration-none">Contact Us</a></li>
                <li><a href="#delivery" className="text-dark text-decoration-none">Delivery Info</a></li>
                <li><a href="#returns" className="text-dark text-decoration-none">Returns</a></li>
                <li><a href="#privacy" className="text-dark text-decoration-none">Privacy Policy</a></li>
              </ul>
            </nav>
          </Col>
        </Row>

        <hr className="border-dark" />

        <Row className="pb-3 align-items-center">
          <Col md={6}>
            <small className="text-dark">© 2025 NaturaMart. All Rights Reserved.</small>
          </Col>

          <Col md={6} className="text-md-end text-center mt-3 mt-md-0">
            <a href="#facebook" className="text-dark me-3" aria-label="Facebook">
              🌐
            </a>
            <a href="#instagram" className="text-dark me-3" aria-label="Instagram">
              📸
            </a>
            <a href="#twitter" className="text-dark" aria-label="Twitter">
              🐦
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
