import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, MapPin, Brain, Code, Zap, Award, CheckCircle } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Brain size={22} color="var(--accent-primary)" />,
      title: 'Artificial Intelligence Focus',
      description: 'Specializing in AI models, prompt engineering, and intelligent automation during MCA at Parul University.',
    },
    {
      icon: <Code size={22} color="var(--accent-primary)" />,
      title: 'Web Development',
      description: 'Crafting responsive, high-performance web applications using modern technologies like React, JavaScript, HTML5, CSS3, and Node.js.',
    },
    {
      icon: <Zap size={22} color="var(--accent-primary)" />,
      title: 'Database & Systems',
      description: 'Proficient in relational databases (MySQL) and robust object-oriented programming with Python, Java, and C++.',
    },
  ];

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'left', marginBottom: '60px' }}
        >
          <div className="section-tag">
            <User size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">
            Building the Future with <span className="text-gold">AI & Modern Web Technologies</span>
          </h2>
        </motion.div>

        {/* Content Layout Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
            alignItems: 'stretch',
          }}
        >
          {/* Main Biography Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '20px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1.5px solid var(--accent-primary)',
                    boxShadow: '0 0 15px rgba(53, 207, 255, 0.4)',
                    backgroundColor: '#050D18',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src="./dhruvraj-profile.png"
                    alt="Dhruvraj Zala — Web Developer avatar"
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 10%',
                    }}
                  />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Dhruvrajsinh Zala</h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    AI & Web Development
                  </span>
                </div>
              </div>

              <div style={{ textAlign: 'justify', textJustify: 'inter-word' }}>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '20px' }}>
                  Hello! I’m <strong style={{ color: 'var(--text-primary)' }}>Dhruvrajsinh Zala</strong>, a Master of Computer Applications (MCA) student specializing in <strong style={{ color: 'var(--text-primary)' }}>Artificial Intelligence at <a href="https://www.paruluniversity.ac.in/" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline', fontWeight: 600 }}>Parul University, Vadodara</a></strong>. With a strong foundation in computer applications from my BCA, I’m focused on turning ideas into practical software solutions through modern development and AI technologies.
                </p>

                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '20px' }}>
                  I enjoy building <strong style={{ color: 'var(--text-primary)' }}>AI-powered applications, modern web platforms, and intelligent APIs</strong> that solve real-world problems. From integrating AI capabilities into web applications to developing systems for areas like hostel management and education, I focus on writing clean, maintainable code and creating simple, effective user experiences.
                </p>

                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '24px' }}>
                  I’m continuously exploring <strong style={{ color: 'var(--text-primary)' }}>Artificial Intelligence, Machine Learning, modern web technologies, and software engineering</strong> while working on practical projects that help me grow as a developer.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Highlights & Core Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
                className="glass-card"
                style={{ padding: '24px' }}
              >
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div
                    style={{
                      padding: '12px',
                      borderRadius: '12px',
                      backgroundColor: 'var(--accent-primary-subtle)',
                      border: '1px solid var(--border-accent)',
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-primary)' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
