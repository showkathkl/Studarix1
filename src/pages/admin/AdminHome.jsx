import React from "react";

function AdminHome() {

  const stats = [
    { label: "Total Scholars", value: "12,458", icon: "🎓" },
    { label: "Active Teachers", value: "842", icon: "👩‍🏫" },
    { label: "Courses Running", value: "120", icon: "📚" },
    { label: "System Alerts", value: "3", icon: "⚠️" }
  ];

  return (
    <div className="admin-home">

      {/* HEADER SECTION */}
      <div className="overview-header">
        <div>
          <h1>System Overview</h1>
          <p>Real-time platform insights and academic statistics</p>
        </div>
      </div>

      {/* STATS SECTION */}
      <div className="stats-grid">
        {stats.map((item, index) => (
          <div key={index} className="stat-card">

            <div className="stat-left">
              <div className="stat-icon">
                {item.icon}
              </div>
            </div>

            <div className="stat-info">
              <span className="stat-label">
                {item.label}
              </span>
              <span className="stat-value">
                {item.value}
              </span>
            </div>

          </div>
        ))}
      </div>

      <style>{`

      .admin-home {
        animation: fadeIn 0.35s ease;
      }

      /* ================= HEADER ================= */

      .overview-header {
        margin-bottom: 40px;
        padding: 25px 30px;
        border-radius: 22px;
        background: linear-gradient(135deg, rgba(37,99,235,0.08), rgba(6,182,212,0.08));
        backdrop-filter: blur(10px);
        border: 1px solid rgba(37,99,235,0.15);
      }

      .overview-header h1 {
        font-size: 30px;
        font-weight: 600;
        color: #1e3a8a;
        margin-bottom: 8px;
      }

      .overview-header p {
        color: #64748b;
        font-size: 14px;
        letter-spacing: 0.3px;
      }

      /* ================= GRID ================= */

      .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 28px;
      }

      /* ================= CARD ================= */

      .stat-card {
        position: relative;
        background: rgba(255,255,255,0.85);
        backdrop-filter: blur(14px);
        border-radius: 24px;
        padding: 28px;
        display: flex;
        align-items: center;
        gap: 22px;
        transition: all 0.35s ease;
        border: 1px solid rgba(0,0,0,0.05);
        box-shadow: 0 15px 35px rgba(0,0,0,0.06);
        overflow: hidden;
      }

      /* Top accent line */
      .stat-card::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background: linear-gradient(90deg,#2563eb,#06b6d4);
      }

      .stat-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 25px 50px rgba(0,0,0,0.12);
      }

      /* ================= ICON ================= */

      .stat-icon {
        width: 65px;
        height: 65px;
        border-radius: 20px;
        background: linear-gradient(135deg,#2563eb,#06b6d4);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        box-shadow: 0 12px 30px rgba(37,99,235,0.35);
        transition: 0.3s ease;
      }

      .stat-card:hover .stat-icon {
        transform: scale(1.08);
      }

      /* ================= TEXT ================= */

      .stat-info {
        display: flex;
        flex-direction: column;
      }

      .stat-label {
        font-size: 14px;
        color: #64748b;
        margin-bottom: 6px;
      }

      .stat-value {
        font-size: 30px;
        font-weight: 700;
        color: #1e3a8a;
        letter-spacing: 0.5px;
      }

      /* ================= ANIMATION ================= */

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(8px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      `}</style>

    </div>
  );
}

export default AdminHome;