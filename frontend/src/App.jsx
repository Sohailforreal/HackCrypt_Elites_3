import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import RegistrationForm from './components/RegistrationForm';
import MultiFactorAuth from './components/MultiFactorAuth';
import AttendanceDashboard from './components/AttendanceDashboard';
import AdminSessionPanel from './components/AdminSessionPanel';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AdminLogin from './pages/AdminLogin';
import StudentHome from './pages/StudentHome';
import './App.css';

// Protected Route Component for Admin
const ProtectedAdminRoute = () => {
  const isAdminAuthenticated = localStorage.getItem('isAdminAuthenticated') === 'true';
  return isAdminAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

// Layout for Student Section
const StudentLayout = () => (
  <div className="App">
    <Navbar mode="student" />
    <main className="main-content">
      <Outlet />
    </main>
    <Footer />
  </div>
);

// Layout for Admin Section
const AdminLayout = () => (
  <div className="App">
    <Navbar mode="admin" />
    <main className="main-content">
      <Outlet />
    </main>
    <Footer />
  </div>
);

const Footer = () => (
  <footer className="footer">
    <p>&copy; 2026 Advanced Attendance System. All rights reserved.</p>
  </footer>
);

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* Admin Login Page (Standalone) */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Student Routes */}
        <Route path="/student" element={<StudentLayout />}>
          <Route path="home" element={<StudentHome />} />
          <Route path="register" element={<RegistrationForm />} />
          <Route index element={<Navigate to="home" replace />} />
        </Route>

        {/* Admin Routes (Protected) */}
        <Route path="/admin" element={<ProtectedAdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<AttendanceDashboard />} />
            <Route path="mark-attendance" element={<MultiFactorAuth />} />
            <Route path="panel" element={<AdminSessionPanel />} />
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
