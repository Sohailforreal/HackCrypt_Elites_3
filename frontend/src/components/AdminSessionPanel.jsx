import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { sessionAPI } from '../services/api';
import { FaExclamationTriangle, FaCircle, FaUsersCog, FaStopCircle, FaPlayCircle } from 'react-icons/fa';
import { MdVerifiedUser } from 'react-icons/md';
import './AdminSessionPanel.css';

const AdminSessionPanel = () => {
    const [activeSession, setActiveSession] = useState(null);
    const [duration, setDuration] = useState(60); // default 60 mins
    const [selectedClass, setSelectedClass] = useState('SE');
    const [selectedDivision, setSelectedDivision] = useState('A');
    const [selectedSubject, setSelectedSubject] = useState('Maths');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const navigate = useNavigate();

    const fetchActiveSession = async () => {
        try {
            const response = await sessionAPI.getActive();
            if (response.data.success) {
                setActiveSession(response.data.session);
            } else {
                setActiveSession(null);
            }
        } catch (err) {
            // If 404/not success, assume no session
            setActiveSession(null);
        }
    };

    useEffect(() => {
        fetchActiveSession();
        // Poll every 30 seconds to update status
        const interval = setInterval(fetchActiveSession, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleStartSession = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            const response = await sessionAPI.start({
                name: `Session - ${new Date().toLocaleTimeString()}`,
                durationMinutes: parseInt(duration),
                class: selectedClass,
                division: selectedDivision,
                subject: selectedSubject
            });

            if (response.data.success) {
                setSuccess('Session started successfully!');
                setActiveSession(response.data.session);
                // Redirect to attendance marking page after brief delay
                setTimeout(() => {
                    navigate('/admin/mark-attendance');
                }, 1000);
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to start session');
        } finally {
            setLoading(false);
        }
    };

    const handleStopSession = async () => {
        if (!activeSession) return;

        if (!window.confirm('Are you sure you want to stop the current session?')) return;

        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await sessionAPI.stop(activeSession._id);
            setSuccess('Session stopped successfully.');
            setActiveSession(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to stop session');
        } finally {
            setLoading(false);
        }
    };

    const handleNavigateToAttendance = () => {
        navigate('/admin/mark-attendance');
    };

    return (
        <div className="admin-session-panel">
            <h2><FaExclamationTriangle style={{ color: '#f39c12' }} /> Admin Session Controls</h2>

            {error && <div className="alert error">{error}</div>}
            {success && <div className="alert success">{success}</div>}

            {activeSession ? (
                <div className="active-session-card">
                    <div className="status-indicator active">
                        <span className="blink"><FaCircle /></span> Active Session
                    </div>
                    <h3>{activeSession.name}</h3>
                    <div className="session-details">
                        <p><strong>Class:</strong> {activeSession.class || 'N/A'}</p>
                        <p><strong>Division:</strong> {activeSession.division || 'N/A'}</p>
                        <p><strong>Subject:</strong> {activeSession.subject || 'N/A'}</p>
                    </div>
                    <p><strong>Started:</strong> {new Date(activeSession.startTime).toLocaleTimeString()}</p>
                    <p><strong>Ends:</strong> {new Date(activeSession.endTime).toLocaleTimeString()}</p>

                    <div className="session-actions">
                        <button
                            onClick={handleNavigateToAttendance}
                            className="btn-go-attendance"
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                            <MdVerifiedUser /> Go to Attendance Verification
                        </button>

                        <button
                            onClick={async () => {
                                if (!window.confirm(`Populate remaining students for ${activeSession.class} - ${activeSession.division} to reach 30?`)) return;
                                try {
                                    const res = await fetch('http://localhost:5000/api/students/seed', {
                                        method: 'POST',
                                        headers: { 'Content-Type': 'application/json' },
                                        body: JSON.stringify({ class: activeSession.class, division: activeSession.division })
                                    });
                                    const data = await res.json();
                                    alert(data.success ? data.message : 'Error: ' + data.error);
                                } catch (e) { alert('Error: ' + e.message); }
                            }}
                            className="btn-seed-active"
                            style={{
                                padding: '10px',
                                background: '#9C27B0',
                                color: 'white',
                                border: 'none',
                                borderRadius: '5px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                            }}
                        >
                            <FaUsersCog /> Fill Remaining Data (Seed)
                        </button>

                        <button
                            onClick={handleStopSession}
                            className="btn-stop-session"
                            disabled={loading}
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                            <FaStopCircle /> {loading ? 'Stopping...' : 'Stop Session'}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="start-session-form">
                    <p className="status-indicator inactive"><FaCircle style={{ fontSize: '0.6em' }} /> No Active Session</p>


                    <form onSubmit={handleStartSession}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="class">Class:</label>
                                <select
                                    id="class"
                                    value={selectedClass}
                                    onChange={(e) => setSelectedClass(e.target.value)}
                                >
                                    <option value="SE">SE</option>
                                    <option value="TE">TE</option>
                                    <option value="BE">BE</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label htmlFor="division">Division:</label>
                                <select
                                    id="division"
                                    value={selectedDivision}
                                    onChange={(e) => setSelectedDivision(e.target.value)}
                                >
                                    <option value="A">A</option>
                                    <option value="B">B</option>
                                    <option value="C">C</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject:</label>
                            <select
                                id="subject"
                                value={selectedSubject}
                                onChange={(e) => setSelectedSubject(e.target.value)}
                            >
                                <option value="Maths">Maths</option>
                                <option value="Physics">Physics</option>
                                <option value="Chemistry">Chemistry</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="English">English</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="duration">Session Duration (minutes):</label>
                            <select
                                id="duration"
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                className="duration-select"
                            >
                                <option value="15">15 Minutes</option>
                                <option value="30">30 Minutes</option>
                                <option value="60">1 Hour</option>
                                <option value="120">2 Hours</option>
                                <option value="180">3 Hours</option>
                                <option value="480">8 Hours (Full Day)</option>
                            </select>
                        </div>
                        <button
                            type="submit"
                            className="btn-start-session"
                            disabled={loading}
                        >
                            {loading ? 'Starting...' : 'Start Attendance Session'}
                        </button>
                    </form>
                </div>
            )}

            <style jsx>{`
                .form-row {
                    display: flex;
                    gap: 15px;
                }
                .form-row .form-group {
                    flex: 1;
                }
                .session-details {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 10px;
                    background: rgba(255,255,255,0.1);
                    padding: 10px;
                    border-radius: 8px;
                    margin: 10px 0;
                    font-size: 0.9em;
                }
                .session-actions {
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    margin-top: 20px;
                }
                .btn-go-attendance {
                    padding: 10px;
                    background: #2ecc71;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    font-weight: bold;
                }
                .btn-go-attendance:hover {
                    background: #27ae60;
                }
            `}</style>
        </div>
    );
};

export default AdminSessionPanel;
