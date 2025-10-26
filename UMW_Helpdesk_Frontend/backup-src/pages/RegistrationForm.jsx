import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function RegistrationForm({ title, role, category, fields, note }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("🎉 Registration Successful!");

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("role", role);
    localStorage.setItem(`${role}_data`, JSON.stringify({ ...formData, phone }));

    setTimeout(() => {
      if (role === "admin") navigate("/dashboard/admin");
      else if (role === "faculty") navigate("/dashboard/faculty");
      else if (role === "hod") navigate("/dashboard/hod");
      else if (role === "student_current") navigate("/dashboard/student/current");
      else if (role === "student_prospective") navigate("/dashboard/student/prospective");
    }, 1500);
  };

  return (
    <div className="space-y-4">
      {/* ✅ Heading and success message */}
      {title && (
        <h2 className="text-2xl font-bold text-blue-700 text-center mb-2 drop-shadow-sm">
          {title}
        </h2>
      )}

      {note && (
        <p className="text-sm text-gray-600 text-center mb-4 italic">{note}</p>
      )}

      {message && (
        <div className="p-3 bg-green-100 text-green-700 font-semibold text-center rounded-md mb-4 animate-pulse">
          {message}
        </div>
      )}

      {/* ✅ Form */}
      <form onSubmit={handleSubmit} className="space-y-4 text-left">
        {fields
          ?.filter((field) => field.name !== "department")
          .map((field) => (
            <div key={field.name}>
              <label className="block font-semibold text-blue-700 mb-1">
                {field.label} {field.required && "*"}
              </label>

              {field.type === "select" ? (
                <select
                  name={field.name}
                  required={field.required}
                  onChange={handleChange}
                  className="w-full border-2 border-blue-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option value="">Select...</option>
                  {field.options.map((opt, idx) => (
                    <option key={idx} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : field.type === "phone" ? (
                <PhoneInput
                  country={"pk"}
                  value={phone}
                  onChange={setPhone}
                  inputStyle={{
                    width: "100%",
                    borderRadius: "6px",
                    border: "2px solid #bfdbfe",
                  }}
                />
              ) : (
                <input
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder || ""}
                  required={field.required}
                  onChange={handleChange}
                  className="w-full border-2 border-blue-200 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              )}
            </div>
          ))}

        {role !== "admin" && (
          <div>
            <label className="block font-semibold text-blue-700 mb-1">
              Department *
            </label>
            <select
              name="department"
              required
              onChange={handleChange}
              className="w-full border-2 border-blue-200 rounded-md p-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Select Department</option>
              {departments.map((dept, index) => (
                <option key={index} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 shadow-md transition duration-300 font-semibold"
        >
          Register
        </button>

        <p className="text-sm text-center mt-2">
          Already have an account?{" "}
          <span
            className="text-blue-600 font-semibold cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
