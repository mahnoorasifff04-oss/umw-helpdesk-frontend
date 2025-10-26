import React from "react";
import "../css/HomePage.css";
import { useNavigate } from "react-router-dom";
import uniBg from "../assets/uni-bg.jpg"; // ✅ Import background image

function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${uniBg})` }}
    >
      {/* Navigation Bar */}
      <nav className="home-navbar">
        <div className="nav-logo">UMW Helpdesk</div>
        <div className="nav-buttons">
          <button onClick={() => navigate("/")}>Back</button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="home-content">
        <div className="home-overlay">
          <h1 className="home-title">
            Empowering UMW — Your Smart Helpdesk for Support & Information
          </h1>
          <p className="home-subtitle">
            Login or Register to manage queries, events, and campus updates.
          </p>
          <div className="buttons">
            <button className="home-btn" onClick={() => navigate("/login")}>
              Login
            </button>
            <button className="home-btn" onClick={() => navigate("/register")}>
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
