import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, ExternalLink } from 'lucide-react';

const Education = () => {
  const educationTimeline = [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Parul University, Vadodara',
      websiteUrl: 'https://www.paruluniversity.ac.in/',
      duration: '2025 – 2027',
      specialization: 'Artificial Intelligence',
      currentStatus: 'Pursuing (Current)',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Natubhai V. Patel College of Pure & Applied Science',
      university: 'Sardar Patel University, Vallabh Vidyanagar',
      websiteUrl: 'https://www.spuvvn.edu/',
      duration: '2020 – 2023',
      currentStatus: 'Completed',
    },
  ];

  return (
    <section id="education" className="section">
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
            <GraduationCap size={14} />
            <span>Academic Background</span>
          </div>
          <h2 className="section-title">
            Education & <span className="text-gold">Qualifications</span>
          </h2>
          <p className="section-subtitle">
            A solid academic path combining computer science fundamentals with specialized training in Artificial Intelligence.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div
          style={{
            position: 'relative',
            maxWidth: '900px',
            margin: '0 auto',
            paddingLeft: '30px',
          }}
        >
          {/* Vertical Cyan Line */}
          <div
            style={{
              position: 'absolute',
              top: '15px',
              bottom: '15px',
              left: '11px',
              width: '2px',
              background: 'linear-gradient(to bottom, var(--accent-primary) 0%, rgba(0, 212, 255, 0.2) 100%)',
            }}
          />

          {educationTimeline.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.25 }}
              style={{
                position: 'relative',
                marginBottom: idx === educationTimeline.length - 1 ? '0' : '48px',
              }}
            >
              {/* Timeline Node Dot */}
              <div
                style={{
                  position: 'absolute',
                  left: '-30px',
                  top: '24px',
                  transform: 'translateX(-50%)',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-primary)',
                  border: '3px solid var(--accent-primary)',
                  boxShadow: '0 0 15px rgba(0, 212, 255, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)' }} />
              </div>

              {/* Education Card */}
              <div className="glass-card" style={{ padding: '32px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '4px 14px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: 'var(--accent-primary-subtle)',
                      border: '1px solid var(--border-accent)',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Calendar size={14} />
                    {item.duration}
                  </span>

                  <span
                    style={{
                      fontSize: '0.8rem',
                      padding: '4px 12px',
                      borderRadius: 'var(--radius-full)',
                      backgroundColor: item.currentStatus.includes('Pursuing') ? 'rgba(39, 201, 63, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                      border: item.currentStatus.includes('Pursuing') ? '1px solid rgba(39, 201, 63, 0.3)' : '1px solid var(--border-subtle)',
                      color: item.currentStatus.includes('Pursuing') ? '#50FA7B' : 'var(--text-secondary)',
                      fontWeight: 600,
                    }}
                  >
                    {item.currentStatus}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '6px' }}>
                  {item.degree}
                </h3>
                <div
                  style={{
                    fontSize: '1rem',
                    color: 'var(--text-secondary)',
                    fontWeight: 500,
                    marginBottom: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <div>
                    {item.university ? (
                      <span>{item.institution}</span>
                    ) : item.websiteUrl ? (
                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: 'var(--accent-primary)',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'opacity 0.2s ease',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.75')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                        title="Visit official website"
                      >
                        <span>{item.institution}</span>
                        <ExternalLink size={15} />
                      </a>
                    ) : (
                      <span>{item.institution}</span>
                    )}
                  </div>

                  {item.university && (
                    <div style={{ fontSize: '0.9rem', marginTop: '2px' }}>
                      <a
                        href={item.websiteUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: 'var(--accent-primary)',
                          textDecoration: 'none',
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                        title="Visit Sardar Patel University website"
                      >
                        <span>{item.university}</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  )}
                </div>

                {item.specialization && (
                  <div
                    style={{
                      display: 'inline-block',
                      marginBottom: '16px',
                      padding: '6px 14px',
                      backgroundColor: 'rgba(255, 255, 255, 0.03)',
                      borderLeft: '3px solid var(--accent-primary)',
                      fontSize: '0.875rem',
                      color: 'var(--text-primary)',
                      fontWeight: 600,
                    }}
                  >
                    Specialization: <span style={{ color: 'var(--accent-primary)' }}>{item.specialization}</span>
                  </div>
                )}


              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
