import React from "react";
import { Link } from "react-router-dom";
import './Navbar.css';  

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h2 className="logo">💙 Consultation</h2>
        <div className="nav-links">
          <Link to="/Find">Home</Link>
         
          <Link to="/problems">Problems</Link>
          <Link to="/consultation">Book</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/Sad">About us</Link>
          
          <Link to="/students">Students</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
