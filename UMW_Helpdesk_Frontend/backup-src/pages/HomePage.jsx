import React from "react";
import "./HomePage.css";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <Navbar />
      <div className="home-content">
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
  );
}

export default HomePage;
