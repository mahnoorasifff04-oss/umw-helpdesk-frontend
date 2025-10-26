import React, { useState } from "react";
import "../css/Register.css";
import { useNavigate } from "react-router-dom";
import uniBg from "../assets/uni-bg.jpg";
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
    department: "" 
  });
  const [message, setMessage] = useState("");

  const categories = ["Student", "Faculty", "HOD", "Admin", "Outsider"];

  const departments = [
    "Department of Botany",
    "Department of Biotechnology",
    "Department of Chemistry",
    "Department of Computer Science and IT",
    "Department of Mathematics",
    "Department of Physics",
    "Department of Statistics and Data Science",
    "Department of Zoology",
    "Department of Microbiology",
    "Faculty of Social Sciences & Humanities",
    "Department of Arabic and Islamic Studies",
    "Department of Business Administration",
    "Department of Commerce",
    "Department of Education",
    "Department of Economics",
    "Department of English Language & Literature",
    "Department of Psychology",
    "Department of Urdu",
    "Department of Political Science",
    "Department of IR",
  ];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // Strong password validation
  const isValidPassword = (pwd) => {
    const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;
    return regex.test(pwd);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.password || !formData.category || 
        (formData.category !== "Admin" && !formData.department)) {
      setMessage("⚠️ Please fill all required fields.");
      return;
    }

    if (!isValidPassword(formData.password)) {
      setMessage("⚠️ Password must be 8+ characters and include letters, numbers, special character.");
      return;
    }

    // Map category to role used in Dashboard
    let roleMap = {
      "Admin": "admin",
      "Faculty": "faculty",
      "HOD": "hod",
      "Student": "student",
      "Outsider": "guest"
    };

    localStorage.setItem("role", roleMap[formData.category]);
    localStorage.setItem("userData", JSON.stringify(formData));
    localStorage.setItem("isLoggedIn", "true");

    // Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div className="register-container" style={{ backgroundImage: `url(${uniBg})` }}>
      <div className="register-box">
        <h2 className="register-title">Create Your Helpdesk Account</h2>
        <p className="register-subtitle">Please fill out the form below to register</p>
        {message && <div className="error-msg">{message}</div>}

        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} />
          <PhoneInput country="pk" value={formData.phone} onChange={(phone) => setFormData({ ...formData, phone })} />
          
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">Select Category</option>
            {categories.map((c, idx) => <option key={idx} value={c}>{c}</option>)}
          </select>

          {formData.category && formData.category !== "Admin" && (
            <select name="department" value={formData.department} onChange={handleChange}>
              <option value="">Select Department</option>
              {departments.map((dept, idx) => (
                <option key={idx} value={dept}>{dept}</option>
              ))}
            </select>
          )}

          <button type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}
