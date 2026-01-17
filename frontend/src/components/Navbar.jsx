import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaUserShield, FaGraduationCap } from 'react-icons/fa';
import '../App.css';

const Navbar = ({ mode }) => {
    const location = useLocation();

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <h1 className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    {mode === 'admin' ?
                        <><FaUserShield /> Admin Portal</> :
                        <><FaGraduationCap /> Attendance System</>
                    }
                </h1>
                <ul className="nav-menu">
                    {mode === 'student' && (
                        <>
                            <li>
                                <Link to="/student/home" className={isActive('/student/home')}>
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/student/register" className={isActive('/student/register')}>
                                    Register Student
                                </Link>
                            </li>
                            <li>
                                <Link to="/" style={{ marginLeft: '20px', fontSize: '0.9em', opacity: 0.8 }}>
                                    Back to Hub
                                </Link>
                            </li>
                        </>
                    )}

                    {mode === 'admin' && (
                        <>
                            <li>
                                <Link to="/admin/dashboard" className={isActive('/admin/dashboard')}>
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/mark-attendance" className={isActive('/admin/mark-attendance')}>
                                    Mark Attendance
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/panel" className={isActive('/admin/panel')}>
                                    Admin Panel
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/"
                                    style={{
                                        color: '#e74c3c',
                                        marginLeft: '20px',
                                        background: 'white',
                                        padding: '5px 10px',
                                        borderRadius: '5px',
                                        textDecoration: 'none',
                                        fontWeight: 'bold'
                                    }}
                                    onClick={() => localStorage.removeItem('isAdminAuthenticated')}
                                >
                                    Logout
                                </Link>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </nav >
    );
};

export default Navbar;
