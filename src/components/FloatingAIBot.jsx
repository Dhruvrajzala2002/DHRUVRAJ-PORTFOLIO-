import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, ArrowRight, Download, Send, Sparkles } from 'lucide-react';
import MagneticWrapper from './MagneticWrapper';

const MiniAnimatedRobot = () => (
  <svg
    width="34"
    height="34"
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Antenna */}
    <line x1="20" y1="6" x2="20" y2="11" stroke="#64FFDA" strokeWidth="2.2" strokeLinecap="round" />
    <motion.circle
      cx="20"
      cy="4.5"
      r="2.5"
      fill="#35CFFF"
      animate={{ opacity: [0.55, 1, 0.55], scale: [0.9, 1.15, 0.9] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    />
    {/* Ear nodes */}
    <rect x="4" y="18" width="4" height="8" rx="2" fill="#35CFFF" />
    <rect x="32" y="18" width="4" height="8" rx="2" fill="#35CFFF" />
    {/* Robot Head */}
    <rect
      x="8"
      y="11"
      width="24"
      height="21"
      rx="7"
      fill="#071526"
      stroke="#35CFFF"
      strokeWidth="2"
    />
    {/* Visor Screen */}
    <rect x="11.5" y="15.5" width="17" height="10" rx="4" fill="#030A14" />
    {/* Blinking Eyes */}
    <motion.rect
      x="14.5"
      y="18.5"
      width="3.2"
      height="4.2"
      rx="1.6"
      fill="#35CFFF"
      animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
      transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
    />
    <motion.rect
      x="22.3"
      y="18.5"
      width="3.2"
      height="4.2"
      rx="1.6"
      fill="#64FFDA"
      animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
      transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.46, 0.5, 0.54, 1] }}
    />
    {/* Mouth Line */}
    <path
      d="M16.5 28.5C18.5 29.8 21.5 29.8 23.5 28.5"
      stroke="#64FFDA"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const FloatingAIBot = ({ scrollToSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
    setHasInteracted(true);
  };

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 2500,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '12px',
      }}
    >
      {/* Speech Bubble / Dialogue Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-label="Dhruvraj AI Assistant"
            style={{
              width: '320px',
              maxWidth: 'calc(100vw - 36px)',
              backgroundColor: 'rgba(8, 18, 32, 0.95)',
              border: '1px solid var(--border-accent)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderRadius: '22px',
              padding: '20px',
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.85), 0 0 30px rgba(53, 207, 255, 0.2)',
              color: 'var(--text-primary)',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '14px',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: '12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #35CFFF 0%, #64FFDA 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 12px rgba(53, 207, 255, 0.45)',
                  }}
                >
                  <Bot size={20} color="#050D18" />
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800 }}>Dhruvraj AI Bot</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span
                      style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        backgroundColor: '#50FA7B',
                        boxShadow: '0 0 6px #50FA7B',
                      }}
                    />
                    <span style={{ fontSize: '0.725rem', color: '#50FA7B', fontWeight: 600 }}>
                      Active Assistant
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  padding: '4px',
                  display: 'flex',
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* AI Greeting Message */}
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
              Hi! I&apos;m Dhruvraj&apos;s AI assistant. He specializes in{' '}
              <strong style={{ color: 'var(--accent-primary)' }}>AI &amp; Full Stack Development</strong>. Where would you like to go?
            </p>

            {/* Quick Interactive Actions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  if (scrollToSection) scrollToSection('projects');
                  setIsOpen(false);
                }}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--accent-primary-subtle)';
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                }}
              >
                <span>Explore Featured Projects</span>
                <ArrowRight size={14} color="var(--accent-primary)" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (scrollToSection) scrollToSection('skills');
                  setIsOpen(false);
                }}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--accent-primary-subtle)';
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                }}
              >
                <span>View Technical Proficiency</span>
                <Sparkles size={14} color="var(--accent-primary)" />
              </button>

              <a
                href="https://wa.me/917567012355?text=Hi%20Dhruvraj,%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(39, 201, 63, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(39, 201, 63, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                }}
              >
                <span>Quick WhatsApp Chat</span>
                <Send size={14} color="#50FA7B" />
              </a>

              <a
                href="./Dhruvraj_Zala_Resume.pdf"
                download="Dhruvraj_Zala_Resume.pdf"
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--accent-primary-subtle)';
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                }}
              >
                <span>Download Resume</span>
                <Download size={14} color="var(--accent-primary)" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Robot Trigger with Prompt Pill & Magnetic Physics */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <AnimatePresence>
          {!hasInteracted && !isOpen && (
            <motion.button
              type="button"
              onClick={handleToggle}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
              style={{
                padding: '7px 13px',
                borderRadius: '9999px',
                background: 'rgba(9, 24, 42, 0.9)',
                border: '1px solid var(--border-accent)',
                color: 'var(--text-primary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.55)',
                whiteSpace: 'nowrap',
              }}
            >
              Ask AI Assistant
            </motion.button>
          )}
        </AnimatePresence>

        <MagneticWrapper strength={0.35}>
          <motion.button
            type="button"
            onClick={handleToggle}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
            transition={{
              y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
              rotate: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(145deg, rgba(13, 35, 60, 0.96) 0%, rgba(5, 13, 24, 0.98) 100%)',
              border: '1.5px solid rgba(53, 207, 255, 0.6)',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.7), 0 0 24px rgba(53, 207, 255, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              position: 'relative',
              color: 'var(--accent-primary)',
            }}
            aria-label={isOpen ? 'Close AI Assistant' : 'Open AI Assistant'}
            title="Dhruvraj AI Assistant"
          >
            {isOpen ? <X size={24} color="var(--accent-primary)" /> : <MiniAnimatedRobot />}

            {/* Live Status Dot */}
            <span
              style={{
                position: 'absolute',
                top: '2px',
                right: '2px',
                width: '13px',
                height: '13px',
                borderRadius: '50%',
                backgroundColor: '#50FA7B',
                border: '2px solid #050D18',
                boxShadow: '0 0 8px #50FA7B',
              }}
            />
          </motion.button>
        </MagneticWrapper>
      </div>
    </div>
  );
};

export default FloatingAIBot;
