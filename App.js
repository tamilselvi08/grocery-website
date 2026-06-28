import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CardSlider from "./Component/Fruits";
import Topbar from "./Component/Topbar";
import Products from "./Pages/Products";
import Faq from "./Component/Faq";
import CardSection from "./Component/Vegetables";
import Footer from "./Component/Footer";
import CardSection1 from "./Component/Snacks";
import CardSlider1 from "./Component/Icecreams";
import Contactus from "./Component/Contact_us";
import SignIn from "./Component/Sign_in";
import CreateAccount from './Component/Createaccount';
import BuyNow from './Component/Buy_now';
import Order from './Component/Order';

function App() {
  return (
    <Router>
      <Topbar />
      <div style={{ paddingTop: '70px' }}>
        <Routes>
          <Route
            path="/"
            element={
              <div className="container text-center mt-5 pt-5">
                <h1 style={{ fontSize: "3rem", fontWeight: "bold", color: "darkgreen" }}>
                  Welcome to QuickBasket
                </h1>
                <p style={{ fontSize: "1.5rem", marginTop: "1rem", fontWeight: "500", color: "#4d774e" }}>
                  Freshness Delivered. Nature's Goodness at Your Doorstep.
                </p>
              </div>
            }
          />

          <Route path="/products" element={<Products />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/vegetables" element={<CardSection />} />
          <Route path="/fruits" element={<CardSlider />} />
          <Route path="/snacks" element={<CardSection1 />} />
          <Route path="/ice-creams" element={<CardSlider1 />} />
          <Route path="/contact-us" element={<Contactus />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/create-account" element={<CreateAccount />} />
          <Route path="/buy-now" element={<BuyNow />} />
          <Route path="/order" element={<Order />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

