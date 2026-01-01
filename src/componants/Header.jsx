import React, { useState } from "react";
import "./Header.css";
import { Link } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false); // 🔴 extra state

  return (
    <div className="container">
      <div className="logo">
        <img src="/ngologo.jpg" alt="logo" />
      </div>

      {/* NAVBAR */}
      <div className={`navbar ${open ? "active" : ""}`}>
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contact Us</Link>
      </div>

      {/* HAMBURGER ICON (NEW) */}
      <div className="menu-icon" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </div>
  );
};

export default Header;
