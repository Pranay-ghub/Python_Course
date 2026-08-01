import React, { useState } from 'react';
import { X, CheckCircle2, Clock, Calendar, FileCode, HelpCircle, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

export const CourseDetailModal = ({ course, onClose, onEnroll }) => {
  const [expandedPhase, setExpandedPhase] = useState(0);

  if (!course) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '780px' }}>
        
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <span className="badge badge-py">{course.category}</span>
            <h3 style={{ fontSize: '1.5rem', color: 'white', marginTop: '0.35rem' }}>{course.title}</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          
          {/* Quick Summary Cards */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', 
            gap: '1rem', 
            marginBottom: '2rem',
            background: 'rgba(255, 255, 255, 0.03)',
            padding: '1.25rem',
            borderRadius: '12px',
            border: '1px solid var(--border-color)'
          }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Course Fee</span>
              <p style={{ fontSize: '1.3rem', fontWeight: 800, color: '#38bdf8' }}>
                ₹{course.monthlyPrice}/mo
              </p>
              <span style={{ fontSize: '0.75rem', textDecoration: 'line-through', color: '#6b7280' }}>
                ₹{course.originalMonthlyPrice}/mo
              </span>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Doubt Classes</span>
              <p style={{ fontSize: '1rem', fontWeight: 700, color: '#ffe873' }}>
                {course.doubtSessions}
              </p>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Hands-on Projects</span>
              <p style={{ fontSize: '1rem', fontWeight: 700, color: '#34d399' }}>
                {course.projectsType}
              </p>
            </div>
          </div>

          {/* Detailed Curriculum Section */}
          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileCode size={18} color="#38bdf8" /> Complete Syllabus Breakdown
          </h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {course.curriculum.map((item, idx) => (
              <div 
                key={idx}
                style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '10px',
                  overflow: 'hidden'
                }}
              >
                <div 
                  onClick={() => setExpandedPhase(expandedPhase === idx ? -1 : idx)}
                  style={{ 
                    padding: '0.9rem 1.25rem', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    fontWeight: 600,
                    color: expandedPhase === idx ? '#38bdf8' : 'white'
                  }}
                >
                  <span>{item.phase}</span>
                  {expandedPhase === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>

                {expandedPhase === idx && (
                  <div style={{ padding: '0.75rem 1.25rem 1rem', borderTop: '1px solid var(--border-color)', background: '#0e1424' }}>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {item.topics.map((topic, tIdx) => (
                        <li key={tIdx} style={{ fontSize: '0.88rem', color: '#d1d5db', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CheckCircle2 size={14} color="#10b981" /> {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Hands-On Projects Section */}
          <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileCode size={18} color="#ffe873" /> Included {course.projectsType}
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            {course.projects.map((proj, pIdx) => (
              <div 
                key={pIdx} 
                style={{ 
                  background: '#121929', 
                  padding: '1rem', 
                  borderRadius: '10px', 
                  border: '1px solid var(--border-color)' 
                }}
              >
                <h5 style={{ color: 'white', fontSize: '0.95rem', marginBottom: '0.35rem' }}>
                  {pIdx + 1}. {proj.title}
                </h5>
                <span className="badge badge-py" style={{ fontSize: '0.7rem', marginBottom: '0.5rem' }}>
                  {proj.tech}
                </span>
                <p style={{ fontSize: '0.82rem', color: '#9ca3af', marginTop: '0.4rem' }}>
                  {proj.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Doubt Session Schedule if available */}
          {course.doubtSchedule && course.doubtSchedule.length > 0 && (
            <div style={{ 
              background: 'rgba(255, 232, 115, 0.08)', 
              border: '1px solid rgba(255, 232, 115, 0.3)',
              borderRadius: '12px',
              padding: '1.25rem',
              marginBottom: '2rem'
            }}>
              <h4 style={{ fontSize: '1rem', color: '#ffe873', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HelpCircle size={18} /> Live Doubt Solving Sessions ({course.doubtSessions})
              </h4>
              {course.doubtSchedule.map((ds, dsIdx) => (
                <div key={dsIdx} style={{ fontSize: '0.88rem', color: '#e5e7eb', marginBottom: '0.4rem' }}>
                  <strong>{ds.day} ({ds.time}):</strong> {ds.topic}
                </div>
              ))}
            </div>
          )}

          {/* Modal Footer CTA */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem' }}>
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button className="btn btn-gold btn-lg" onClick={() => { onClose(); onEnroll(course); }}>
              Enroll in {course.title} <ArrowRight size={18} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
