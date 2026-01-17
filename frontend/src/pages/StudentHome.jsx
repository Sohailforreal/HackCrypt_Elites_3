import React from 'react';
import '../App.css';
import { MdQrCodeScanner, MdFingerprint, MdFace } from 'react-icons/md';
import { FaCheckCircle } from 'react-icons/fa';

const StudentHome = () => {
    return (
        <div className="home-page">
            <div className="hero-section">
                <h2>Welcome to Advanced Attendance System</h2>
                <p>Secure attendance registration with Multi-Factor Authentication</p>

                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon"><MdQrCodeScanner /></div>
                        <h3>QR Code Scanning</h3>
                        <p>Quick and secure student identification using QR codes generated during registration.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon"><MdFingerprint /></div>
                        <h3>Fingerprint Scanner</h3>
                        <p>Biometric fingerprint verification for enhanced security and authenticity.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon"><MdFace /></div>
                        <h3>Face Recognition</h3>
                        <p>Photo-based identity verification to prevent proxy attendance and ensure accuracy.</p>
                    </div>
                </div>

                <div className="how-it-works">
                    <h3>How It Works</h3>

                    <div className="steps-container">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h4>Registration</h4>
                            <p>Students register with their basic information and receive a unique QR code.</p>
                        </div>

                        <div className="step">
                            <div className="step-number">2</div>
                            <h4>Enrollment</h4>
                            <p>Biometric data (fingerprint & face) is captured and stored securely.</p>
                        </div>

                        <div className="step">
                            <div className="step-number">3</div>
                            <h4>Authentication</h4>
                            <p>Student must provide all three factors: QR code, fingerprint, and face.</p>
                        </div>

                        <div className="step">
                            <div className="step-number">4</div>
                            <h4>Confirmation</h4>
                            <p>Attendance is marked only if all three authentication methods are verified.</p>
                        </div>
                    </div>
                </div>

                <div className="requirements">
                    <h3>Requirements for Attendance</h3>
                    <div className="requirements-list">
                        <div className="req-item required">
                            <span className="req-icon"><FaCheckCircle /></span>
                            <span>QR Code (Required)</span>
                        </div>
                        <div className="req-item required">
                            <span className="req-icon"><FaCheckCircle /></span>
                            <span>Fingerprint (Required)</span>
                        </div>
                        <div className="req-item required">
                            <span className="req-icon"><FaCheckCircle /></span>
                            <span>Photo Recognition (Required)</span>
                        </div>
                        <p className="req-note">Note: All three authentication methods must be successfully verified. If any factor is missing or fails, attendance will not be marked.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentHome;
