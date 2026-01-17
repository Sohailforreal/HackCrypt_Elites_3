import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin123') {
            // In a real app, you would set an auth token here
            localStorage.setItem('isAdminAuthenticated', 'true');
            navigate('/admin/dashboard');
        } else {
            setError('Invalid username or password');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <div className="login-header">
                    <div className="icon">🛡️</div>
                    <h2>Admin Login</h2>
                    <p>Secure area for administrators only</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                        />
                    </div>

                    {error && <div className="error-message">{error}</div>}

                    <button type="submit" className="login-btn">Sign In</button>
                </form>

                <button className="back-btn" onClick={() => navigate('/')}>
                    ← Back to Selection
                </button>
            </div>

            <style jsx>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #2c3e50;
          padding: 20px;
        }
        .login-card {
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 15px 35px rgba(0,0,0,0.2);
          width: 100%;
          max-width: 400px;
        }
        .login-header {
          text-align: center;
          margin-bottom: 30px;
        }
        .icon {
          font-size: 3rem;
          margin-bottom: 10px;
        }
        .login-header h2 {
          color: #2c3e50;
          margin-bottom: 5px;
        }
        .login-header p {
          color: #7f8c8d;
          font-size: 0.9rem;
        }
        .form-group {
          margin-bottom: 20px;
        }
        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #34495e;
          font-weight: 500;
        }
        .form-group input {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 1rem;
          transition: border-color 0.2s;
        }
        .form-group input:focus {
          border-color: #3498db;
          outline: none;
        }
        .login-btn {
          width: 100%;
          padding: 12px;
          background: #e74c3c;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .login-btn:hover {
          background: #c0392b;
        }
        .error-message {
          color: #e74c3c;
          background: #fadbd8;
          padding: 10px;
          border-radius: 4px;
          margin-bottom: 20px;
          text-align: center;
          font-size: 0.9rem;
        }
        .back-btn {
          background: none;
          border: none;
          color: #7f8c8d;
          margin-top: 20px;
          cursor: pointer;
          width: 100%;
        }
        .back-btn:hover {
          color: #34495e;
        }
      `}</style>
        </div>
    );
};

export default AdminLogin;
