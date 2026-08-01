import React from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  Code2, 
  UserCheck, 
  ShieldAlert, 
  LogOut, 
  LogIn, 
  BookOpen, 
  LayoutDashboard, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export const Header = ({ activeTab, setActiveTab }) => {
  const { 
    currentUser, 
    activeRole, 
    switchRole, 
    logout, 
    setIsAuthModalOpen, 
    setAuthMode 
  } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        {/* Left Corner Logo: Python Official Icon & Branding */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); setActiveTab('home'); }} 
          className="brand-logo"
        >
          <div className="python-icon-wrapper">
            <Code2 size={24} color="#ffe873" />
          </div>
          <div>
            <span style={{ color: '#ffffff' }}>Python</span>
            <span style={{ color: '#ffe873', marginLeft: '4px' }}>Classes</span>
            <div style={{ fontSize: '0.68rem', color: '#38bdf8', fontWeight: 500, letterSpacing: '0.05em' }}>
              ZERO TO HERO ACADEMY
            </div>
          </div>
        </a>

        {/* Center Navigation Links */}
        <ul className="nav-links">
          <li>
            <a 
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              Home
            </a>
          </li>
          <li>
            <a 
              className={`nav-link ${activeTab === 'courses' ? 'active' : ''}`}
              onClick={() => setActiveTab('courses')}
            >
              All Courses (3 Plans)
            </a>
          </li>
          <li>
            <a 
              className={`nav-link ${activeTab === 'compare' ? 'active' : ''}`}
              onClick={() => setActiveTab('compare')}
            >
              Compare Plans
            </a>
          </li>
          <li>
            <a 
              className={`nav-link ${activeTab === 'student-dash' ? 'active' : ''}`}
              onClick={() => setActiveTab('student-dash')}
            >
              Student Portal
            </a>
          </li>
          {activeRole === 'admin' && (
            <li>
              <a 
                className={`nav-link ${activeTab === 'admin-dash' ? 'active' : ''}`}
                onClick={() => setActiveTab('admin-dash')}
                style={{ color: '#a78bfa', fontWeight: 600 }}
              >
                ⚡ Admin Panel
              </a>
            </li>
          )}
        </ul>

        {/* Right Corner: Quick Role Switcher & Auth Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          
          {/* Live Role Switcher (Student / Admin) */}
          <div className="role-switcher" title="Toggle between Student and Admin mode">
            <button 
              className={`role-btn ${activeRole === 'student' ? 'active-student' : ''}`}
              onClick={() => {
                switchRole('student');
                if (activeTab === 'admin-dash') setActiveTab('student-dash');
              }}
            >
              <UserCheck size={13} style={{ display: 'inline', marginRight: '4px' }} />
              Student
            </button>
            <button 
              className={`role-btn ${activeRole === 'admin' ? 'active-admin' : ''}`}
              onClick={() => {
                switchRole('admin');
                setActiveTab('admin-dash');
              }}
            >
              <ShieldAlert size={13} style={{ display: 'inline', marginRight: '4px' }} />
              Admin
            </button>
          </div>

          {/* Login / User Menu */}
          {currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button 
                onClick={() => setActiveTab(activeRole === 'admin' ? 'admin-dash' : 'student-dash')}
                className="btn btn-secondary btn-sm"
              >
                <LayoutDashboard size={15} />
                <span>{currentUser.name}</span>
              </button>
              <button 
                onClick={logout} 
                className="btn btn-secondary btn-sm"
                title="Log Out"
                style={{ padding: '0.45rem 0.6rem' }}
              >
                <LogOut size={16} color="#ef4444" />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button 
                className="btn btn-secondary btn-sm"
                onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
              >
                <LogIn size={15} />
                Sign In
              </button>
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => { setAuthMode('signup'); setIsAuthModalOpen(true); }}
              >
                Register
              </button>
            </div>
          )}

        </div>
      </div>
    </nav>
  );
};
