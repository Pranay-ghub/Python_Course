import React, { useState } from 'react';
import { X, User, ShieldAlert, KeyRound, Mail, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AuthModal = ({ isOpen, onClose, mode = 'login' }) => {
  const { login, setAuthMode } = useAuth();
  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    login(email, password, role, name);
    onClose();
  };

  const fillDemo = (targetRole) => {
    setRole(targetRole);
    if (targetRole === 'student') {
      setEmail('student@pythonacademy.com');
      setName('Pranay (Student)');
      setPassword('123456');
    } else {
      setEmail('admin@pythonacademy.com');
      setName('Admin Director');
      setPassword('admin123');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '440px' }}>
        
        <div className="modal-header">
          <h3 style={{ color: 'white', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {mode === 'login' ? <LogIn size={20} color="#38bdf8" /> : <UserPlus size={20} color="#ffe873" />}
            {mode === 'login' ? 'Sign In to Python Classes' : 'Create Student Account'}
          </h3>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          
          {/* Quick Demo Pre-fill Bar */}
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.25rem', textAlign: 'center' }}>
            <span style={{ fontSize: '0.78rem', color: '#9ca3af', display: 'block', marginBottom: '0.4rem' }}>Quick Demo Auto-Fill:</span>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <button 
                type="button"
                className="btn btn-secondary btn-sm" 
                onClick={() => fillDemo('student')}
                style={{ fontSize: '0.75rem' }}
              >
                👤 Demo Student
              </button>
              <button 
                type="button"
                className="btn btn-secondary btn-sm" 
                onClick={() => fillDemo('admin')}
                style={{ fontSize: '0.75rem', color: '#a78bfa' }}
              >
                ⚡ Demo Admin
              </button>
            </div>
          </div>

          {/* Select Account Type */}
          <div className="form-group">
            <label className="form-label">I am logging in as:</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <button 
                type="button"
                className={`btn ${role === 'student' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setRole('student')}
                style={{ fontSize: '0.85rem' }}
              >
                <User size={15} /> Student
              </button>
              <button 
                type="button"
                className={`btn ${role === 'admin' ? 'btn-gold' : 'btn-secondary'}`}
                onClick={() => setRole('admin')}
                style={{ fontSize: '0.85rem' }}
              >
                <ShieldAlert size={15} /> Admin
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            
            {mode === 'signup' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="Enter your full name" 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  required 
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                className="form-input" 
                placeholder="name@example.com" 
                value={email} 
                onChange={e => setEmail(e.target.value)} 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '1rem' }}>
              {mode === 'login' ? 'Sign In Now' : 'Create Account'}
            </button>
          </form>

          {/* Toggle between login & signup */}
          <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.85rem', color: '#9ca3af' }}>
            {mode === 'login' ? (
              <span>Don't have an account? <a href="#" style={{ color: '#38bdf8' }} onClick={(e) => { e.preventDefault(); setAuthMode('signup'); }}>Register here</a></span>
            ) : (
              <span>Already have an account? <a href="#" style={{ color: '#38bdf8' }} onClick={(e) => { e.preventDefault(); setAuthMode('login'); }}>Sign in</a></span>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
