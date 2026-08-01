import React, { createContext, useContext, useState, useEffect } from 'react';
import { COURSES_DATA } from '../data/coursesData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Default mock user for instant demonstration
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('py_user');
    return saved ? JSON.parse(saved) : {
      id: 'usr_101',
      name: 'Pranay (Student)',
      email: 'student@pythonacademy.com',
      role: 'student', // 'student' or 'admin'
      purchasedCourses: ['python-hero-100'], // pre-enrolled in Exclusive course for quick demo
    };
  });

  // Current active mode switcher for UI demo
  const [activeRole, setActiveRole] = useState(() => {
    return currentUser?.role || 'student';
  });

  // All student enrollments database (for Admin view)
  const [enrolledStudents, setEnrolledStudents] = useState(() => {
    const saved = localStorage.getItem('py_all_students');
    return saved ? JSON.parse(saved) : [
      {
        id: 'usr_101',
        name: 'Pranay Dev',
        email: 'pranay@gmail.com',
        courseId: 'python-hero-100',
        courseName: 'Complete Python Developer: Zero to Hero (100 Days)',
        planCategory: 'Exclusive Range',
        amountPaid: 3000,
        enrolledDate: '2026-07-28',
        status: 'Active',
        progress: '35%'
      },
      {
        id: 'usr_102',
        name: 'Ananya Sharma',
        email: 'ananya.s@outlook.com',
        courseId: 'python-mid-level',
        courseName: 'Python Mid-Level Developer Course',
        planCategory: 'Mid-Level Range',
        amountPaid: 2000,
        enrolledDate: '2026-07-30',
        status: 'Active',
        progress: '15%'
      },
      {
        id: 'usr_103',
        name: 'Rahul Kumar',
        email: 'rahul.k@yahoo.com',
        courseId: 'python-foundation',
        courseName: 'Essential Python Foundation Course',
        planCategory: 'Starter Range',
        amountPaid: 1000,
        enrolledDate: '2026-08-01',
        status: 'Active',
        progress: '5%'
      }
    ];
  });

  // All Transactions Log (for Admin & User Receipt)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('py_transactions');
    return saved ? JSON.parse(saved) : [
      {
        txId: 'TXN_98712341',
        studentName: 'Pranay Dev',
        studentEmail: 'pranay@gmail.com',
        courseTitle: 'Complete Python Developer Zero to Hero (100 Days)',
        amount: 3000,
        method: 'UPI / GPay',
        date: '2026-07-28 14:30 IST',
        status: 'Success'
      },
      {
        txId: 'TXN_98712342',
        studentName: 'Ananya Sharma',
        studentEmail: 'ananya.s@outlook.com',
        courseTitle: 'Python Mid-Level Developer Course',
        amount: 2000,
        method: 'Credit Card',
        date: '2026-07-30 11:15 IST',
        status: 'Success'
      }
    ];
  });

  // Active payment checkout modal state
  const [selectedCourseForPayment, setSelectedCourseForPayment] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

  // Persist to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('py_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('py_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('py_all_students', JSON.stringify(enrolledStudents));
  }, [enrolledStudents]);

  useEffect(() => {
    localStorage.setItem('py_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Login handler
  const login = (email, password, role = 'student', name = '') => {
    const newUser = {
      id: 'usr_' + Date.now().toString().slice(-4),
      name: name || (email.split('@')[0] + (role === 'admin' ? ' (Admin)' : ' (Student)')),
      email: email,
      role: role,
      purchasedCourses: role === 'admin' ? ['python-hero-100', 'python-mid-level', 'python-foundation'] : ['python-hero-100']
    };
    setCurrentUser(newUser);
    setActiveRole(role);
    setIsAuthModalOpen(false);
    return true;
  };

  // Logout handler
  const logout = () => {
    setCurrentUser(null);
    setActiveRole('student');
  };

  // Role Switcher for live interactive demonstration
  const switchRole = (newRole) => {
    setActiveRole(newRole);
    if (currentUser) {
      setCurrentUser({
        ...currentUser,
        role: newRole,
        name: currentUser.name.replace(/\((Student|Admin)\)/g, '').trim() + ` (${newRole === 'admin' ? 'Admin' : 'Student'})`
      });
    } else {
      login(newRole === 'admin' ? 'admin@pythonacademy.com' : 'student@pythonacademy.com', '123456', newRole);
    }
  };

  // Complete Payment & Enroll Student
  const completePurchase = (course, paymentMethod = 'UPI / QR Scanner') => {
    if (!course) return false;

    const txId = 'TXN_' + Math.floor(10000000 + Math.random() * 90000000);
    const newTx = {
      txId: txId,
      studentName: currentUser?.name || 'Guest Student',
      studentEmail: currentUser?.email || 'student@pythonacademy.com',
      courseTitle: course.title,
      amount: course.monthlyPrice,
      method: paymentMethod,
      date: new Date().toLocaleString('en-IN') + ' IST',
      status: 'Success'
    };

    // Update transactions list
    setTransactions(prev => [newTx, ...prev]);

    // Update current user's purchased courses
    if (currentUser) {
      const updatedPurchased = Array.from(new Set([...(currentUser.purchasedCourses || []), course.id]));
      setCurrentUser(prev => ({
        ...prev,
        purchasedCourses: updatedPurchased
      }));
    }

    // Add/Update student record in enrolledStudents for Admin view
    const newEnrollment = {
      id: currentUser?.id || 'usr_' + Date.now(),
      name: currentUser?.name || 'Guest Student',
      email: currentUser?.email || 'student@pythonacademy.com',
      courseId: course.id,
      courseName: course.title,
      planCategory: course.category,
      amountPaid: course.monthlyPrice,
      enrolledDate: new Date().toISOString().split('T')[0],
      status: 'Active',
      progress: '0%'
    };

    setEnrolledStudents(prev => [newEnrollment, ...prev]);
    setSelectedCourseForPayment(null);
    return newTx;
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      activeRole,
      switchRole,
      login,
      logout,
      enrolledStudents,
      transactions,
      selectedCourseForPayment,
      setSelectedCourseForPayment,
      isAuthModalOpen,
      setIsAuthModalOpen,
      authMode,
      setAuthMode,
      completePurchase
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
