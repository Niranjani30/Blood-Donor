import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png"; // logo import

const Navbar = () => {
  return (
    <div className="navbar-container">
      {/* Logo on left */}
      <div className="nav-logo">
        <Link to="/">
          <img src={logo} alt="Logo" />
        </Link>
      </div>

      {/* Navigation links */}
      <div className="nav-links">
        <div className="nav-card">
          <Link to="/">Home</Link>
        </div>
        <div className="nav-card">
          <Link to="/about">About</Link>
        </div>
        <div className="nav-card">
          <Link to="/services">Services</Link>
        </div>
        <div className="nav-card">
          <Link to="/login">Login</Link>
        </div>
        <div className="nav-card">
          <Link to="/add-donor">Donate</Link>
        </div>
        <div className="nav-card">
          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
