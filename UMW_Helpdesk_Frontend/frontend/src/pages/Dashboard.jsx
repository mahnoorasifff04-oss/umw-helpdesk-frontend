import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaTicketAlt, FaClipboardList, FaBullhorn, FaUsersCog, FaCogs, FaUserGraduate, FaChalkboardTeacher, FaChartBar, FaBook 
} from "react-icons/fa";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load user data from localStorage
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const userData = JSON.parse(localStorage.getItem("userData"));

    if (!isLoggedIn || !userData) {
      navigate("/login");
    } else {
      setUser(userData);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userData");
    navigate("/login");
  };

  if (!user) return null;

  // Enhanced dashboard features per category
  const features = {
    Student: [
      { icon: <FaTicketAlt size={48} />, title: "Submit Ticket", description: "Create a new support request." },
      { icon: <FaClipboardList size={48} />, title: "My Tickets", description: "Check the status of your tickets." },
      { icon: <FaBullhorn size={48} />, title: "Announcements", description: "View latest helpdesk announcements." },
      { icon: <FaBook size={48} />, title: "Resources", description: "Access learning resources and guides." },
    ],
    Faculty: [
      { icon: <FaClipboardList size={48} />, title: "Manage Tickets", description: "View and respond to student tickets." },
      { icon: <FaBullhorn size={48} />, title: "Department Reports", description: "Analyze department requests." },
      { icon: <FaUsersCog size={48} />, title: "Announcements", description: "Send updates to students." },
      { icon: <FaBook size={48} />, title: "Course Materials", description: "Upload and manage course content." },
    ],
    HOD: [
      { icon: <FaChartBar size={48} />, title: "Department Overview", description: "Monitor all department tickets." },
      { icon: <FaTicketAlt size={48} />, title: "Approve Requests", description: "Approve or reject ticket requests." },
      { icon: <FaBullhorn size={48} />, title: "Reports", description: "Generate department reports." },
      { icon: <FaChalkboardTeacher size={48} />, title: "Faculty Management", description: "Manage department faculty members." },
    ],
    Admin: [
      { icon: <FaUsersCog size={48} />, title: "User Management", description: "Manage all users and roles." },
      { icon: <FaCogs size={48} />, title: "System Settings", description: "Configure helpdesk settings." },
      { icon: <FaClipboardList size={48} />, title: "All Tickets", description: "View and manage all tickets." },
      { icon: <FaBullhorn size={48} />, title: "Announcements", description: "Broadcast messages to all users." },
    ],
    Outsider: [
      { icon: <FaTicketAlt size={48} />, title: "Submit Query", description: "Send a general request to helpdesk." },
      { icon: <FaBullhorn size={48} />, title: "Announcements", description: "View public helpdesk updates." },
    ],
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start p-6"
      style={{ background: "linear-gradient(135deg, #1e3a8a, #3b82f6)" }}
    >
      {/* Top Bar */}
      <div className="w-full max-w-6xl flex justify-between items-center mt-6 mb-10 px-4">
        <h1 className="text-3xl font-bold text-white">
          Welcome, {user.name} ({user.category})
        </h1>
        <div className="flex space-x-4">
          <button
            onClick={() => navigate("/home")}
            className="bg-white/80 text-blue-700 font-semibold px-6 py-2 rounded-xl shadow hover:bg-white transition duration-300"
          >
            Back to Home
          </button>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white font-semibold px-6 py-2 rounded-xl shadow hover:bg-red-700 transition duration-300"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {features[user.category].map((feature, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center p-8 bg-white/90 dark:bg-blue-900/70 backdrop-blur-md rounded-3xl shadow-2xl hover:scale-105 transform transition duration-300 cursor-pointer"
          >
            <div className="text-blue-700 dark:text-white mb-4">{feature.icon}</div>
            <h3 className="text-2xl font-bold mb-2 text-blue-900 dark:text-white">{feature.title}</h3>
            <p className="text-gray-700 dark:text-gray-200 text-center">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
