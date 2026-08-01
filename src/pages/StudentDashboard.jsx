import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { COURSES_DATA } from '../data/coursesData';
import { 
  BookOpen, 
  HelpCircle, 
  FileText, 
  Award, 
  CheckCircle2, 
  Clock, 
  Video, 
  ArrowUpRight,
  Sparkles,
  Download
} from 'lucide-react';

export const StudentDashboard = ({ onExploreCourses }) => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'doubts' | 'assignments'
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [assignmentCode, setAssignmentCode] = useState('# Write your Python solution here\ndef main():\n    print("Hello Python Developer!")');
  const [submittedStatus, setSubmittedStatus] = useState({});

  // Filter courses purchased by user
  const userCourses = COURSES_DATA.filter(c => 
    currentUser?.purchasedCourses?.includes(c.id)
  );

  const handleAssignmentSubmit = (e) => {
    e.preventDefault();
    if (selectedAssignment) {
      setSubmittedStatus(prev => ({
        ...prev,
        [selectedAssignment.id]: 'Submitted for Grading ✓'
      }));
      setSelectedAssignment(null);
    }
  };

  return (
    <div className="container" style={{ padding: '3rem 1.25rem' }}>
      
      {/* Student Welcome Header */}
      <div className="dashboard-header" style={{ background: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
        <div>
          <div className="badge badge-py" style={{ marginBottom: '0.5rem' }}>
            <Sparkles size={12} /> Student Dashboard Portal
          </div>
          <h2 style={{ fontSize: '2rem', color: 'white' }}>
            Welcome Back, <span className="text-gradient-py">{currentUser?.name || 'Student'}</span> 👋
          </h2>
          <p style={{ color: '#9ca3af', fontSize: '0.92rem', marginTop: '0.25rem' }}>
            Track your Python 100-day progress, attend live doubt sessions, and submit topic assignments.
          </p>
        </div>

        <button className="btn btn-gold btn-sm" onClick={onExploreCourses}>
          + Browse All 3 Plans
        </button>
      </div>

      {/* Tabs Navbar */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-color)', margin: '2rem 0', paddingBottom: '0.5rem' }}>
        <button 
          className={`btn ${activeTab === 'courses' ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setActiveTab('courses')}
        >
          <BookOpen size={16} /> My Enrolled Courses ({userCourses.length})
        </button>

        <button 
          className={`btn ${activeTab === 'doubts' ? 'btn-gold' : 'btn-secondary'}`}
          onClick={() => setActiveTab('doubts')}
        >
          <HelpCircle size={16} /> Live Doubt Sessions
        </button>

        <button 
          className={`btn ${activeTab === 'assignments' ? 'btn-secondary' : 'btn-secondary'}`}
          style={{ borderColor: activeTab === 'assignments' ? '#38bdf8' : '' }}
          onClick={() => setActiveTab('assignments')}
        >
          <FileText size={16} /> Assignments & Worksheets
        </button>
      </div>

      {/* TAB 1: Enrolled Courses */}
      {activeTab === 'courses' && (
        userCourses.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
            {userCourses.map(course => (
              <div key={course.id} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.75rem' }}>
                <span className="badge badge-py">{course.category}</span>
                <h3 style={{ color: 'white', fontSize: '1.3rem', marginTop: '0.5rem', marginBottom: '0.5rem' }}>{course.title}</h3>
                
                {/* Progress Bar */}
                <div style={{ margin: '1.25rem 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.4rem' }}>
                    <span style={{ color: '#9ca3af' }}>Curriculum Completion Progress</span>
                    <strong style={{ color: '#38bdf8' }}>35% Completed</strong>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: '35%', height: '100%', background: 'linear-gradient(90deg, #306998, #38bdf8)', borderRadius: '4px' }}></div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1rem', borderRadius: '8px', marginBottom: '1.25rem', fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffe873', marginBottom: '0.35rem' }}>
                    <Clock size={14} /> <strong>Doubt Classes:</strong> {course.doubtSessions}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#34d399' }}>
                    <CheckCircle2 size={14} /> <strong>Projects:</strong> {course.projectsType}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-primary" style={{ flex: 1 }}>
                    Continue Learning ▶
                  </button>
                  <button className="btn btn-secondary btn-sm" title="Download Verified Certificate">
                    <Award size={16} color="#ffe873" /> Certificate
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 1rem', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-color)' }}>
            <BookOpen size={48} color="#6b7280" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>No Courses Enrolled Yet</h3>
            <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>Enroll in one of our 3 specialized Python course tiers to start learning.</p>
            <button className="btn btn-gold btn-lg" onClick={onExploreCourses}>
              View All 3 Course Plans
            </button>
          </div>
        )
      )}

      {/* TAB 2: Live Doubt Sessions */}
      {activeTab === 'doubts' && (
        <div>
          <div style={{ background: 'rgba(255, 232, 115, 0.08)', border: '1px solid rgba(255, 232, 115, 0.3)', padding: '1.5rem', borderRadius: '12px', marginBottom: '2rem' }}>
            <h3 style={{ color: '#ffe873', fontSize: '1.25rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HelpCircle size={20} /> Live 15-Day & 10-Day Doubt Clearing Classes
            </h3>
            <p style={{ color: '#e5e7eb', fontSize: '0.92rem' }}>
              Connect directly with senior Python mentors in live video calls to solve code bugs, review assignment logic, and clarify concepts.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem' }}>
              <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>🔴 LIVE TODAY 7:00 PM IST</span>
              <h4 style={{ color: 'white', fontSize: '1.1rem', marginTop: '0.25rem' }}>Live DSA Code Review & Doubt Solving</h4>
              <p style={{ color: '#9ca3af', fontSize: '0.85rem', margin: '0.5rem 0 1.25rem' }}>
                Exclusive 15-Day Doubt Class for Zero to Hero Bootcamp students. Bring your linked list & recursion doubts!
              </p>
              <button className="btn btn-gold btn-sm" style={{ width: '100%' }}>
                <Video size={16} /> Join Live Video Room
              </button>
            </div>

            <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.5rem' }}>
              <span className="badge badge-py" style={{ marginBottom: '0.5rem' }}>📅 SATURDAY 5:00 PM IST</span>
              <h4 style={{ color: 'white', fontSize: '1.1rem', marginTop: '0.25rem' }}>Project Architecture & Debugging Session</h4>
              <p style={{ color: '#9ca3af', fontSize: '0.85rem', margin: '0.5rem 0 1.25rem' }}>
                Open for Exclusive & Mid-Level plan students. Debugging web scrapers and SQLite queries.
              </p>
              <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                <Clock size={16} /> Add to Calendar Reminders
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Assignments */}
      {activeTab === 'assignments' && (
        <div style={{ background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--border-color)', padding: '1.5rem' }}>
          <h3 style={{ color: 'white', fontSize: '1.25rem', marginBottom: '1.25rem' }}>Topic Assignments & Worksheets</h3>
          
          <div className="table-wrapper">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Assignment Title</th>
                  <th>Course Tiers</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {COURSES_DATA[0].assignments.map(a => (
                  <tr key={a.id}>
                    <td style={{ fontWeight: 600, color: 'white' }}>{a.title}</td>
                    <td><span className="badge badge-py">Zero to Hero</span></td>
                    <td>{a.dueDate}</td>
                    <td>
                      <span className={`badge ${submittedStatus[a.id] ? 'badge-emerald' : 'badge-gold'}`}>
                        {submittedStatus[a.id] || a.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => setSelectedAssignment(a)}
                      >
                        Submit Solution
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Assignment Submit Modal */}
      {selectedAssignment && (
        <div className="modal-overlay" onClick={() => setSelectedAssignment(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h3 style={{ color: 'white', fontSize: '1.1rem' }}>Submit Code: {selectedAssignment.title}</h3>
              <button className="modal-close-btn" onClick={() => setSelectedAssignment(null)}>✕</button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleAssignmentSubmit}>
                <div className="form-group">
                  <label className="form-label">Paste Python Code Solution</label>
                  <textarea 
                    className="form-input font-mono" 
                    rows={8} 
                    value={assignmentCode} 
                    onChange={e => setAssignmentCode(e.target.value)}
                    style={{ backgroundColor: '#0d1322' }}
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  Submit Code Solution for Review
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
