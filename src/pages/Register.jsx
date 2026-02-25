import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "scholar"
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = () => {

    const existingUsers =
      JSON.parse(localStorage.getItem("users")) || [];

    const userExists =
      existingUsers.find(
        u => u.email === formData.email
      );

    if (userExists) {
      setError("User already exists");
      return;
    }

    existingUsers.push(formData);

    localStorage.setItem(
      "users",
      JSON.stringify(existingUsers)
    );

    navigate("/login");
  };

  return (

    <div className="register-page">

      <div className="register-card">

        <h1>Create Account</h1>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="input"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="input"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="input"
        />

        <select
          name="role"
          onChange={handleChange}
          className="input"
        >
          <option value="scholar">Scholar</option>
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="parent">Parent</option>
        </select>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <button
          className="register-btn"
          onClick={handleRegister}
        >
          Register
        </button>

      </div>

      <style>{`
      .register-page {
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg,#2563eb,#06b6d4);
      }

      .register-card {
        width: 400px;
        padding: 40px;
        background: white;
        border-radius: 16px;
        text-align: center;
      }

      .input {
        width: 100%;
        padding: 12px;
        margin-bottom: 15px;
        border-radius: 8px;
        border: 1px solid #e5e7eb;
      }

      .register-btn {
        width: 100%;
        padding: 12px;
        background: linear-gradient(135deg,#2563eb,#06b6d4);
        border: none;
        color: white;
        border-radius: 8px;
        cursor: pointer;
      }

      .error {
        color: red;
        margin-bottom: 10px;
      }
      `}</style>

    </div>
  );
}

export default Register;