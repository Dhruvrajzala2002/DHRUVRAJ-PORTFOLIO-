import React from 'react';
import { CloudRain, Building, MessageSquare, FileText, ShieldCheck } from 'lucide-react';

export const projectsData = [
  {
    id: 'rainfall-prediction',
    number: '01',
    title: 'Rainfall Prediction',
    badge: 'Machine Learning',
    subtitle: 'Supervised ML Predictive Modeling & Climate Analytics',
    category: 'Machine Learning, Scikit-learn',
    icon: <CloudRain size={22} color="#35CFFF" />,
    image: './projects/rainfall-prediction.jpg',
    description:
      'Supervised ML model analyzing temperature, humidity, atmospheric pressure, and precipitation trends to forecast rainfall probability.',
    tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Flask'],
    githubUrl: 'https://github.com/Dhruvrajzala2002?tab=repositories',
    demoUrl: 'https://rainfall-prediction-demo.vercel.app',
    accentColor: '#35CFFF',
    previewType: 'weather',
    features: [
      'Multi-variate meteorological parameter correlation',
      'Data preprocessing & feature scaling pipeline',
      'High-accuracy classification & regression models',
      'Clean visual interface for real-time forecast estimation',
    ],
    details: {
      architecture:
        'Constructed with Python data science libraries (Pandas, NumPy, Scikit-Learn) with historical climate dataset preprocessing, feature engineering, and model evaluation metrics.',
      techStack: 'Python, Scikit-Learn, Pandas, NumPy, Flask, Vercel',
    },
  },
  {
    id: 'hostel-helpdesk',
    number: '02',
    title: 'Hostel Help Desk',
    badge: 'Web Application',
    subtitle: 'Student Support & Real-time Room Allocation Portal',
    category: 'PHP, MySQL, Bootstrap',
    icon: <Building size={22} color="#7B61FF" />,
    image: './projects/hostel-helpdesk.jpg',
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
    id: 'ai-chatbot',
    number: '03',
    title: 'AI-Powered Chatbot',
    badge: 'AI Assistant',
    subtitle: 'OpenAI GPT Streaming & Intelligent Assistant Interface',
    category: 'React.js, Node.js, OpenAI API',
    icon: <MessageSquare size={22} color="#64FFDA" />,
    image: './projects/ai-chatbot.jpg',
    description:
      'Interactive intelligent assistant integrating OpenAI GPT models with token streaming, code syntax highlighting, and markdown output.',
    tags: ['React.js', 'OpenAI API', 'Node.js', 'CSS3', 'REST API'],
    githubUrl: 'https://github.com/Dhruvrajzala2002?tab=repositories',
    demoUrl: 'https://ai-chatbot-demo.example.com',
    accentColor: '#64FFDA',
    previewType: 'chat',
    features: [
      'Server-Sent Events (SSE) token stream rendering',
      'Markdown formatting & code block syntax highlighting',
      'Conversation memory state management',
      'Custom system prompts for programming assistance',
    ],
    details: {
      architecture:
        'React frontend with Framer Motion animations interfacing with a Node.js Express backend middleware proxying streaming responses from OpenAI GPT API endpoints.',
      techStack: 'React.js, Node.js, Express, OpenAI API, Modern CSS',
    },
  },
  {
    id: 'papergen-ai',
    number: '04',
    title: 'PaperGen AI',
    badge: 'LLM & EdTech',
    subtitle: "LLM-Based Autonomous Question Paper & Examination Generator",
    category: 'Next.js, FastAPI, Python, PostgreSQL',
    icon: <FileText size={22} color="#FFD21F" />,
    image: './projects/papergen-ai.jpg',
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
    number: '05',
    title: 'FactMatch India',
    badge: 'NLP & Fake News Detection',
    subtitle: 'Multilingual Fake News & Fact-Checking Detection System',
    category: 'FastAPI, Python, MiniLM NLP, Chart.js',
    icon: <ShieldCheck size={22} color="#FF6B9D" />,
    image: './projects/factmatch-india.jpg',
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
];
