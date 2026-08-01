import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CourseCard } from './components/CourseCard';
import { CourseDetailModal } from './components/CourseDetailModal';
import { PaymentModal } from './components/PaymentModal';
import { AuthModal } from './components/AuthModal';
import { ComparisonTable } from './components/ComparisonTable';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { StudentDashboard } from './pages/StudentDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { COURSES_DATA } from './data/coursesData';
import { Sparkles, Code2, ArrowRight } from 'lucide-react';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'courses' | 'compare' | 'student-dash' | 'admin-dash'
  const [detailModalCourse, setDetailModalCourse] = useState(null);
  const [paymentModalCourse, setPaymentModalCourse] = useState(null);

  const { activeRole, isAuthModalOpen, setIsAuthModalOpen, authMode } = useAuth();

  const handleEnrollClick = (course) => {
    setPaymentModalCourse(course);
  };

  const handleViewDetails = (course) => {
    setDetailModalCourse(course);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Sticky Header with Python branding, quick role switch, and links */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Pages Content */}
      <main style={{ flex: 1 }}>

        {/* HOME PAGE VIEW */}
        {activeTab === 'home' && (
          <>
            <HeroSection onExploreClick={() => setActiveTab('courses')} />

            {/* Featured 3 Course Plans Grid */}
            <section id="courses-section" className="container" style={{ padding: '3rem 1.25rem 5rem' }}>
              <div className="section-title">
                <span className="badge badge-py">Choose Your Roadmap</span>
                <h2>3 Specialized <span className="text-gradient-py">Python Course Plans</span></h2>
                <p>From beginner foundations to enterprise 100-day bootcamp with 5 Major Projects & DSA.</p>
              </div>

              <div className="courses-grid">
                {COURSES_DATA.map(course => (
                  <CourseCard 
                    key={course.id}
                    course={course}
                    onViewDetails={handleViewDetails}
                    onEnrollClick={handleEnrollClick}
                  />
                ))}
              </div>
            </section>

            {/* Plan Comparison Section */}
            <div className="container">
              <ComparisonTable onSelectPlan={handleEnrollClick} />
            </div>

            {/* Testimonials & FAQs */}
            <div className="container">
              <Testimonials />
            </div>
          </>
        )}

        {/* ALL COURSES CATALOG PAGE VIEW */}
        {activeTab === 'courses' && (
          <div className="container" style={{ padding: '4rem 1.25rem' }}>
            <div className="section-title">
              <span className="badge badge-py">All Python Courses</span>
              <h2>Detailed <span className="text-gradient-py">Course Plans & Pricing</span></h2>
              <p>Explore full syllabus details, projects list, and doubt session schedules for each plan.</p>
            </div>

            <div className="courses-grid">
              {COURSES_DATA.map(course => (
                <CourseCard 
                  key={course.id}
                  course={course}
                  onViewDetails={handleViewDetails}
                  onEnrollClick={handleEnrollClick}
                />
              ))}
            </div>
          </div>
        )}

        {/* PLAN COMPARISON PAGE VIEW */}
        {activeTab === 'compare' && (
          <div className="container" style={{ padding: '3rem 1.25rem' }}>
            <ComparisonTable onSelectPlan={handleEnrollClick} />
          </div>
        )}

        {/* STUDENT PORTAL DASHBOARD VIEW */}
        {activeTab === 'student-dash' && (
          <StudentDashboard onExploreCourses={() => setActiveTab('courses')} />
        )}

        {/* ADMIN CONTROL CENTER DASHBOARD VIEW */}
        {activeTab === 'admin-dash' && (
          <AdminDashboard />
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      {detailModalCourse && (
        <CourseDetailModal 
          course={detailModalCourse} 
          onClose={() => setDetailModalCourse(null)}
          onEnroll={(c) => {
            setDetailModalCourse(null);
            setPaymentModalCourse(c);
          }}
        />
      )}

      {paymentModalCourse && (
        <PaymentModal 
          course={paymentModalCourse}
          onClose={() => setPaymentModalCourse(null)}
          onSuccess={() => {
            setPaymentModalCourse(null);
            setActiveTab('student-dash');
          }}
        />
      )}

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
