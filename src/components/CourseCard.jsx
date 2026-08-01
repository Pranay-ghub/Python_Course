import React from 'react';
import { 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  FolderGit2, 
  HelpCircle, 
  FileText, 
  Clock, 
  Zap,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const CourseCard = ({ course, onViewDetails, onEnrollClick }) => {
  const { currentUser } = useAuth();
  const isEnrolled = currentUser?.purchasedCourses?.includes(course.id);

  return (
    <div className={`course-card ${course.isPopular ? 'popular-card' : ''}`}>
      {course.isPopular && (
        <div className="popular-badge badge badge-gold">
          <Sparkles size={12} /> {course.badge}
        </div>
      )}

      <div>
        <span className="badge badge-py">{course.category}</span>
        <h3 style={{ fontSize: '1.45rem', marginTop: '0.75rem', marginBottom: '0.5rem', color: 'white' }}>
          {course.title}
        </h3>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9ca3af', fontSize: '0.88rem' }}>
          <Clock size={15} color="#38bdf8" />
          <span>Duration: <strong>{course.duration}</strong></span>
        </div>
      </div>

      {/* Pricing Container */}
      <div className="course-price-container">
        <div>
          <span className="price-current">₹{course.monthlyPrice.toLocaleString('en-IN')}</span>
          <span className="price-unit"> / per month</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span className="price-original">₹{course.originalMonthlyPrice.toLocaleString('en-IN')}</span>
          <span className="savings-tag">Save ₹{course.totalSavings.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <p style={{ color: '#9ca3af', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
        {course.shortDescription}
      </p>

      {/* Feature Checklist */}
      <ul className="feature-list">
        
        {/* Projects */}
        <li className="feature-item">
          <CheckCircle2 size={18} className="feature-icon-check" />
          <span>
            <strong>{course.projectsType}</strong> ({course.projectsCount} hands-on projects)
          </span>
        </li>

        {/* DSA Included? */}
        <li className="feature-item">
          {course.hasDsa ? (
            <>
              <CheckCircle2 size={18} className="feature-icon-check" />
              <span>
                <strong>Data Structures & Algorithms (DSA)</strong> Included
              </span>
            </>
          ) : (
            <>
              <XCircle size={18} className="feature-icon-cross" />
              <span style={{ color: '#6b7280' }}>DSA Not Included</span>
            </>
          )}
        </li>

        {/* Doubt Classes */}
        <li className="feature-item">
          {course.doubtDaysCount > 0 ? (
            <>
              <CheckCircle2 size={18} className="feature-icon-check" />
              <span>
                <strong style={{ color: '#ffe873' }}>{course.doubtSessions}</strong>
              </span>
            </>
          ) : (
            <>
              <XCircle size={18} className="feature-icon-cross" />
              <span style={{ color: '#6b7280' }}>No Doubt Session Classes</span>
            </>
          )}
        </li>

        {/* Assignments */}
        <li className="feature-item">
          <CheckCircle2 size={18} className="feature-icon-check" />
          <span>{course.assignmentsPerTopic}</span>
        </li>

      </ul>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
        <button 
          className="btn btn-secondary" 
          style={{ flex: 1 }}
          onClick={() => onViewDetails(course)}
        >
          Curriculum Details
        </button>

        {isEnrolled ? (
          <button 
            className="btn btn-secondary" 
            style={{ flex: 1, borderColor: '#10b981', color: '#10b981' }}
            onClick={() => onEnrollClick(course)}
          >
            Enrolled ✓
          </button>
        ) : (
          <button 
            className={`btn ${course.isPopular ? 'btn-gold' : 'btn-primary'}`}
            style={{ flex: 1 }}
            onClick={() => onEnrollClick(course)}
          >
            Enroll Now <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
