import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  IndianRupee, 
  BookOpen, 
  HelpCircle, 
  Plus, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Receipt,
  FileSpreadsheet,
  Trash2
} from 'lucide-react';

export const AdminDashboard = () => {
  const { enrolledStudents, transactions } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlanFilter, setSelectedPlanFilter] = useState('all');

  // Calculate analytics
  const totalRevenue = enrolledStudents.reduce((acc, curr) => acc + (curr.amountPaid || 0), 0);
  const totalStudentsCount = enrolledStudents.length;

  const filteredStudents = enrolledStudents.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPlan = selectedPlanFilter === 'all' || s.courseId === selectedPlanFilter;
    return matchesSearch && matchesPlan;
  });

  return (
    <div className="container" style={{ padding: '3rem 1.25rem' }}>
      
      {/* Admin Header */}
      <div className="dashboard-header" style={{ background: 'linear-gradient(135deg, #1b1735 0%, #111827 100%)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
        <div>
          <div className="badge" style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#a78bfa', border: '1px solid rgba(139, 92, 246, 0.4)', marginBottom: '0.5rem' }}>
            <ShieldCheck size={14} /> Admin Director Control Center
          </div>
          <h2 style={{ fontSize: '2rem', color: 'white' }}>
            Python Classes <span style={{ color: '#a78bfa' }}>Admin Portal</span>
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '0.92rem', marginTop: '0.25rem' }}>
            Manage enrolled students, monitor revenue metrics across all 3 course plans, and review payment transactions.
          </p>
        </div>
      </div>

      {/* Analytics Cards */}
      <div className="stats-overview-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <IndianRupee size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.82rem', color: '#9ca3af' }}>Total Revenue</span>
            <h3 style={{ fontSize: '1.6rem', color: 'white', fontWeight: 800 }}>
              ₹{totalRevenue.toLocaleString('en-IN')}
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#10b981' }}>↑ 28% from last month</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
            <Users size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.82rem', color: '#9ca3af' }}>Active Students</span>
            <h3 style={{ fontSize: '1.6rem', color: 'white', fontWeight: 800 }}>
              {totalStudentsCount}
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#38bdf8' }}>Across 3 Course Plans</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 232, 115, 0.15)', color: '#ffe873' }}>
            <HelpCircle size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.82rem', color: '#9ca3af' }}>Active Doubt Sessions</span>
            <h3 style={{ fontSize: '1.6rem', color: 'white', fontWeight: 800 }}>
              15 Days & 10 Days
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#ffe873' }}>Live Calls Scheduled</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#a78bfa' }}>
            <Receipt size={26} />
          </div>
          <div>
            <span style={{ fontSize: '0.82rem', color: '#9ca3af' }}>Total Payments</span>
            <h3 style={{ fontSize: '1.6rem', color: 'white', fontWeight: 800 }}>
              {transactions.length}
            </h3>
            <span style={{ fontSize: '0.75rem', color: '#a78bfa' }}>Successful Checkout Logs</span>
          </div>
        </div>
      </div>

      {/* Enrolled Students Table Section */}
      <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '1.75rem', marginBottom: '3rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <h3 style={{ color: 'white', fontSize: '1.3rem' }}>Enrolled Students Directory</h3>
            <p style={{ color: '#9ca3af', fontSize: '0.85rem' }}>View student plan purchases, fees paid, and progress.</p>
          </div>

          {/* Filter & Search */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <div style={{ position: 'relative' }}>
              <Search size={16} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                className="form-input" 
                placeholder="Search student..." 
                value={searchTerm} 
                onChange={e => setSearchTerm(e.target.value)} 
                style={{ paddingLeft: '2.2rem', width: '220px' }} 
              />
            </div>

            <select 
              className="form-input" 
              value={selectedPlanFilter} 
              onChange={e => setSelectedPlanFilter(e.target.value)}
              style={{ backgroundColor: '#131a2a', color: 'white', width: '180px' }}
            >
              <option value="all">All Course Plans</option>
              <option value="python-hero-100">Exclusive 100 Days (₹3000)</option>
              <option value="python-mid-level">Mid-Level (₹2000)</option>
              <option value="python-foundation">Foundation (₹1000)</option>
            </select>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Student Name & Email</th>
                <th>Enrolled Plan</th>
                <th>Monthly Fee</th>
                <th>Enrollment Date</th>
                <th>Doubt Sessions</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length > 0 ? (
                filteredStudents.map(student => (
                  <tr key={student.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'white' }}>{student.name}</div>
                      <div style={{ fontSize: '0.78rem', color: '#9ca3af' }}>{student.email}</div>
                    </td>
                    <td>
                      <span className="badge badge-py">{student.planCategory}</span>
                      <div style={{ fontSize: '0.82rem', color: '#e5e7eb', marginTop: '3px' }}>{student.courseName}</div>
                    </td>
                    <td style={{ color: '#10b981', fontWeight: 700 }}>₹{student.amountPaid}</td>
                    <td>{student.enrolledDate}</td>
                    <td>
                      <span style={{ fontSize: '0.82rem', color: student.courseId === 'python-hero-100' ? '#ffe873' : '#38bdf8' }}>
                        {student.courseId === 'python-hero-100' ? '15 Days Doubt Classes' : student.courseId === 'python-mid-level' ? '10 Days Doubt Classes' : 'No Doubt Classes'}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-emerald">Active</span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>
                    No student record found matching filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Logs Audit Section */}
      <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '1.75rem' }}>
        <h3 style={{ color: 'white', fontSize: '1.3rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Receipt size={20} color="#a78bfa" /> Payment Gateway Transaction Logs
        </h3>

        <div className="table-wrapper">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Transaction ID</th>
                <th>Student</th>
                <th>Course Purchased</th>
                <th>Payment Method</th>
                <th>Amount</th>
                <th>Date & Time</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.txId}>
                  <td style={{ fontFamily: 'Fira Code', color: '#ffe873', fontWeight: 600 }}>{tx.txId}</td>
                  <td>
                    <div style={{ fontWeight: 600, color: 'white' }}>{tx.studentName}</div>
                    <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{tx.studentEmail}</div>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{tx.courseTitle}</td>
                  <td style={{ fontSize: '0.85rem', color: '#38bdf8' }}>{tx.method}</td>
                  <td style={{ color: '#10b981', fontWeight: 700 }}>₹{tx.amount}</td>
                  <td style={{ fontSize: '0.82rem', color: '#9ca3af' }}>{tx.date}</td>
                  <td>
                    <span className="badge badge-emerald">Successful</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
