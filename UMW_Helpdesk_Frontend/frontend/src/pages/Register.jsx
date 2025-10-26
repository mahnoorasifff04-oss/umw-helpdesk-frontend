import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    category: "",
  });
  const [message, setMessage] = useState("");

  const categories = ["Student", "Faculty", "HOD", "Admin", "Outsider"];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password || !formData.category) {
      setMessage("⚠️ Please fill all required fields.");
      return;
    }

    // Save user in localStorage
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userData", JSON.stringify(formData));

    // Redirect to dashboard
    navigate("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: "url('/images/uni-bg.jpg')" }}
    >
      <div className="w-full max-w-lg bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl border border-blue-300 p-8">
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-2">Create Your Helpdesk Account</h2>
        <p className="text-gray-600 text-center mb-6">Please fill out the form below to register</p>

        {message && <div className="p-3 bg-red-100 text-red-700 font-semibold text-center rounded-md mb-4">{message}</div>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex flex-col">
            <label className="font-semibold text-blue-700 mb-1">Full Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              className="p-2 border-2 border-blue-200 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-blue-700 mb-1">Email *</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="p-2 border-2 border-blue-200 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-blue-700 mb-1">Password *</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="p-2 border-2 border-blue-200 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-blue-700 mb-1">Phone Number</label>
            <PhoneInput
              country={"pk"}
              value={formData.phone}
              onChange={(value) => setFormData({ ...formData, phone: value })}
              inputStyle={{ width: "100%", borderRadius: "6px", border: "2px solid #bfdbfe" }}
            />
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-blue-700 mb-1">Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="p-2 border-2 border-blue-200 rounded-md focus:ring-2 focus:ring-blue-400 outline-none bg-white"
            >
              <option value="">Select Category</option>
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded-md font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <span className="text-blue-600 font-semibold cursor-pointer hover:underline" onClick={() => navigate("/login")}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
