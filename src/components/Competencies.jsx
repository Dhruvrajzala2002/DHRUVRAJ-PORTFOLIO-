import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, Database, Code, ShieldCheck, Zap, Award, Sparkles } from 'lucide-react';

const Competencies = () => {
  const competencyItems = [
    {
      icon: <Cpu size={24} color="var(--accent-primary)" />,
      title: 'AI Integration & API Engineering',
      desc: 'Expertise in embedding OpenAI APIs, handling streaming tokens, prompt design, and integrating intelligent features into standard web applications.',
    },
    {
      icon: <Server size={24} color="var(--accent-primary)" />,
      title: 'Full-Stack Web Development',
      desc: 'Building responsive frontend interfaces using React.js and HTML5/CSS3 combined with modular backend logic using PHP and Node.js.',
    },
    {
      icon: <Database size={24} color="var(--accent-primary)" />,
      title: 'Relational Database Management',
      desc: 'Designing structured MySQL relational schemas, writing complex queries, joins, foreign key constraints, and optimizing database transactions.',
    },
    {
      icon: <Code size={24} color="var(--accent-primary)" />,
      title: 'Object-Oriented Programming',
      desc: 'Solid mastery of OOP principles (Inheritance, Polymorphism, Encapsulation) across Python, Java, and C++ for robust software logic.',
    },
    {
      icon: <ShieldCheck size={24} color="var(--accent-primary)" />,
      title: 'Responsive & Accessible UX',
      desc: 'Ensuring seamless cross-device performance from 320px ultra-mobile viewports to 1440px+ displays with semantic HTML and keyboard accessibility.',
    },
    {
      icon: <Zap size={24} color="var(--accent-primary)" />,
      title: 'Problem Solving & Logic',
      desc: 'Methodical approach to algorithm efficiency, code optimization, debugging complex application states, and continuous technology learning.',
    },
  ];

  return (
    <section id="competencies" className="section section-alt">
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
            <Award size={14} />
            <span>Core Strengths</span>
          </div>
          <h2 className="section-title">
            Key Engineering <span className="text-gold">Competencies</span>
          </h2>
          <p className="section-subtitle">
            Strategic capabilities that allow me to deliver end-to-end software solutions with quality, security, and precision.
          </p>
        </motion.div>

        {/* Competencies Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}
        >
          {competencyItems.map((comp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div
                  style={{
                    padding: '12px',
                    borderRadius: '14px',
                    backgroundColor: 'var(--accent-primary-subtle)',
                    border: '1px solid var(--border-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {comp.icon}
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                  {comp.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {comp.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Competencies;
