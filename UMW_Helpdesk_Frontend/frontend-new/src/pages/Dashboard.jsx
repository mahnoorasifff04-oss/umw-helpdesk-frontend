import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUsers, FaTicketAlt, FaCogs, FaChartBar, FaClipboardList, FaBell } from "react-icons/fa";
import "../css/Dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    const role = localStorage.getItem("role");
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (!loggedIn || !data) navigate("/register");
    setUser({ ...data, role });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    localStorage.removeItem("role");
    localStorage.removeItem("isLoggedIn");
    navigate("/register");
  };

  const features = {
    admin: [
      { name: "Manage Users", icon: <FaUsers /> },
      { name: "View Tickets", icon: <FaTicketAlt /> },
      { name: "System Settings", icon: <FaCogs /> },
      { name: "Generate Reports", icon: <FaChartBar /> },
    ],
    student: [
      { name: "Create Tickets", icon: <FaTicketAlt /> },
      { name: "View Ticket Status", icon: <FaClipboardList /> },
      { name: "Recent Activities", icon: <FaBell /> },
      { name: "Feedback", icon: <FaClipboardList /> },
    ],
    faculty: [
      { name: "Check Student Requests", icon: <FaClipboardList /> },
      { name: "Post Announcements", icon: <FaBell /> },
      { name: "Manage Classes", icon: <FaCogs /> },
      { name: "View Reports", icon: <FaChartBar /> },
    ],
    hod: [
      { name: "Approve Requests", icon: <FaClipboardList /> },
      { name: "Manage Faculty", icon: <FaUsers /> },
      { name: "View Department Reports", icon: <FaChartBar /> },
    ],
    guest: [
      { name: "View Info", icon: <FaUsers /> },
      { name: "Contact Support", icon: <FaTicketAlt /> },
      { name: "Register/Login", icon: <FaCogs /> },
    ],
  };

  return (
    <div className="dashboard-fullscreen">
      {/* Header */}
      <header className="dashboard-header">
        <h1>Welcome, {user.name} ({user.role})</h1>
        <div className="header-buttons">
          <button onClick={() => navigate("/home")}>Home</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Features Grid */}
        <section className="features-grid">
          {features[user.role]?.map((f, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.name}</h3>
            </div>
          ))}
        </section>

        {/* Recent Activities */}
        <section className="recent-activities">
          <h2>Recent Activities</h2>
          {user.activities?.length > 0 ? (
            <ul>
              {user.activities.map((act, i) => <li key={i}>{act}</li>)}
            </ul>
          ) : <p>No recent activities</p>}
        </section>
      </main>
    </div>
  );
}
