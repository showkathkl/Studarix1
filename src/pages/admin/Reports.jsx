import React from "react";

function Reports() {

  const reports = [
    {
      label: "Overall Attendance",
      value: "92%",
      progress: 92,
      color: "#2563eb"
    },
    {
      label: "Assignment Completion",
      value: "85%",
      progress: 85,
      color: "#06b6d4"
    },
    {
      label: "Fee Collection",
      value: "78%",
      progress: 78,
      color: "#7c3aed"
    },
    {
      label: "System Performance",
      value: "99%",
      progress: 99,
      color: "#22c55e"
    }
  ];

  return (
    <div className="reports-page">

      <h1 className="page-title">
        System Reports & Analytics
      </h1>

      <div className="reports-grid">

        {reports.map((item, index) => (

          <div key={index} className="report-card glass">

            <h3>{item.label}</h3>

            <div
              className="report-value"
              style={{ color: item.color }}
            >
              {item.value}
            </div>

            <div className="progress-container">
              <div
                className="progress-bar"
                style={{
                  width: `${item.progress}%`,
                  background: item.color
                }}
              ></div>
            </div>

          </div>

        ))}

      </div>

      <style>{`

      .reports-page {
        animation: fadeIn 0.4s ease;
      }

      .page-title {
        font-size: 26px;
        font-weight: 600;
        margin-bottom: 30px;
        color: #1e3a8a;
      }

      .reports-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit,minmax(260px,1fr));
        gap: 25px;
      }

      .report-card {
        padding: 25px;
        border-radius: 18px;
        backdrop-filter: blur(10px);
        background: rgba(255,255,255,0.75);
        box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        transition: 0.3s;
      }

      .report-card:hover {
        transform: translateY(-6px);
        box-shadow: 0 18px 40px rgba(0,0,0,0.08);
      }

      .report-card h3 {
        font-size: 15px;
        color: #64748b;
        margin-bottom: 15px;
        font-weight: 500;
      }

      .report-value {
        font-size: 28px;
        font-weight: 700;
        margin-bottom: 15px;
      }

      .progress-container {
        height: 10px;
        background: #e5e7eb;
        border-radius: 10px;
        overflow: hidden;
      }

      .progress-bar {
        height: 100%;
        border-radius: 10px;
        transition: width 0.6s ease;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(10px);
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

export default Reports;