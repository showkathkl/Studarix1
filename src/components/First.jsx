import React from "react";
import { useNavigate } from "react-router-dom";

import logo from "../assets/studatrix.png";

import adminIcon from "../assets/admin_logo.avif";
import scholarLogo from "../assets/scholar_logo.jpg";
import teacherLogo from "../assets/teacher_logo_1.jpg";
import parentLogo from "../assets/parent_logo.png";

import "./First.css";

function First() {

  const navigate = useNavigate();

  const user = null;


  return (

    <div className="home">


      {/* NAVBAR */}

      <nav className="navbar">

        <div className="nav-left">

          <div className="logo-block">

            <img
              src={logo}
              alt="Studatrix"
              className="logo-img"
            />

            <span className="logo-tagline">
              Academic Intelligence Platform
            </span>

          </div>

        </div>


        <div className="nav-right">

          <div className="user-status">

            <span className="status-dot"></span>

            <span>
              {user ? "User Online" : "Guest Online"}
            </span>

          </div>


          {/* REGISTER BUTTON */}

          <button
            className="register-button"
            onClick={() => navigate("/register")}
          >
            Register
          </button>


          {/* LOGIN BUTTON — FIXED */}

          <button
            className="login-button"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>

      </nav>



      {/* HERO */}

      <section className="hero">

        <h1>
          Welcome to Studatrix
        </h1>

        <p>
          A unified academic intelligence system connecting Scholars,
          Educators, Parents, and Administrators into one structured ecosystem.
        </p>


        <div className="hero-buttons">


          {/* JOIN BUTTON */}

          <button
            className="primary-button"
            onClick={() => navigate("/register")}
          >
            Join Platform
          </button>


          {/* ACCESS DASHBOARD BUTTON — FIXED */}

          <button
            className="secondary-button"
            onClick={() => navigate("/login")}
          >
            Access Dashboard
          </button>

        </div>

      </section>



      {/* STATS */}

      <section className="stats-section">

        <div className="stat-card">
          <h2>12,458</h2>
          <p>Scholars Registered</p>
        </div>

        <div className="stat-card">
          <h2>842</h2>
          <p>Educators Active</p>
        </div>

        <div className="stat-card">
          <h2>9,126</h2>
          <p>Parents Connected</p>
        </div>

        <div className="stat-card">
          <h2>32</h2>
          <p>Institutions Integrated</p>
        </div>

      </section>



      {/* PORTALS */}

      <section className="portal-section">

        <h2>Platform Access Portals</h2>

        <div className="portal-grid">


          {/* ADMIN */}

          <div className="portal-card">

            <h3>Admin Portal</h3>

            <img
              src={adminIcon}
              alt="Admin"
              className="portal-icon"
            />

            <p>
              Manage system structure, user data, and platform operations.
            </p>

            <button
              onClick={() => navigate("/login")}
            >
              Access
            </button>

          </div>



          {/* SCHOLAR — FIXED */}

          <div className="portal-card">

            <h3>Scholar Portal</h3>

            <img
              src={scholarLogo}
              alt="Scholar"
              className="portal-icon"
            />

            <p>
              View academic profile, progress, and educational records.
            </p>

            <button
              onClick={() => navigate("/login")}
            >
              Access
            </button>

          </div>



          {/* EDUCATOR */}

          <div className="portal-card">

            <h3>Educator Portal</h3>

            <img
              src={teacherLogo}
              alt="Educator"
              className="portal-icon"
            />

            <p>
              Manage scholar academic data and monitor performance.
            </p>

            <button
              onClick={() => navigate("/login")}
            >
              Access
            </button>

          </div>



          {/* PARENT */}

          <div className="portal-card">

            <h3>Parent Portal</h3>

            <img
              src={parentLogo}
              alt="Parent"
              className="portal-icon"
            />

            <p>
              Monitor scholar academic progress and performance.
            </p>

            <button
              onClick={() => navigate("/login")}
            >
              Access
            </button>

          </div>


        </div>

      </section>



      {/* MISSION */}

      <section className="mission-section">

        <h2>Our Mission</h2>

        <p>

          Studatrix exists to bring structure, clarity, and intelligence to academic
          management. Our goal is to create a seamless and connected educational
          environment where information flows efficiently and securely.

        </p>

      </section>



      {/* FOOTER */}

      <footer className="footer">

        © 2026 Studatrix — Academic Intelligence Platform

      </footer>


    </div>

  );

}

export default First;