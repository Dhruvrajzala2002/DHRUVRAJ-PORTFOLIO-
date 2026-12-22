import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, FileText, Mail, Phone, MapPin } from 'lucide-react';

const ResumeModal = ({ isOpen, onClose, showToast }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = './Dhruvraj_Zala_Resume.pdf';
    link.setAttribute('download', 'Dhruvraj_Zala_Resume.pdf');
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (showToast) {
      showToast('Dhruvraj Zala PDF Resume downloaded successfully!');
    }
  };

  return (
    <AnimatePresence>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card"
          style={{
            maxWidth: '750px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '36px',
            position: 'relative',
            border: '1px solid var(--border-accent)',
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>

          {/* Modal Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'var(--accent-primary-subtle)', border: '1px solid var(--border-accent)' }}>
              <FileText size={24} color="var(--accent-primary)" />
            </div>
            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Dhruvraj Zala
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                MCA Student | AI & Web Development Enthusiast
              </p>
            </div>
          </div>

          {/* Resume Body Overview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px', padding: '16px', backgroundColor: 'rgba(5,5,5,0.7)', borderRadius: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Mail size={14} color="var(--accent-primary)" />
                <span>dhruvrajsinhzala2002@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Phone size={14} color="var(--accent-primary)" />
                <span>+91-75670-12355</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <MapPin size={14} color="var(--accent-primary)" />
                <span>Gujarat, India</span>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--accent-primary)', letterSpacing: '0.08em', marginBottom: '8px' }}>
                Career Objective
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                To secure an entry-level position in the IT industry as a Software Developer, Web Developer, or AI Engineer, where I can apply my technical expertise in Artificial Intelligence and Web Development to drive innovation and solve real-world problems.
              </p>
            </div>

            <div>
              <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--accent-primary)', letterSpacing: '0.08em', marginBottom: '8px' }}>
                Education Summary
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <li style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  🎓 <strong>MCA</strong> — Parul University, Vadodara (2025–2027, Pursuing) | <em>Specialization: Artificial Intelligence</em>
                </li>
                <li style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  🎓 <strong>BCA</strong> — Natubhai V. Patel College of Pure & Applied Science, Anand (2020–2023, Completed)
                </li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--accent-primary)', letterSpacing: '0.08em', marginBottom: '8px' }}>
                Technical Skills & Projects
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Python', 'Java', 'C++', 'JavaScript', 'MySQL', 'Artificial Intelligence', 'PaperGen AI', 'FactMatch India', 'Pulse Track AI', 'EDU AI', 'Hostel Help Desk'].map((skill, sIdx) => (
                  <span key={sIdx} style={{ padding: '4px 10px', borderRadius: '6px', backgroundColor: 'rgba(255, 255, 255, 0.05)', fontSize: '0.8rem', color: 'var(--text-secondary)', border: '1px solid var(--border-subtle)' }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Download CTA */}
          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              onClick={handleDownload}
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Download size={18} />
              <span>Download Resume Document</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ResumeModal;
