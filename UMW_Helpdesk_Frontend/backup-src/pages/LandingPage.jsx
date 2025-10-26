import React from "react";
import "./LandingPage.css";
import { useNavigate } from "react-router-dom";
import uniLogo from "../assets/uni-logo.png";

function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/home");
  };

  return (
    <div className="landing-container">
      <video autoPlay muted loop className="background-video">
        <source src="/bg-video.mp4.mp4" type="video/mp4" />
      </video>

      <div className="overlay">
        <img src={uniLogo} alt="University Logo" className="uni-logo" />
        <h1>Welcome to University of Mianwali Helpdesk</h1>
        <p>
          Excellence • Innovation • Wisdom  
          <br />  
          Get quick support, submit queries, and explore campus services easily.
        </p>
        <button className="get-started-btn" onClick={handleGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
