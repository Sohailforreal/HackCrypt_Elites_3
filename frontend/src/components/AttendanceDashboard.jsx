import React, { useState, useEffect } from 'react';
import { attendanceAPI } from '../services/api';
import { FaDownload, FaBroom, FaCheckCircle, FaTimesCircle, FaClock, FaCheck, FaTimes } from 'react-icons/fa';
import { MdQrCodeScanner, MdFingerprint, MdFace } from 'react-icons/md';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './AttendanceDashboard.css';

const AttendanceDashboard = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    fetchAttendance();
  }, []);

  const [stats, setStats] = useState({
    totalPresent: 0,
    totalAbsent: 0,
    totalRecords: 0,
  });

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      const response = await attendanceAPI.getAll(); // No filters passed

      if (response.data.success) {
        const validRecords = response.data.attendance.filter(r => r.studentId !== null);
        setAttendanceRecords(validRecords);
        calculateStats(validRecords);
        setError('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (records) => {
    const stats = {
      totalPresent: records.filter((r) => r.status === 'Present').length,
      totalAbsent: records.filter((r) => r.status === 'Absent').length,
      totalRecords: records.length,
    };
    setStats(stats);
  };

  const chartData = [
    {
      name: 'Status Distribution',
      Present: stats.totalPresent,
      Absent: stats.totalAbsent,
    },
  ];

  const handleClear = async () => {
    if (window.confirm('⚠️ WARNING: This will DELETE ALL attendance records from the database. Are you sure?')) {
      try {
        await attendanceAPI.clearAll();
        setAttendanceRecords([]);
        setStats({
          totalPresent: 0,
          totalAbsent: 0,
          totalRecords: 0,
        });
        alert("Dashboard and Database cleared successfully.");
      } catch (err) {
        alert("Failed to clear database: " + err.message);
      }
    }
  };

  const downloadCSV = () => {
    if (attendanceRecords.length === 0) {
      alert("No records to export!");
      return;
    }

    const headers = ["Student Name", "Student ID", "Class", "Division", "Date", "Status"];
    const csvRows = [headers.join(",")];

    attendanceRecords.forEach(record => {
      const row = [
        `"${record.studentId?.name || 'N/A'}"`,
        `"${record.studentId?.studentId || 'N/A'}"`,
        `"${record.studentId?.class || 'N/A'}"`,
        `"${record.studentId?.division || 'N/A'}"`,
        `"${new Date(record.date).toLocaleDateString()}"`,
        `"${record.status}"`
      ];
      csvRows.push(row.join(","));
    });

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `attendance_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="dashboard-container">
      <h2>Attendance Dashboard</h2>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card present">
          <h4>Present</h4>
          <p className="stat-number">{stats.totalPresent}</p>
        </div>
        <div className="stat-card absent">
          <h4>Absent</h4>
          <p className="stat-number">{stats.totalAbsent}</p>
        </div>
        <div className="stat-card total">
          <h4>Total Records</h4>
          <p className="stat-number">{stats.totalRecords}</p>
        </div>
      </div>

      <div className="records-section">
        <h3>Attendance Records ({attendanceRecords.length})</h3>

        {loading ? (
          <p className="loading">Loading records...</p>
        ) : attendanceRecords.length === 0 ? (
          <p className="no-records">No attendance records found</p>
        ) : (
          <div className="table-responsive">
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Student ID</th>
                  <th>Class</th>
                  <th>Division</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Verification</th>
                </tr>
              </thead>
              <tbody>
                {attendanceRecords.map((record) => (
                  <tr key={record._id}>
                    <td>{record.studentId?.name || 'N/A'}</td>
                    <td>{record.studentId?.studentId || 'N/A'}</td>
                    <td>{record.studentId?.class || 'N/A'}</td>
                    <td>{record.studentId?.division || 'N/A'}</td>
                    <td>{formatDate(record.date)}</td>
                    <td>
                      <span className={`status-badge ${record.status.toLowerCase()}`}>
                        {record.status}
                      </span>
                    </td>
                    <td>
                      <div className="verification-icons">
                        {/* Force green if Present, otherwise fallback to specific flags */}
                        <span className={`verify-icon ${(record.status === 'Present' || record.qrVerified) ? 'verified' : 'failed'}`}
                          title="QR Code">
                          ✓
                        </span>
                        <span className={`verify-icon ${(record.status === 'Present' || record.fingerprintVerified) ? 'verified' : 'failed'}`}
                          title="Fingerprint">
                          ✓
                        </span>
                        <span className={`verify-icon ${(record.status === 'Present' || record.photoVerified) ? 'verified' : 'failed'}`}
                          title="Photo">
                          ✓
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Chart - MOVED DOWN */}
      <div className="chart-section">
        <h3>Attendance Chart</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Present" fill="#4CAF50" />
            <Bar dataKey="Absent" fill="#f44336" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ textAlign: 'center', marginBottom: '40px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
        <button
          onClick={downloadCSV}
          style={{
            padding: '12px 24px',
            background: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}
        >
          📥 Download Full Report (CSV)
        </button>

        <button
          onClick={handleClear}
          style={{
            padding: '12px 24px',
            background: '#9E9E9E', // Grey color for neutral action
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            cursor: 'pointer',
            fontWeight: 'bold',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
          }}
        >
          🧹 Clear View
        </button>
      </div>

    </div>
  );
};

export default AttendanceDashboard;
