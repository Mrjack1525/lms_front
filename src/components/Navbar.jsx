import React from 'react';
import { FaUserCircle } from "react-icons/fa";
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar2">
      <div className="nav-links">
        <img src="./openlibrary-logo.png" alt="Library Logo" className="logo" />
        <a href="#home" className="active">Home</a>
        <a href="#about">About</a>
        <a href="#collections">Collections</a>
        <a href="#events">Events</a>
        <a href="#support">Support</a>
        <a href="#contact">Contact</a>
      </div>
      <div className="nav-right">
        <FaUserCircle className="user-icon" />
        <a href="/login">Log In </a>
        <a href="/signup">Sign Up</a>
      </div>
    </nav>
  );
};

export default Navbar;
