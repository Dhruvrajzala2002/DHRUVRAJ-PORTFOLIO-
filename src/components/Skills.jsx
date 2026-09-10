import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Globe, Brain, Terminal, CheckCircle2, Layers } from 'lucide-react';
import Tilt3D from './Tilt3D';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Tech' },
    { id: 'programming', label: 'Programming' },
    { id: 'web', label: 'Web Tech' },
    { id: 'database', label: 'Database' },
    { id: 'expertise', label: 'Core Expertise' },
  ];

  const skillItems = [
    // Programming
    { name: 'Python', category: 'programming', level: 90, icon: '🐍', desc: 'AI/ML scripting, data structures, Pandas/NumPy & backend automation' },
    { name: 'JavaScript (ES6+)', category: 'programming', level: 88, icon: '🟨', desc: 'Modern async programming, event-driven architectures & DOM manipulation' },
    { name: 'Java', category: 'programming', level: 82, icon: '☕', desc: 'Object-oriented application development, standard libraries & core algorithms' },
    { name: 'C++', category: 'programming', level: 80, icon: '⚡', desc: 'High-performance computing, memory concepts & algorithmic logic' },

    // Web Tech
    { name: 'React.js', category: 'web', level: 88, icon: '⚛️', desc: 'Component architecture, custom hooks, state management & Framer Motion animations' },
    { name: 'Node.js & Express', category: 'web', level: 82, icon: '🟢', desc: 'Backend REST API services, middleware integration & token streaming pipelines' },
    { name: 'HTML5 & CSS3', category: 'web', level: 92, icon: '🌐', desc: 'Semantic layout markup, Flexbox, CSS Grid, Glassmorphism & responsive viewports' },
    { name: 'REST APIs & Axios', category: 'web', level: 86, icon: '🔗', desc: 'Client-server API contracts, JSON schema handling & asynchronous HTTP protocols' },

    // Database
    { name: 'MySQL', category: 'database', level: 85, icon: '🐬', desc: 'Relational schema design, complex joins, indexing & query optimization' },
    { name: 'Database Architecture', category: 'database', level: 82, icon: '🗄️', desc: 'Entity-relationship modeling, data normalization & relational transaction management' },

    // Core Expertise
    { name: 'Artificial Intelligence', category: 'expertise', level: 88, icon: '🤖', desc: 'OpenAI API integration, token streaming, prompt design & AI assistance integration' },
    { name: 'Machine Learning', category: 'expertise', level: 84, icon: '🧠', desc: 'Scikit-Learn predictive modeling, feature engineering & meteorological data analysis' },
    { name: 'Fullstack Development', category: 'expertise', level: 92, icon: '💻', desc: 'End-to-end full software development lifecycle, UI/UX craft & backend deployment' },
  ];

  const filteredSkills = activeTab === 'all' 
    ? skillItems 
    : skillItems.filter(item => item.category === activeTab);

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '40px' }}
        >
          <div className="section-tag">
            <Layers size={14} />
            <span>Skills & Tech Stack</span>
          </div>
          <h2 className="section-title">
            Technical <span className="text-gold">Proficiency</span>
          </h2>
        </motion.div>

        {/* Filter Tabs */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '40px',
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className="btn btn-sm"
              style={{
                backgroundColor: activeTab === cat.id ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.05)',
                color: activeTab === cat.id ? '#050505' : 'var(--text-secondary)',
                border: activeTab === cat.id ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                fontWeight: activeTab === cat.id ? 700 : 500,
                borderRadius: 'var(--radius-full)',
                transition: 'all 0.25s ease',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '24px',
          }}
        >
          {filteredSkills.map((skill, idx) => (
            <motion.div
              key={skill.name + idx}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <Tilt3D maxTilt={8} glare={true} style={{ height: '100%' }}>
                <div
                  className="glass-card"
                  style={{
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    height: '100%',
                    borderRadius: '20px',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ fontSize: '1.5rem' }}>{skill.icon}</span>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                          {skill.name}
                        </h3>
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.85rem',
                          color: 'var(--accent-primary)',
                          fontWeight: 700,
                          backgroundColor: 'var(--accent-primary-subtle)',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          border: '1px solid var(--border-accent)',
                        }}
                      >
                        {skill.level}%
                      </span>
                    </div>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '20px' }}>
                      {skill.desc}
                    </p>
                  </div>

                  {/* Progress Level Meter Bar with Glowing Leading Edge */}
                  <div>
                    <div
                      style={{
                        width: '100%',
                        height: '7px',
                        backgroundColor: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: 'var(--radius-full)',
                        overflow: 'hidden',
                        position: 'relative',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                        style={{
                          height: '100%',
                          background: 'linear-gradient(90deg, #00D4FF 0%, #64FFDA 100%)',
                          borderRadius: 'var(--radius-full)',
                          position: 'relative',
                          boxShadow: '0 0 10px rgba(0, 212, 255, 0.6)',
                        }}
                      />
                    </div>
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

export default Skills;
