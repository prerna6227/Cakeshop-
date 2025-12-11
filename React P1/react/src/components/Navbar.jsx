import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.jsx";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Shoe Shop</h2>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/menu">Menu</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
