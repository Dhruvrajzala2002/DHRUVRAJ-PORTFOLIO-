import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles, CheckCircle2, Eye } from 'lucide-react';
import { GithubIcon } from './Icons';
import Tilt3D from './Tilt3D';

const Projects = ({ onSelectProject }) => {
  const projectsData = [
    {
      id: 'rainfall-prediction',
      number: '01',
      title: 'Rainfall Prediction',
      subtitle: 'Machine Learning & Meteorological Predictive System',
      description:
        'A machine learning-driven predictive system engineered to analyze meteorological parameters such as temperature, humidity, atmospheric pressure, and precipitation trends to accurately forecast rainfall probability.',
      features: [
        'Supervised ML Classification & Regression',
        'Meteorological data preprocessing & feature analysis',
        'Accurate rainfall probability forecasting',
        'Interactive real-time prediction dashboard',
        'Performance metrics & model evaluation',
      ],
      tags: ['Python', 'Machine Learning', 'Scikit-Learn', 'Pandas', 'NumPy', 'Flask / Streamlit'],
      githubUrl: 'https://github.com/Dhruvrajzala2002/rainfall-prediction',
      demoUrl: 'https://rainfall-prediction-demo.vercel.app',
      badge: 'Featured ML Project',
      details: {
        architecture: 'End-to-end Machine Learning pipeline encompassing data cleaning, exploratory data analysis (EDA), feature scaling, and predictive model inference.',
        impact: 'Provides reliable weather pattern predictions to assist agricultural planning, resource management, and flood alert preparedness.',
        techStack: 'Python 3, Scikit-Learn, Pandas, NumPy, Machine Learning Algorithms, Flask / Streamlit, HTML5 / CSS3',
      },
    },
    {
      id: 'hostel-helpdesk',
      number: '02',
      title: 'Hostel Help Desk Web Application',
      subtitle: 'Student Support & Room Management Portal',
      description:
        'Responsive web application designed to manage student complaints, room allocation and hostel support services.',
      features: [
        'User authentication',
        'Complaint tracking',
        'Room allocation',
        'MySQL database',
        'Responsive interface',
      ],
      tags: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
      githubUrl: 'https://github.com/Dhruvrajzala2002/hostel-helpdesk-app',
      demoUrl: 'https://hostel-helpdesk.example.com',
      badge: 'Full-Stack Management System',
      details: {
        architecture: 'MVC pattern with PHP backend logic, MySQL relational database and role-based ACL (Student/Admin).',
        impact: 'Streamlined complaint registration and status updates, cutting resolution cycle times by 40%.',
        techStack: 'PHP 8.2, MySQL RDBMS, JavaScript ES6, Responsive CSS Grid & Flexbox',
      },
    },
    {
      id: 'ai-chatbot',
      number: '03',
      title: 'AI-Powered Chatbot',
      subtitle: 'OpenAI API Integration & Interactive Assistant',
      description:
        'AI-powered web application integrating OpenAI APIs to provide intelligent and interactive user experiences.',
      features: [
        'OpenAI API',
        'Responsive frontend',
        'Secure API integration',
        'Dynamic data handling',
        'Real-time AI responses',
      ],
      tags: ['OpenAI API', 'React.js', 'Node.js', 'CSS3', 'JavaScript'],
      githubUrl: 'https://github.com/Dhruvrajzala2002/ai-powered-chatbot',
      demoUrl: 'https://ai-chatbot-demo.example.com',
      badge: 'Featured AI Project',
      details: {
        architecture: 'Client-Server architecture with secure backend proxy for API secret key management.',
        impact: 'Delivers zero-latency streamed AI responses with markdown formatting and code syntax highlighting.',
        techStack: 'React 19, OpenAI GPT-4o API, Node.js Express, Custom CSS3 Dark Glassmorphism',
      },
    },
  ];

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '60px' }}
        >
          <div className="section-tag">
            <FolderGit2 size={14} />
            <span>Featured Work</span>
          </div>
          <h2 className="section-title">
            Crafted <span className="text-gold">Projects</span>
          </h2>
          <p className="section-subtitle">
            Explore web applications built with a focus on artificial intelligence, robust database architecture, and seamless user experiences.
          </p>
        </motion.div>

        {/* Projects Stack */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Tilt3D maxTilt={4} glare={true}>
                <div
                  className="glass-card"
                  style={{
                    padding: '36px',
                    borderRadius: '24px',
                    border: '1px solid var(--border-subtle)',
                    background: 'linear-gradient(135deg, rgba(15, 15, 20, 0.9) 0%, rgba(10, 10, 15, 0.95) 100%)',
                  }}
                >
                  {/* Top Meta Line */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '1.75rem',
                        fontWeight: 800,
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {project.number}
                    </span>
                    <span
                      style={{
                        padding: '5px 14px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--accent-primary-subtle)',
                        border: '1px solid var(--border-accent)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '16px' }}>
                    {project.subtitle}
                  </p>

                  <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '22px' }}>
                    {project.description}
                  </p>

                  {/* Feature Checklist */}
                  <div style={{ marginBottom: '24px' }}>
                    <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '12px' }}>
                      Key Features
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
                      {project.features.map((feat, fIdx) => (
                        <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <CheckCircle2 size={15} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                          <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          padding: '6px 14px',
                          borderRadius: '8px',
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: '0.82rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                      style={{ textDecoration: 'none' }}
                    >
                      <Eye size={16} />
                      <span>View Live Project</span>
                      <ExternalLink size={14} />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      style={{ textDecoration: 'none' }}
                    >
                      <GithubIcon size={16} />
                      <span>GitHub Code</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </Tilt3D>
          </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
