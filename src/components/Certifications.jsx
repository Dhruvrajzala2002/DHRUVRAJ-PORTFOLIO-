import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Sparkles, ShieldCheck, Calendar, BookOpen, Layers } from 'lucide-react';

const Certifications = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragDirection, setDragDirection] = useState(0);

  const certificates = [
    {
      id: 'cert-1',
      title: 'Artificial Intelligence & Machine Learning',
      organization: 'Parul University & AI Specialization Track',
      date: '2025',
      credentialId: 'MCA-AI-2025-089',
      category: 'Artificial Intelligence',
      badge: 'Advanced Specialization',
      color: '#00D4FF',
      gradient: 'linear-gradient(135deg, rgba(0, 212, 255, 0.15) 0%, rgba(100, 255, 218, 0.05) 100%)',
      borderColor: 'rgba(0, 212, 255, 0.4)',
      iconEmoji: '🤖',
      description: 'Comprehensive specialization covering Neural Networks, Deep Learning architectures, LLM prompt engineering, OpenAI APIs integration, and intelligent automation systems.',
      skills: ['OpenAI GPT APIs', 'Deep Learning', 'Neural Networks', 'Python AI Scripting', 'Prompt Engineering'],
      highlights: [
        'Mastery in fine-tuning prompt workflows & streaming responses',
        'End-to-end integration of AI APIs with frontend interfaces',
        'Theoretical & applied knowledge of MCA AI syllabus',
      ],
      verified: true,
    },
    {
      id: 'cert-2',
      title: 'Full Stack Web Development & Modern React',
      organization: 'Professional Web Engineering Track',
      date: '2024',
      credentialId: 'FS-REACT-2024-412',
      category: 'Full Stack Engineering',
      badge: 'Certified Professional',
      color: '#64FFDA',
      gradient: 'linear-gradient(135deg, rgba(100, 255, 218, 0.15) 0%, rgba(0, 212, 255, 0.05) 100%)',
      borderColor: 'rgba(100, 255, 218, 0.4)',
      iconEmoji: '💻',
      description: 'Professional certification demonstrating proficiency in full-lifecycle web development, modular React 19 architecture, asynchronous state, REST API integration, and responsive UI.',
      skills: ['React.js (v19)', 'Node.js', 'JavaScript ES6+', 'Modern CSS3 / Glassmorphism', 'RESTful APIs'],
      highlights: [
        'Component lifecycle optimization & custom hooks design',
        'State management & asynchronous promise handling',
        'Responsive mobile-first architecture & accessibility',
      ],
      verified: true,
    },
    {
      id: 'cert-3',
      title: 'Python for Data Structures & Algorithms',
      organization: 'Core Computer Science & Programming',
      date: '2023',
      credentialId: 'PY-DSA-2023-771',
      category: 'Core Programming',
      badge: 'Distinction Certified',
      color: '#FFD21F',
      gradient: 'linear-gradient(135deg, rgba(255, 210, 31, 0.15) 0%, rgba(255, 140, 0, 0.05) 100%)',
      borderColor: 'rgba(255, 210, 31, 0.4)',
      iconEmoji: '🐍',
      description: 'Rigorous validation of Python programming, object-oriented software engineering principles, algorithmic problem solving, recursion, memory optimization, and backend scripting.',
      skills: ['Python 3', 'Object-Oriented Programming (OOP)', 'Data Structures', 'Algorithmic Optimization', 'Automation'],
      highlights: [
        'Clean, modular code design following PEP 8 standards',
        'Efficient sorting, searching & graph traversal algorithms',
        'High performance script automation & data manipulation',
      ],
      verified: true,
    },
    {
      id: 'cert-4',
      title: 'Relational Database Design & MySQL Optimization',
      organization: 'Database Systems & SQL Management',
      date: '2023',
      credentialId: 'DB-MYSQL-2023-520',
      category: 'Database Systems',
      badge: 'Verified Credential',
      color: '#38BDF8',
      gradient: 'linear-gradient(135deg, rgba(56, 189, 248, 0.15) 0%, rgba(129, 140, 248, 0.05) 100%)',
      borderColor: 'rgba(56, 189, 248, 0.4)',
      iconEmoji: '🐬',
      description: 'Specialized certification in relational database schema modeling, complex SQL multi-table joins, subqueries, normalization (1NF to 3NF), index optimization, and ACID transactions.',
      skills: ['MySQL RDBMS', 'Relational Schema Design', 'Complex SQL Queries & Joins', 'Database Indexing', 'Transactions (ACID)'],
      highlights: [
        'Normalized schema design preventing data redundancy',
        'Optimized query execution plans with indexing',
        'Foreign key constraints and data integrity maintenance',
      ],
      verified: true,
    },
  ];

  const handleNext = () => {
    setDragDirection(1);
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  const handlePrev = () => {
    setDragDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  const currentCert = certificates[currentIndex];

  return (
    <section id="certifications" className="section section-alt" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(0, 212, 255, 0.06) 0%, rgba(0, 0, 0, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '40px', textAlign: 'center' }}
        >
          <div className="section-tag" style={{ margin: '0 auto 12px' }}>
            <Award size={14} />
            <span>Credentials & Achievements</span>
          </div>
          <h2 className="section-title">
            Certifications & <span className="text-gold">Accreditations</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto', maxWidth: '650px' }}>
            Swipe or use controls to browse verified certifications across Artificial Intelligence, Full-Stack development, and Core Programming.
          </p>
        </motion.div>

        {/* Swipe Card Deck Area */}
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto',
            position: 'relative',
            minHeight: '440px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Main Card Viewport */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              minHeight: '400px',
              perspective: '1200px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Background Peek Card (Next card shadow effect) */}
            <div
              style={{
                position: 'absolute',
                top: '16px',
                width: '92%',
                height: '100%',
                backgroundColor: 'rgba(13, 13, 13, 0.6)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '24px',
                transform: 'scale(0.95)',
                zIndex: 1,
                pointerEvents: 'none',
                filter: 'blur(2px)',
                opacity: 0.5,
              }}
            />

            {/* Active Swipeable Card with Framer Motion Drag */}
            <AnimatePresence mode="wait" custom={dragDirection}>
              <motion.div
                key={currentCert.id}
                custom={dragDirection}
                initial={{ opacity: 0, x: dragDirection * 80, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -dragDirection * 80, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipeThreshold = 50;
                  if (offset.x < -swipeThreshold || velocity.x < -300) {
                    handleNext();
                  } else if (offset.x > swipeThreshold || velocity.x > 300) {
                    handlePrev();
                  }
                }}
                className="glass-card cert-swipe-card"
                style={{
                  position: 'relative',
                  width: '100%',
                  background: 'rgba(10, 10, 12, 0.92)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: `1px solid ${currentCert.borderColor}`,
                  borderRadius: '24px',
                  padding: '36px',
                  boxShadow: `0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px ${currentCert.color}22`,
                  zIndex: 2,
                  cursor: 'grab',
                  userSelect: 'none',
                  touchAction: 'pan-y',
                }}
                whileTap={{ cursor: 'grabbing' }}
              >
                {/* Top Header Strip */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '12px',
                    marginBottom: '20px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        fontSize: '1.8rem',
                        width: '48px',
                        height: '48px',
                        borderRadius: '14px',
                        background: currentCert.gradient,
                        border: `1px solid ${currentCert.borderColor}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 15px ${currentCert.color}33`,
                      }}
                    >
                      {currentCert.iconEmoji}
                    </div>
                    <div>
                      <div
                        style={{
                          fontSize: '0.78rem',
                          color: currentCert.color,
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '1px',
                        }}
                      >
                        {currentCert.category}
                      </div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span>{currentCert.organization}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        padding: '5px 12px',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        backgroundColor: `${currentCert.color}15`,
                        color: currentCert.color,
                        border: `1px solid ${currentCert.color}44`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <ShieldCheck size={13} />
                      {currentCert.badge}
                    </span>
                    <span
                      style={{
                        padding: '5px 10px',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        color: 'var(--text-secondary)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      {currentCert.date}
                    </span>
                  </div>
                </div>

                {/* Certificate Title */}
                <h3
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    marginBottom: '14px',
                    lineHeight: 1.3,
                  }}
                >
                  {currentCert.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.94rem',
                    lineHeight: 1.6,
                    marginBottom: '22px',
                  }}
                >
                  {currentCert.description}
                </p>

                {/* Key Highlights */}
                <div style={{ marginBottom: '22px' }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Key Competencies Verified:
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px' }}>
                    {currentCert.highlights.map((h, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={14} color={currentCert.color} style={{ flexShrink: 0 }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                  {currentCert.skills.map((skill, index) => (
                    <span
                      key={index}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '8px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                        color: 'var(--text-primary)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Card Footer: Credential ID & Swipe Hint */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingTop: '16px',
                    borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>ID: {currentCert.credentialId}</span>
                    <span>•</span>
                    <span style={{ color: '#64FFDA', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={12} /> Verified
                    </span>
                  </div>

                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span>👈 Swipe or drag card 👉</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls & Pagination */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              maxWidth: '500px',
              marginTop: '28px',
              gap: '16px',
            }}
          >
            {/* Prev Button */}
            <button
              onClick={handlePrev}
              aria-label="Previous certificate"
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: 'rgba(15, 15, 20, 0.9)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
                e.currentTarget.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <ChevronLeft size={22} />
            </button>

            {/* Pagination Dots */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {certificates.map((cert, index) => {
                const isActive = index === currentIndex;
                return (
                  <button
                    key={cert.id}
                    onClick={() => {
                      setDragDirection(index > currentIndex ? 1 : -1);
                      setCurrentIndex(index);
                    }}
                    aria-label={`Go to certificate ${index + 1}`}
                    style={{
                      width: isActive ? '28px' : '8px',
                      height: '8px',
                      borderRadius: '9999px',
                      backgroundColor: isActive ? currentCert.color : 'rgba(255, 255, 255, 0.15)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      boxShadow: isActive ? `0 0 10px ${currentCert.color}` : 'none',
                    }}
                  />
                );
              })}
            </div>

            {/* Counter Text (01 / 04) */}
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
              <span style={{ color: currentCert.color }}>0{currentIndex + 1}</span> / 0{certificates.length}
            </div>

            {/* Next Button */}
            <button
              onClick={handleNext}
              aria-label="Next certificate"
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: 'rgba(15, 15, 20, 0.9)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
                e.currentTarget.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .cert-swipe-card {
            padding: 24px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
