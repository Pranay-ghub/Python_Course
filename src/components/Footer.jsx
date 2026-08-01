import React from 'react';
import { Code2, Heart, Mail, Phone, MapPin, Globe, Share2, ExternalLink, MessageSquare } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
        
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <div className="python-icon-wrapper">
              <Code2 size={24} color="#ffe873" />
            </div>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white' }}>
              Python<span style={{ color: '#ffe873' }}>Classes</span>
            </span>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#9ca3af', lineHeight: 1.6 }}>
            Empowering students to master Python, Data Structures & Algorithms, and full-stack development through real-world enterprise projects and live doubt resolution.
          </p>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '1.25rem' }}>Course Tiers</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Complete Python Zero to Hero (100 Days)</a></li>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Python Mid-Level Developer (60 Days)</a></li>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Essential Python Foundation (30 Days)</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '1.25rem' }}>Student Resources</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Live Doubt Session Calendar</a></li>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Assignment Submission Portal</a></li>
            <li><a href="#" style={{ color: '#9ca3af', textDecoration: 'none' }}>Student Certificate Verification</a></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '1.25rem' }}>Contact & Support</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Mail size={16} color="#38bdf8" /> support@pythonacademy.com
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Phone size={16} color="#ffe873" /> +91 98765 43210
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={16} color="#10b981" /> Tech Hub, Bengaluru, India
            </li>
          </ul>
        </div>

      </div>

      <div className="container" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem' }}>
        <div>
          © 2026 Python Developer Classes. Inspired by GUVI & Amit Classes. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '1.25rem' }}>
          <Globe size={18} color="#9ca3af" />
          <Share2 size={18} color="#9ca3af" />
          <MessageSquare size={18} color="#9ca3af" />
          <ExternalLink size={18} color="#9ca3af" />
        </div>
      </div>
    </footer>
  );
};
