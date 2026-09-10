import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles, CloudRain, Building, MessageSquare, ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import Tilt3D from './Tilt3D';

const Projects = ({ onSelectProject }) => {
  const projectsData = [
    {
      id: 'rainfall-prediction',
      number: '01',
      title: 'Rainfall Prediction',
      badge: 'Machine Learning',
      subtitle: 'Supervised ML Predictive Modeling & Climate Analytics',
      category: 'Machine Learning, Scikit-learn',
      icon: <CloudRain size={22} color="#35CFFF" />,
      description:
        'Supervised ML model analyzing temperature, humidity, atmospheric pressure, and precipitation trends to forecast rainfall probability.',
      tags: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Flask'],
      githubUrl: 'https://github.com/Dhruvrajzala2002/rainfall-prediction',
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
      badge: 'Full Stack System',
      subtitle: 'Student Support & Real-time Room Allocation Portal',
      category: 'PHP, MySQL, Bootstrap',
      icon: <Building size={22} color="#7B61FF" />,
      description:
        'Full-stack student support and room management portal with role-based access control, ticket tracking, and database administration.',
      tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML5'],
      githubUrl: 'https://github.com/Dhruvrajzala2002/hostel-helpdesk-app',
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
      description:
        'Interactive intelligent assistant integrating OpenAI GPT models with token streaming, code syntax highlighting, and markdown output.',
      tags: ['React.js', 'OpenAI API', 'Node.js', 'CSS3', 'REST API'],
      githubUrl: 'https://github.com/Dhruvrajzala2002/ai-powered-chatbot',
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
  ];

  return (
    <section id="projects" className="section section-alt" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '45px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div className="section-tag" style={{ marginBottom: '8px' }}>
                <FolderGit2 size={14} color="#35CFFF" />
                <span>Featured Work</span>
              </div>
              <h2 className="section-title">
                Featured <span style={{ color: 'var(--accent-primary)' }}>Projects</span>
              </h2>
            </div>

            <a
              href="https://github.com/Dhruvrajzala2002?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--accent-primary)',
                fontSize: '0.92rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>View All Repositories</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* 3-Column Bento Grid (Matching Mockup) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}
        >
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <Tilt3D maxTilt={5} glare={true}>
                <div
                  className="glass-card"
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '24px',
                    borderRadius: '20px',
                    border: `1px solid rgba(143, 164, 186, 0.14)`,
                    background: 'linear-gradient(145deg, rgba(9, 24, 42, 0.75) 0%, rgba(5, 13, 24, 0.9) 100%)',
                    transition: 'all 0.3s ease',
                    cursor: onSelectProject ? 'pointer' : 'default',
                  }}
                  onClick={() => onSelectProject && onSelectProject(project)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = project.accentColor;
                    e.currentTarget.style.boxShadow = `0 15px 35px rgba(0, 0, 0, 0.6), 0 0 25px ${project.accentColor}25`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(143, 164, 186, 0.14)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  }}
                >
                  <div>
                    {/* Top Header Strip */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '12px',
                          background: `${project.accentColor}15`,
                          border: `1px solid ${project.accentColor}35`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {project.icon}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          style={{
                            fontSize: '0.72rem',
                            padding: '3px 8px',
                            borderRadius: '6px',
                            background: 'rgba(255, 255, 255, 0.06)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            color: project.accentColor,
                            fontWeight: 700,
                          }}
                        >
                          {project.badge}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '1.2rem',
                            fontWeight: 800,
                            color: 'var(--text-muted)',
                          }}
                        >
                          {project.number}
                        </span>
                      </div>
                    </div>

                    {/* Title & Category */}
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>
                      {project.title}
                    </h3>
                    <div style={{ fontSize: '0.82rem', color: project.accentColor, fontWeight: 600, marginBottom: '12px' }}>
                      {project.category}
                    </div>

                    {/* Description */}
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '18px' }}>
                      {project.description}
                    </p>

                    {/* Simulated Clean Dashboard UI Preview Box (Mockup Style) */}
                    <div
                      style={{
                        borderRadius: '12px',
                        background: '#040912',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        padding: '12px',
                        marginBottom: '18px',
                        boxShadow: 'inset 0 0 15px rgba(0, 0, 0, 0.6)',
                        overflow: 'hidden',
                      }}
                    >
                      {/* Window Header */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', marginBottom: '10px' }}>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FF5F56' }} />
                          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#FFBD2E' }} />
                          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#27C93F' }} />
                        </div>
                        <span style={{ fontSize: '0.68rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>
                          {project.id}.app
                        </span>
                      </div>

                      {/* Mock Dashboard Graphics */}
                      {project.previewType === 'weather' && (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                          <div style={{ background: 'rgba(53, 207, 255, 0.06)', padding: '8px', borderRadius: '8px', border: '1px solid rgba(53, 207, 255, 0.15)' }}>
                            <div style={{ fontSize: '0.68rem', color: '#8FA4BA' }}>Precipitation Prob.</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#35CFFF' }}>85.4%</div>
                          </div>
                          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '8px', borderRadius: '8px' }}>
                            <div style={{ fontSize: '0.68rem', color: '#8FA4BA' }}>Humidity / Baro</div>
                            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#F3F7FA' }}>78%</div>
                          </div>
                        </div>
                      )}

                      {project.previewType === 'management' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(123, 97, 255, 0.08)', padding: '6px 10px', borderRadius: '6px', fontSize: '0.72rem', color: '#F3F7FA' }}>
                            <span>Room Allocation</span>
                            <span style={{ color: '#7B61FF', fontWeight: 700 }}>98% Occupied</span>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(255, 255, 255, 0.03)', padding: '6px 10px', borderRadius: '6px', fontSize: '0.72rem', color: '#8FA4BA' }}>
                            <span>Tickets Resolved</span>
                            <span style={{ color: '#10B981', fontWeight: 700 }}>142 Active</span>
                          </div>
                        </div>
                      )}

                      {project.previewType === 'chat' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <div style={{ alignSelf: 'flex-start', background: 'rgba(255, 255, 255, 0.05)', padding: '6px 10px', borderRadius: '8px', fontSize: '0.72rem', color: '#8FA4BA' }}>
                            Explain neural attention mechanisms...
                          </div>
                          <div style={{ alignSelf: 'flex-end', background: 'rgba(100, 255, 218, 0.12)', border: '1px solid rgba(100, 255, 218, 0.25)', padding: '6px 10px', borderRadius: '8px', fontSize: '0.72rem', color: '#64FFDA' }}>
                            Streaming token response in 14ms ✓
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Tech Badges */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          style={{
                            padding: '4px 10px',
                            borderRadius: '6px',
                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            fontSize: '0.75rem',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '14px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          color: project.accentColor,
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          textDecoration: 'none',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        <span>Demo</span>
                        <ExternalLink size={14} />
                      </a>

                      <button
                        onClick={() => onSelectProject && onSelectProject(project)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'var(--text-primary)',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: 0,
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = project.accentColor)}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                      >
                        <span>Overview</span>
                        <Sparkles size={13} color={project.accentColor} />
                      </button>
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <GithubIcon size={15} />
                      <span>Code</span>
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
