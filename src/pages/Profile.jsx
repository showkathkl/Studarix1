import React from "react";

function Profile() {

  const scholar = {
    name: "Tejes J",
    id: "2500030159",
    role: "Day Scholar",
    program: "B.Tech Computer Science",
    institution: "  KL University",
    year: "1st Year",
    cgpa: "9.76",
    email: "jujjavaraputejes@gmail.com",
    phone: "+91 78936 23583",
    status: "Active"
  };


  return (

    <div className="profile-page">


      {/* PROFILE HERO */}

      <div className="profile-hero glass">

        <div className="avatar-ring">

          <div className="avatar">
            TJ
          </div>

        </div>


        <div className="hero-info">

          <h1>{scholar.name}</h1>

          <p className="hero-sub">
            {scholar.program}
          </p>

          <div className="hero-meta">

            <span className="badge id">
              ID: {scholar.id}
            </span>

            <span className="badge status">
              ● {scholar.status}
            </span>

          </div>

        </div>


        <button className="edit-btn">
          Edit Profile
        </button>


      </div>



      {/* INFO GRID */}

      <div className="info-grid">


        {/* ACADEMIC */}

        <div className="info-card glass">

          <h2>Academic Information</h2>

          <div className="info-row">
            <span>Institution</span>
            <span>{scholar.institution}</span>
          </div>

          <div className="info-row">
            <span>Program</span>
            <span>{scholar.program}</span>
          </div>

          <div className="info-row">
            <span>Year</span>
            <span>{scholar.year}</span>
          </div>

          <div className="info-row highlight">
            <span>CGPA</span>
            <span>{scholar.cgpa}</span>
          </div>

        </div>



        {/* CONTACT */}

        <div className="info-card glass">

          <h2>Contact Information</h2>

          <div className="info-row">
            <span>Email</span>
            <span>{scholar.email}</span>
          </div>

          <div className="info-row">
            <span>Phone</span>
            <span>{scholar.phone}</span>
          </div>

          <div className="info-row">
            <span>Role</span>
            <span>{scholar.role}</span>
          </div>

        </div>



        {/* SYSTEM */}

        <div className="info-card glass">

          <h2>System Status</h2>

          <div className="info-row">
            <span>Account Status</span>
            <span className="status-active">
              Active
            </span>
          </div>

          <div className="info-row">
            <span>Last Login</span>
            <span>Today, 09:42 AM</span>
          </div>

          <div className="info-row">
            <span>Platform</span>
            <span>Studatrix v1.0</span>
          </div>

        </div>


      </div>



      {/* CSS */}

      <style>

        {`

        .profile-page {

          animation: fadeIn 0.6s ease;

        }


        .glass {

          background: rgba(255,255,255,0.7);

          backdrop-filter: blur(12px);

          border-radius: 18px;

          box-shadow: 0 10px 30px rgba(0,0,0,0.08);

        }


        .profile-hero {

          display: flex;

          align-items: center;

          gap: 25px;

          padding: 30px;

          margin-bottom: 25px;

          position: relative;

          overflow: hidden;

        }


        .avatar-ring {

          padding: 3px;

          border-radius: 50%;

          background: linear-gradient(
            135deg,
            #2563eb,
            #06b6d4,
            #2563eb
          );

          animation: rotate 6s linear infinite;

        }


        .avatar {

          width: 90px;

          height: 90px;

          background: white;

          border-radius: 50%;

          display: flex;

          align-items: center;

          justify-content: center;

          font-size: 28px;

          font-weight: bold;

          color: #2563eb;

        }


        .hero-info h1 {

          font-size: 28px;

          margin-bottom: 5px;

        }


        .hero-sub {

          color: #64748b;

          margin-bottom: 8px;

        }


        .hero-meta {

          display: flex;

          gap: 10px;

        }


        .badge {

          padding: 4px 10px;

          border-radius: 10px;

          font-size: 12px;

        }


        .id {

          background: #e0ecff;

          color: #2563eb;

        }


        .status {

          background: #dcfce7;

          color: #22c55e;

        }


        .edit-btn {

          position: absolute;

          right: 25px;

          top: 25px;

          background: linear-gradient(
            90deg,
            #2563eb,
            #06b6d4
          );

          border: none;

          color: white;

          padding: 10px 18px;

          border-radius: 10px;

          cursor: pointer;

          font-weight: 500;

          transition: 0.3s;

        }


        .edit-btn:hover {

          transform: scale(1.05);

          box-shadow: 0 10px 20px rgba(37,99,235,0.3);

        }


        .info-grid {

          display: grid;

          grid-template-columns: repeat(auto-fit,minmax(300px,1fr));

          gap: 20px;

        }


        .info-card {

          padding: 25px;

          transition: 0.3s;

        }


        .info-card:hover {

          transform: translateY(-6px);

        }


        .info-card h2 {

          margin-bottom: 15px;

          background: linear-gradient(
            90deg,
            #2563eb,
            #06b6d4
          );

          -webkit-background-clip: text;

          -webkit-text-fill-color: transparent;

        }


        .info-row {

          display: flex;

          justify-content: space-between;

          padding: 10px 0;

          border-bottom: 1px solid #e5e7eb;

        }


        .highlight {

          font-weight: bold;

          color: #2563eb;

        }


        .status-active {

          color: #22c55e;

          font-weight: bold;

        }


        @keyframes fadeIn {

          from {
            opacity: 0;
            transform: translateY(15px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }

        }


        @keyframes rotate {

          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }

        }


        `}

      </style>


    </div>

  );

}

export default Profile;