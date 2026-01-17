import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'; // Reusing main styles for now, can be extracted later

const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            <div className="landing-content">
                <h1 className="landing-title">Welcome to Attendance System</h1>
                <p className="landing-subtitle">Please select your role to continue</p>

                <div className="role-selection-container">
                    <div
                        className="role-card student-card"
                        onClick={() => navigate('/student/home')}
                    >
                        <div className="role-icon">🎓</div>
                        <h2>Student</h2>
                        <p>Access registration and view info</p>
                        <button className="role-btn">Sign in as Student</button>
                    </div>

                    <div
                        className="role-card admin-card"
                        onClick={() => navigate('/admin/login')}
                    >
                        <div className="role-icon">🛡️</div>
                        <h2>Admin</h2>
                        <p>Manage attendance and dashboard</p>
                        <button className="role-btn admin-btn">Admin Access</button>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .landing-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 20px;
        }
        .landing-content {
          text-align: center;
          max-width: 900px;
          width: 100%;
        }
        .landing-title {
          font-size: 3rem;
          color: #2c3e50;
          margin-bottom: 10px;
        }
        .landing-subtitle {
          font-size: 1.2rem;
          color: #7f8c8d;
          margin-bottom: 50px;
        }
        .role-selection-container {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
        }
        .role-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          width: 300px;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .role-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }
        .role-icon {
          font-size: 4rem;
          margin-bottom: 20px;
        }
        .role-card h2 {
          font-size: 2rem;
          margin-bottom: 10px;
          color: #34495e;
        }
        .role-card p {
          color: #7f8c8d;
          margin-bottom: 30px;
        }
        .role-btn {
          padding: 12px 30px;
          border-radius: 50px;
          border: none;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          background: #3498db;
          color: white;
          width: 100%;
        }
        .admin-btn {
          background: #e74c3c;
        }
        .role-btn:hover {
          opacity: 0.9;
        }
      `}</style>
        </div>
    );
};

export default LandingPage;
