
import React from 'react';
import { Building, FileText, ShieldCheck, HeartPulse, GraduationCap, Car } from 'lucide-react';

export const projectsData = [
  {
    id: 'hostel-helpdesk',
    number: '01',
    title: 'Hostel Help Desk',
    badge: 'Web Application',
    subtitle: 'Student Support & Real-time Room Allocation Portal',
    category: 'PHP, MySQL, Bootstrap',
    icon: <Building size={22} color="#7B61FF" />,
    image: './projects/hostel-helpdesk.webp',
    description:
      'Student support and room management web portal with role-based access control, ticket tracking, and database administration.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5'],
    githubUrl: 'https://github.com/Dhruvrajzala2002?tab=repositories',
    demoUrl: 'https://hostel-helpdesk.example.com',
    accentColor: '#7B61FF',
    previewType: 'management',
    features: [
      'Role-based student and warden authentication',
      'Complaint ticketing & status resolution workflow',
      'Relational MySQL room allotment database schema',
      'Admin dashboard with analytics and management tools',
    ],
    details: {
      architecture:
        'Built with modular PHP backend controllers connecting to an optimized relational MySQL database with session-based role verification and Bootstrap responsive UX.',
      techStack: 'PHP, MySQL, JavaScript, HTML5/CSS3, Bootstrap',
    },
  },
  {
    id: 'papergen-ai',
    number: '02',
    title: 'PaperGen AI',
    badge: 'LLM & EdTech',
    subtitle: "LLM-Based Autonomous Question Paper & Examination Generator",
    category: 'Next.js, FastAPI, Python, PostgreSQL',
    icon: <FileText size={22} color="#FFD21F" />,
    image: './projects/papergen-ai.webp',
    description:
      "AI-powered examination design system transforming course syllabi into Bloom's Taxonomy-aligned question papers with interactive live editing and PDF/DOCX export.",
    tags: ['Next.js', 'React', 'FastAPI', 'Python', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/Dhruvrajzala2002/LLMBASED-QUESTION-PAPER-GENERATOR-',
    demoUrl: 'https://github.com/Dhruvrajzala2002/LLMBASED-QUESTION-PAPER-GENERATOR-',
    accentColor: '#FFD21F',
    previewType: 'papergen',
    features: [
      'NLP syllabus topic extraction & AI blueprint generation',
      "Bloom's Taxonomy cognitive level & difficulty balancing",
      'Interactive live question paper editing & customization',
      'Multi-format export directly to PDF & DOCX',
    ],
    details: {
      architecture:
        'Engineered with a Next.js 15 and React 19 frontend connected to a FastAPI Python backend, PostgreSQL 16 database, and Docker containerization for automated exam paper generation.',
      techStack: 'Next.js 15, React 19, FastAPI, Python, PostgreSQL 16, Docker',
    },
  },
  {
    id: 'factmatch-india',
    number: '03',
    title: 'FactMatch India',
    badge: 'NLP & Fake News Detection',
    subtitle: 'Multilingual Fake News & Fact-Checking Detection System',
    category: 'FastAPI, Python, MiniLM NLP, Chart.js',
    icon: <ShieldCheck size={22} color="#FF6B9D" />,
    image: './projects/factmatch-india.webp',
    description:
      'Multilingual fake news and fact-checking web application supporting English, Hindi, Gujarati, and Hinglish using hybrid ML retrieval, OCR extraction, and Chart.js analytics.',
    tags: ['Python', 'FastAPI', 'MiniLM NLP', 'TF-IDF', 'Chart.js', 'SQLite3'],
    githubUrl: 'https://github.com/Dhruvrajzala2002/FAKE-NEWS-AND-FAKE-FACT-DETECTION',
    demoUrl: 'https://github.com/Dhruvrajzala2002/FAKE-NEWS-AND-FAKE-FACT-DETECTION',
    accentColor: '#FF6B9D',
    previewType: 'factmatch',
    features: [
      'Multilingual verification across English, Hindi, Gujarati & Hinglish',
      'Hybrid ML pipeline (MiniLM-L12-v2, TF-IDF & Logistic Regression)',
      'Verify claims via pasted text, OCR image upload, or news URL',
      'Live Chart.js verification analytics dashboard & search history',
    ],
    details: {
      architecture:
        'Built on a FastAPI + SQLite3 backend powered by paraphrase-multilingual-MiniLM-L12-v2 embeddings, TF-IDF, Logistic Regression, and cosine similarity with an interactive HTML5/CSS3/Chart.js dashboard.',
      techStack: 'Python, FastAPI, SQLite3, MiniLM-L12-v2, TF-IDF, Chart.js',
    },
  },
  {
    id: 'pulse-track-ai',
    number: '04',
    title: 'Pulse Track AI',
    badge: 'HealthTech & Computer Vision',
    subtitle: 'Privacy-First Camera rPPG Heart Rate & Vital Signs Monitor',
    category: 'React, MediaPipe, POS rPPG, Express, MongoDB',
    icon: <HeartPulse size={22} color="#2CE6B8" />,
    image: './projects/pulse-track-ai.webp',
    description:
      'Privacy-first browser heart-rate monitoring web app using camera face landmarks and POS rPPG signal processing entirely on-device, backed by an Express + MongoDB API.',
    tags: ['React', 'MediaPipe', 'rPPG', 'Express', 'MongoDB', 'Tailwind CSS'],
    githubUrl: 'https://github.com/Dhruvrajzala2002/HEART-AI-',
    demoUrl: 'https://github.com/Dhruvrajzala2002/HEART-AI-',
    accentColor: '#2CE6B8',
    previewType: 'pulse',
    features: [
      '100% on-device face landmark detection via MediaPipe Vision',
      'Real-time contactless POS rPPG heart-rate estimation (zero video upload)',
      'Interactive Recharts vital trends & session history tracking',
      'Secure Express + MongoDB API with JWT auth & rate limiting',
    ],
    details: {
      architecture:
        'Built with React 18, Vite, Tailwind CSS, and MediaPipe Tasks Vision for local browser-side POS rPPG extraction, integrated with an Express + Mongoose/MongoDB backend with JWT authentication and Helmet security.',
      techStack: 'React 18, MediaPipe Vision, Recharts, Tailwind CSS, Express, MongoDB',
    },
  },
  {
    id: 'edu-ai',
    number: '05',
    title: 'EDU AI',
    badge: 'EdTech & AI Assistant',
    subtitle: 'AI-Powered Smart Learning, Tutoring & Study Assistant Platform',
    category: 'React, AI Tutor, Smart Notes, Adaptive Quizzes',
    icon: <GraduationCap size={22} color="#8B5CF6" />,
    image: './projects/edu-ai.svg',
    description:
      'Intelligent education platform featuring an interactive AI tutor, structured study roadmaps, smart notes summarization, and adaptive quiz analytics.',
    tags: ['React', 'JavaScript', 'AI/LLM', 'Tailwind CSS', 'Node.js'],
    githubUrl: 'https://github.com/Dhruvrajzala2002?tab=repositories',
    demoUrl: 'https://github.com/Dhruvrajzala2002?tab=repositories',
    accentColor: '#8B5CF6',
    previewType: 'eduai',
    features: [
      'Context-aware AI tutor for step-by-step concept explanations',
      'Personalized course roadmaps & weekly learning goal tracking',
      'Smart notes summarization & spaced-repetition flashcards',
      'Adaptive practice quizzes with topic mastery analytics',
    ],
    details: {
      architecture:
        'Designed with a modular React frontend, interactive analytics charts, and AI-driven tutoring workflows tailored for personalized student learning.',
      techStack: 'React, JavaScript, AI/LLM APIs, Tailwind CSS, Node.js',
    },
  },
  {
    id: 'dubai-smart-parking-ai',
    number: '06',
    title: 'Dubai Smart Parking AI',
    badge: 'Computer Vision & Smart City',
    subtitle: 'SmartPark AI – Dubai | Real-Time AI Parking Management',
    category: 'React, TypeScript, FastAPI, YOLO11n, OpenCV',
    icon: <Car size={22} color="#35CFFF" />,
    image: './projects/dubai-smart-parking-ai.webp',
    description:
      'Real-time AI-powered parking management platform integrating YOLO11n and OpenCV with RTSP/RTSPS IP cameras, WebSocket slot tracking, RBAC, and an OpenRouter AI assistant.',
    tags: ['React', 'TypeScript', 'FastAPI', 'YOLO11n', 'OpenCV', 'PostgreSQL', 'Redis', 'Docker'],
    githubUrl: 'https://github.com/Dhruvrajzala2002?tab=repositories',
    demoUrl: 'https://github.com/Dhruvrajzala2002?tab=repositories',
    accentColor: '#35CFFF',
    previewType: 'smartpark',
    features: [
      'YOLO11n & OpenCV vehicle detection via RTSP/RTSPS IP cameras',
      'Polygon parking-slot mapping, temporal verification & live MJPEG feeds',
      'Encrypted camera credentials, JWT auth, RBAC & OpenRouter AI assistant',
      'GPU-ready Docker + Nginx deployment with 13 passing Pytest tests',
    ],
    details: {
      architecture:
        'Engineered with React, TypeScript, FastAPI, WebSockets, SQLAlchemy, PostgreSQL/SQLite, and Redis, packaged with Docker and Nginx for GPU-enabled real-time video analytics.',
      techStack:
        'React, TypeScript, Python, FastAPI, SQLAlchemy, PostgreSQL, SQLite, Redis, YOLO11n, OpenCV, WebSockets, OpenRouter API, JWT, RBAC, Docker, Nginx, Pytest',
    },
  },
];
