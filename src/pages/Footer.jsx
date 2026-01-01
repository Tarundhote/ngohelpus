import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* ABOUT */}
        <div className="footer-section">
          <h3>NGO Help Us</h3>
          <p>
            NGO Help Us is dedicated to supporting communities through
            education, social welfare, and empowerment initiatives.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div className="footer-section">
          <h4>Contact</h4>
          <p>
            <EmailIcon className="footer-icon" /> support@ngohelpus.org
          </p>
          <p>📍 Indore, Madhya Pradesh</p>
        </div>

        {/* SOCIAL */}
        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <FacebookIcon />
            <TwitterIcon />
            <InstagramIcon />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} NGO Help Us. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
