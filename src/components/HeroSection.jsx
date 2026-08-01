import React from 'react';
import { ArrowRight, CheckCircle2, Code2, Sparkles, Terminal, ShieldCheck, Zap } from 'lucide-react';

export const HeroSection = ({ onExploreClick }) => {
  return (
    <section className="hero-wrapper">
      <div className="hero-glow"></div>
      
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="badge badge-py" style={{ marginBottom: '1.25rem' }}>
            <Sparkles size={14} /> Python Developer Bootcamp 2026
          </div>
          
          <h1>
            Become a <span className="text-gradient-py">Python Developer</span> from Zero to Hero
          </h1>
          
          <p className="hero-sub">
            Industry-aligned Python training for students with 3 curated course tiers. Includes <strong>5 Major Projects</strong>, <strong>Full DSA</strong>, and <strong>15-Day Live Doubt Clearing Sessions</strong>.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={onExploreClick}>
              Explore 3 Course Plans <ArrowRight size={18} />
            </button>
            <a href="#compare" className="btn btn-secondary btn-lg">
              Compare Features
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h4>100 Days</h4>
              <p>Zero to Hero Roadmap</p>
            </div>
            <div className="stat-item">
              <h4 style={{ color: '#ffe873' }}>5 Major</h4>
              <p>Real-World Projects</p>
            </div>
            <div className="stat-item">
              <h4 style={{ color: '#34d399' }}>15 Days</h4>
              <p>Free Doubt Sessions</p>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Python Code Box */}
        <div>
          <div className="code-preview-card">
            <div className="code-header">
              <div className="code-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#9ca3af' }}>
                <Terminal size={14} color="#38bdf8" /> main.py — Python 3.12
              </div>
            </div>
            
            <div className="code-body">
              <p className="code-comment"># Welcome to Complete Python Zero to Hero Course</p>
              <p><span className="code-keyword">class</span> <span className="code-def">PythonDeveloper</span>:</p>
              <p style={{ paddingLeft: '1.25rem' }}>
                <span className="code-keyword">def</span> <span className="code-def">__init__</span>(self, name, duration_days=<span className="code-string">100</span>):
              </p>
              <p style={{ paddingLeft: '2.5rem' }}>
                self.name = name
              </p>
              <p style={{ paddingLeft: '2.5rem' }}>
                self.skills = [<span className="code-string">"Core Python"</span>, <span className="code-string">"DSA"</span>, <span className="code-string">"FastAPI"</span>, <span className="code-string">"OpenCV"</span>]
              </p>
              <p style={{ paddingLeft: '2.5rem' }}>
                self.doubt_session_days = <span className="code-string">15</span>
              </p>

              <br />
              <p style={{ paddingLeft: '1.25rem' }}>
                <span className="code-keyword">def</span> <span className="code-def">build_major_projects</span>(self):
              </p>
              <p style={{ paddingLeft: '2.5rem' }}>
                <span className="code-keyword">return</span> <span className="code-string">"5 Enterprise Projects Completed Successfully! 🎉"</span>
              </p>

              <br />
              <p className="code-comment"># Instantiate Student Journey</p>
              <p>student = PythonDeveloper(<span className="code-string">"You"</span>)</p>
              <p><span className="code-keyword">print</span>(student.build_major_projects())</p>
              
              <div style={{ 
                marginTop: '1.25rem', 
                background: 'rgba(16, 185, 129, 0.12)', 
                borderLeft: '3px solid #10b981', 
                padding: '0.6rem 0.9rem',
                borderRadius: '0 6px 6px 0',
                color: '#34d399',
                fontSize: '0.85rem'
              }}>
                ▶ Output: 5 Enterprise Projects Completed Successfully! 🎉
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
