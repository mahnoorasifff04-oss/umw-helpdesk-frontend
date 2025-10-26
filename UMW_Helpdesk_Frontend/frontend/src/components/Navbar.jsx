import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import uniLogo from "../assets/uni-logo.png";

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-left" onClick={() => navigate("/")}>
        <img src={uniLogo} alt="Logo" className="nav-logo" />
        <span className="nav-title">University of Mianwali</span>
      </div>

      <ul className="nav-links">
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><button className="back-btn" onClick={() => navigate("/")}>Back</button></li>
      </ul>
    </nav>
  );
}

export default Navbar;
