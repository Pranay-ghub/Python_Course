import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data/coursesData';

export const Testimonials = () => {
  return (
    <div style={{ margin: '6rem 0' }}>
      
      {/* Testimonials */}
      <div className="section-title">
        <span className="badge badge-emerald">Student Reviews</span>
        <h2>What Our <span className="text-gradient-emerald">Students Say</span></h2>
        <p>Real stories from students who transformed their coding skills with our Python classes.</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '2rem', 
        marginBottom: '6rem' 
      }}>
        {TESTIMONIALS.map(item => (
          <div key={item.id} style={{ 
            background: 'var(--bg-card)', 
            border: '1px solid var(--border-color)', 
            borderRadius: 'var(--radius-md)', 
            padding: '1.75rem',
            position: 'relative'
          }}>
            <Quote size={28} color="rgba(56, 189, 248, 0.2)" style={{ position: 'absolute', top: '1.25rem', right: '1.25rem' }} />
            
            <div style={{ display: 'flex', gap: '4px', marginBottom: '1rem' }}>
              {[...Array(item.rating)].map((_, i) => (
                <Star key={i} size={16} fill="#ffe873" color="#ffe873" />
              ))}
            </div>

            <p style={{ color: '#d1d5db', fontSize: '0.92rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>
              "{item.review}"
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <img 
                src={item.avatar} 
                alt={item.name} 
                style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover' }} 
              />
              <div>
                <h4 style={{ color: 'white', fontSize: '0.95rem' }}>{item.name}</h4>
                <p style={{ color: '#38bdf8', fontSize: '0.78rem' }}>{item.role}</p>
                <span className="badge badge-py" style={{ fontSize: '0.65rem', marginTop: '2px' }}>
                  {item.plan}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Frequently Asked Questions */}
      <div className="section-title">
        <span className="badge badge-py">FAQ</span>
        <h2>Frequently Asked <span className="text-gradient-py">Questions</span></h2>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {FAQS.map((faq, idx) => (
          <div key={idx} style={{ 
            background: 'var(--bg-card)', 
            border: '1px solid var(--border-color)', 
            borderRadius: '12px', 
            padding: '1.25rem 1.5rem' 
          }}>
            <h4 style={{ color: 'white', fontSize: '1.05rem', marginBottom: '0.5rem' }}>Q: {faq.q}</h4>
            <p style={{ color: '#9ca3af', fontSize: '0.92rem' }}>{faq.a}</p>
          </div>
        ))}
      </div>

    </div>
  );
};
