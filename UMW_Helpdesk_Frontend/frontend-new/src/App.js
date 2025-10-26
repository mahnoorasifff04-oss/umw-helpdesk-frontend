import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="*"
          element={
            <div style={{ textAlign: "center", padding: "100px", fontSize: "1.5rem", color: "#444" }}>
              <h2>404 - Page Not Found</h2>
              <p>Oops! The page you’re looking for doesn’t exist.</p>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
