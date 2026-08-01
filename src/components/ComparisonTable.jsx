import React from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { COURSES_DATA } from '../data/coursesData';

export const ComparisonTable = ({ onSelectPlan }) => {
  return (
    <section id="compare" style={{ margin: '5rem 0' }}>
      <div className="section-title">
        <span className="badge badge-py">Feature Matrix</span>
        <h2>Compare All <span className="text-gradient-py">3 Course Plans</span></h2>
        <p>Choose the exact plan that matches your learning goals, project needs, and budget.</p>
      </div>

      <div className="comparison-table-container">
        <table className="custom-table" style={{ borderCollapse: 'separate' }}>
          <thead>
            <tr>
              <th style={{ width: '28%', fontSize: '1.05rem', color: 'white' }}>Feature / Benefit</th>
              {COURSES_DATA.map(c => (
                <th key={c.id} style={{ textAlign: 'center', background: c.isPopular ? 'rgba(56, 189, 248, 0.08)' : 'transparent' }}>
                  {c.isPopular && <span className="badge badge-gold" style={{ fontSize: '0.65rem', marginBottom: '4px' }}>🔥 BEST CHOICE</span>}
                  <div style={{ color: 'white', fontWeight: 800, fontSize: '1.05rem' }}>{c.title}</div>
                  <div style={{ color: '#38bdf8', fontSize: '1.3rem', fontWeight: 800, marginTop: '4px' }}>
                    ₹{c.monthlyPrice} <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>/ mo</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', textDecoration: 'line-through', color: '#6b7280' }}>
                    ₹{c.originalMonthlyPrice}/mo
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Duration & Pace</strong></td>
              <td style={{ textAlign: 'center', color: '#ffe873', fontWeight: 700 }}>100 Days (3 Months + 10 Days)</td>
              <td style={{ textAlign: 'center' }}>60 Days (2 Months)</td>
              <td style={{ textAlign: 'center' }}>30 Days (1 Month)</td>
            </tr>

            <tr>
              <td><strong>Projects & Portfolio</strong></td>
              <td style={{ textAlign: 'center', color: '#34d399', fontWeight: 700 }}>5 Major Enterprise Projects</td>
              <td style={{ textAlign: 'center' }}>5 Minor Hands-on Projects</td>
              <td style={{ textAlign: 'center' }}>2 Minor Starter Projects</td>
            </tr>

            <tr>
              <td><strong>Data Structures & Algorithms (DSA)</strong></td>
              <td style={{ textAlign: 'center' }}><CheckCircle2 size={18} color="#10b981" style={{ display: 'inline' }} /> Complete DSA Roadmap</td>
              <td style={{ textAlign: 'center' }}><CheckCircle2 size={18} color="#10b981" style={{ display: 'inline' }} /> Core DSA Fundamentals</td>
              <td style={{ textAlign: 'center' }}><XCircle size={18} color="#ef4444" style={{ display: 'inline' }} /> <span style={{ color: '#6b7280' }}>Not Included</span></td>
            </tr>

            <tr>
              <td><strong>Live Doubt Sessions</strong></td>
              <td style={{ textAlign: 'center', color: '#ffe873', fontWeight: 700 }}>15 Days Free Doubt Classes</td>
              <td style={{ textAlign: 'center' }}>10 Days Free Doubt Classes</td>
              <td style={{ textAlign: 'center' }}><XCircle size={18} color="#ef4444" style={{ display: 'inline' }} /> <span style={{ color: '#6b7280' }}>No Doubt Classes</span></td>
            </tr>

            <tr>
              <td><strong>Assignments & Worksheets</strong></td>
              <td style={{ textAlign: 'center' }}>2-3 Assignments per module</td>
              <td style={{ textAlign: 'center' }}>1-2 Assignments per module</td>
              <td style={{ textAlign: 'center' }}>Basic Practice Worksheets</td>
            </tr>

            <tr>
              <td><strong>Certificate</strong></td>
              <td style={{ textAlign: 'center', color: '#38bdf8' }}>Verified Full-Stack Developer Certificate</td>
              <td style={{ textAlign: 'center' }}>Python Mid-Level Certificate</td>
              <td style={{ textAlign: 'center' }}>Foundation Completion Certificate</td>
            </tr>

            <tr>
              <td><strong>Action</strong></td>
              {COURSES_DATA.map(c => (
                <td key={c.id} style={{ textAlign: 'center', padding: '1.25rem 0.5rem' }}>
                  <button 
                    className={`btn ${c.isPopular ? 'btn-gold' : 'btn-primary'} btn-sm`}
                    style={{ width: '85%' }}
                    onClick={() => onSelectPlan(c)}
                  >
                    Select Plan (₹{c.monthlyPrice})
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
};
