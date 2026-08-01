export const COURSES_DATA = [
  {
    id: "python-hero-100",
    slug: "complete-python-developer-zero-to-hero",
    title: "Complete Python Developer: Zero to Hero (100 Days)",
    category: "Exclusive Range",
    isPopular: true,
    duration: "100 Days (3 Months + 10 Days)",
    monthlyPrice: 3000,
    originalMonthlyPrice: 5000,
    totalSavings: 2000,
    badge: "🔥 EXCLUSIVE 100-DAY BOOTCAMP",
    shortDescription: "Master Python from absolute zero to industry ready. Includes 5 Major enterprise projects, Data Structures & Algorithms (DSA), 15 days free doubt classes, and 2-3 assignments per topic.",
    doubtSessions: "15 Days Free Doubt Sessions",
    doubtDaysCount: 15,
    hasDsa: true,
    hasAssignments: true,
    assignmentsPerTopic: "2-3 Assignments per module",
    projectsType: "5 Major Projects",
    projectsCount: 5,
    isMajorProjects: true,
    projects: [
      {
        title: "Enterprise E-Commerce Backend Engine",
        tech: "Python, FastAPI, PostgreSQL, JWT Auth",
        desc: "Build a production-ready shopping backend with payment webhook integration and order lifecycle management."
      },
      {
        title: "Autonomous AI Web Scraper & Analytics Dashboard",
        tech: "Python, BeautifulSoup, Selenium, Pandas, Streamlit",
        desc: "Extract real-time market data across e-commerce sites and visualize trends with dynamic charts."
      },
      {
        title: "Real-Time Multi-Room Chat Application",
        tech: "Python, AsyncIO, WebSockets, Redis",
        desc: "High-performance concurrent chat server capable of handling thousands of socket connections."
      },
      {
        title: "Algorithmic Stock Trading Bot",
        tech: "Python, NumPy, Pandas, Alpaca API",
        desc: "Automated quantitative trading bot analyzing Moving Averages and executing automated trades."
      },
      {
        title: "Smart Attendance System with Computer Vision",
        tech: "Python, OpenCV, face_recognition, SQLite",
        desc: "Real-time camera feed face matching system with automated attendance reporting in CSV/PDF."
      }
    ],
    curriculum: [
      {
        phase: "Phase 1: Foundations & Pythonic Mindset (Days 1-20)",
        topics: [
          "Python Syntax, Variables, Data Types & Operators",
          "Control Flow: Conditionals, Loops, & Exception Handling",
          "Functions, Lambda Expressions, & Scope Mechanics",
          "File I/O, Context Managers, & Working with JSON/CSV"
        ]
      },
      {
        phase: "Phase 2: Object-Oriented Programming & Advanced Python (Days 21-40)",
        topics: [
          "Classes, Objects, Inheritance, & Polymorphism",
          "Encapsulation, Magic Methods (__str__, __call__, etc.)",
          "Decorators, Generators, Iterators, & Metaclasses",
          "Module System, Virtual Environments, & Pip Management"
        ]
      },
      {
        phase: "Phase 3: Data Structures & Algorithms (DSA) (Days 41-70)",
        topics: [
          "Time & Space Complexity (Big O Notation)",
          "Arrays, Linked Lists, Stacks, Queues, & Hash Maps",
          "Trees, Binary Search Trees, & Graph Traversals (BFS/DFS)",
          "Sorting Algorithms, Binary Search, & Dynamic Programming Fundamentals"
        ]
      },
      {
        phase: "Phase 4: Database & Web Frameworks (Days 71-85)",
        topics: [
          "SQL vs NoSQL Databases (PostgreSQL, SQLite, MongoDB)",
          "REST APIs with FastAPI & Flask",
          "Asynchronous Python with AsyncIO & Aiohttp",
          "Authentication, JWT Tokens, & Security Best Practices"
        ]
      },
      {
        phase: "Phase 5: 5 Major Projects & Deployment (Days 86-100)",
        topics: [
          "Git Version Control & GitHub Collaborative Workflows",
          "Docker Containerization for Python Apps",
          "Deployment to AWS / Vercel / Render",
          "Mock Technical Interviews & Resume Building"
        ]
      }
    ],
    assignments: [
      { id: "a101", title: "Assignment 1: Data Types & Control Flow Exercises", dueDate: "Day 7", status: "Available" },
      { id: "a102", title: "Assignment 2: OOP Banking System Simulator", dueDate: "Day 25", status: "Available" },
      { id: "a103", title: "Assignment 3: DSA Problem Set: Linked Lists & Trees", dueDate: "Day 55", status: "Available" },
      { id: "a104", title: "Assignment 4: Custom REST API with Database Persistence", dueDate: "Day 80", status: "Locked" }
    ],
    doubtSchedule: [
      { day: "Every Mon & Thu", time: "7:00 PM - 8:30 PM IST", topic: "Live DSA Code Review & Doubt Solving" },
      { day: "Saturday Special", time: "5:00 PM - 7:00 PM IST", topic: "Project Architecture & Debugging Session" }
    ]
  },
  {
    id: "python-mid-level",
    slug: "python-mid-level-course",
    title: "Python Mid-Level Developer Course",
    category: "Mid-Level Range",
    isPopular: false,
    duration: "60 Days (2 Months)",
    monthlyPrice: 2000,
    originalMonthlyPrice: 3500,
    totalSavings: 1500,
    badge: "⚡ MOST VALUE FOR MONEY",
    shortDescription: "Comprehensive Python programming combined with 5 Minor Projects, core Data Structures & Algorithms (DSA), and 10 days of free live doubt solving sessions.",
    doubtSessions: "10 Days Free Doubt Sessions",
    doubtDaysCount: 10,
    hasDsa: true,
    hasAssignments: true,
    assignmentsPerTopic: "1-2 Assignments per module",
    projectsType: "5 Minor Projects",
    projectsCount: 5,
    isMajorProjects: false,
    projects: [
      {
        title: "Live Weather Forecast GUI App",
        tech: "Python, Tkinter, OpenWeather API",
        desc: "Desktop app fetching live weather info, 5-day forecast, and graphical temperature plots."
      },
      {
        title: "Automated Email & Expense Tracker",
        tech: "Python, Smtplib, Pandas, Matplotlib",
        desc: "Script to automatically log expenses from CSV and email weekly breakdown charts."
      },
      {
        title: "Student Grade & Performance Manager",
        tech: "Python, SQLite3, Tabulate",
        desc: "CLI-based relational database system for managing student transcripts and GPA calculations."
      },
      {
        title: "Web Scraper & Price Tracker Utility",
        tech: "Python, BeautifulSoup, Requests",
        desc: "Monitors online product prices and alerts user when prices fall below target."
      },
      {
        title: "Interactive Quiz & Assessment Engine",
        tech: "Python, JSON File Handling, Colorama",
        desc: "Timed multiple-choice quiz engine with instant score generation and report export."
      }
    ],
    curriculum: [
      {
        phase: "Module 1: Core Python Syntax & Functions (Days 1-15)",
        topics: [
          "Variables, Datatypes, Operators & Input/Output",
          "Conditionals, Loops, & Comprehensions",
          "Functions, Arguments, Scope, & Modules"
        ]
      },
      {
        phase: "Module 2: OOP & Data Manipulation (Days 16-30)",
        topics: [
          "Classes, Objects, & Methods",
          "File Operations (Txt, CSV, JSON)",
          "Error & Exception Handling",
          "Working with external libraries via Pip"
        ]
      },
      {
        phase: "Module 3: Data Structures & Algorithms Essentials (Days 31-45)",
        topics: [
          "Arrays, Lists, Sets, Dictionaries",
          "Stacks & Queues Implementation",
          "Sorting (Bubble, Selection, QuickSort)",
          "Linear & Binary Search Algorithms"
        ]
      },
      {
        phase: "Module 4: 5 Minor Projects & Final Review (Days 46-60)",
        topics: [
          "Building 5 Projects step by step",
          "Code Optimization & Best Practices",
          "Git Basics & Code Sharing"
        ]
      }
    ],
    assignments: [
      { id: "a201", title: "Assignment 1: Python Basics & Loop Problem Solving", dueDate: "Day 10", status: "Available" },
      { id: "a202", title: "Assignment 2: OOP File Storage System", dueDate: "Day 28", status: "Available" },
      { id: "a203", title: "Assignment 3: DSA Array & Sorting Challenges", dueDate: "Day 42", status: "Available" }
    ],
    doubtSchedule: [
      { day: "Every Wednesday", time: "6:00 PM - 7:30 PM IST", topic: "Mid-Level Doubt & Problem Solving" }
    ]
  },
  {
    id: "python-foundation",
    slug: "essential-python-foundation-course",
    title: "Essential Python Foundation Course",
    category: "Starter Range",
    isPopular: false,
    duration: "30 Days (1 Month)",
    monthlyPrice: 1000,
    originalMonthlyPrice: 2500,
    totalSavings: 1500,
    badge: "🌱 STARTER FRIENDLY",
    shortDescription: "Ideal beginner course to get started with Python programming fundamentals and 2 hands-on minor projects. Focused purely on core language syntax.",
    doubtSessions: "No Doubt Classes Included",
    doubtDaysCount: 0,
    hasDsa: false,
    hasAssignments: true,
    assignmentsPerTopic: "Basic practice exercises",
    projectsType: "2 Minor Projects",
    projectsCount: 2,
    isMajorProjects: false,
    projects: [
      {
        title: "Smart Multi-Functional Calculator & Unit Converter",
        tech: "Python Fundamentals",
        desc: "GUI or CLI calculator for scientific calculations, currency, and unit conversions."
      },
      {
        title: "Personal Digital Contact & Note Book",
        tech: "Python File Handling & Datastructures",
        desc: "Store, edit, search, and manage personal contacts saved in structured text files."
      }
    ],
    curriculum: [
      {
        phase: "Module 1: Introduction & Syntax Basics (Days 1-10)",
        topics: [
          "Installing Python & VS Code setup",
          "Variables, Datatypes (Strings, Integers, Floats, Booleans)",
          "Basic Operators & User Input"
        ]
      },
      {
        phase: "Module 2: Decision Making & Loops (Days 11-20)",
        topics: [
          "If-Else Statements & Logical Operators",
          "For & While Loops",
          "Functions & Return Statements"
        ]
      },
      {
        phase: "Module 3: Collections & 2 Minor Projects (Days 21-30)",
        topics: [
          "Lists, Tuples, Dictionaries Basics",
          "Basic File Reading & Writing",
          "Building Calculator & Contact Book Projects"
        ]
      }
    ],
    assignments: [
      { id: "a301", title: "Practice Worksheet 1: Variables & Conditionals", dueDate: "Day 8", status: "Available" },
      { id: "a302", title: "Practice Worksheet 2: Functions & Contact Book logic", dueDate: "Day 22", status: "Available" }
    ],
    doubtSchedule: []
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Rohan Sharma",
    role: "Python Developer at TechCorp",
    plan: "Exclusive Zero-to-Hero (100 Days)",
    review: "The 100-day course transformed my career! The 5 major projects gave me real portfolio strength, and the 15-day doubt sessions resolved every bug I encountered.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Computer Science Student",
    plan: "Mid-Level Range",
    review: "The DSA module along with 5 minor projects helped me clear my college lab exams and interviews effortlessly. Amazing teaching quality!",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    id: 3,
    name: "Aman Verma",
    role: "Beginner Programmer",
    plan: "Essential Foundation",
    review: "Best course for ₹1000/month! I learnt Python syntax from scratch and built 2 cool projects. Perfect step for absolute beginners.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    rating: 5
  }
];

export const FAQS = [
  {
    q: "Is prior coding experience required?",
    a: "No! All three course plans start from absolute zero basics. The Zero-to-Hero 100 Days plan will take you all the way to advanced full-stack & DSA readiness."
  },
  {
    q: "How do the Doubt Session Classes work?",
    a: "The Exclusive Plan includes 15 days of dedicated live doubt-solving sessions, while the Mid-Level Plan includes 10 days. These are live interactive video calls with senior Python mentors."
  },
  {
    q: "Can I upgrade my plan later?",
    a: "Yes! You can upgrade from Essential or Mid-Level to the Exclusive 100-Day Zero to Hero plan anytime from your student dashboard."
  },
  {
    q: "Will I get a Certificate of Completion?",
    a: "Yes, upon completing all projects and assignments, you get a verified Python Developer Certificate shareable on LinkedIn."
  }
];
