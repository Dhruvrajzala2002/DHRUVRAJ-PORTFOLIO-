import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MessageSquare, Code, Cpu, Sparkles, Terminal, CheckCircle2, ShieldCheck, FileText, Box, Brain, Database } from 'lucide-react';
import { GithubIcon } from './Icons';
import MagneticWrapper from './MagneticWrapper';

const Hero = ({ scrollToSection, onOpenResumeModal }) => {
  return (
    <section
      id="home"
      className="section bg-grid-pattern"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: 'calc(var(--nav-height) + 40px)',
        paddingBottom: '80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Subtle Radial Glow */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0, 212, 255, 0.08) 0%, rgba(5, 5, 5, 0) 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(255, 255, 255, 0.03) 0%, rgba(5, 5, 5, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '50px',
            alignItems: 'center',
          }}
        >
          {/* Left Column: Text & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Main Greeting */}
            <h2
              style={{
                fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                letterSpacing: '-0.01em',
              }}
            >
              Hi, I'm Dhruvraj Zala
            </h2>

            {/* Title Banner */}
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                marginBottom: '24px',
              }}
            >
              <span className="text-gradient">AI & </span>
              <span className="text-gradient-gold">Full Stack Developer</span>
            </h1>

            {/* Description */}
            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '36px',
                maxWidth: '600px',
              }}
            >
              Master of Computer Applications (MCA) student at Parul University specializing in Artificial Intelligence. I design and engineer scalable web applications embedded with intelligent Machine Learning capabilities.
            </p>

            {/* Action Buttons with Magnetic Micro-Interactions */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '40px' }}>
              <MagneticWrapper strength={0.25}>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="btn btn-primary btn-lg"
                >
                  <span>View My Work</span>
                  <ArrowRight size={20} />
                </button>
              </MagneticWrapper>

              <MagneticWrapper strength={0.25}>
                <a
                  href="/Dhruvraj_Zala_Resume.pdf"
                  download="Dhruvraj_Zala_Resume.pdf"
                  className="btn btn-secondary btn-lg"
                  style={{ textDecoration: 'none' }}
                >
                  <Download size={20} color="var(--accent-primary)" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.25}>
                <a
                  href="https://github.com/Dhruvrajzala2002"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-lg"
                  style={{ textDecoration: 'none' }}
                  title="Visit GitHub Profile (https://github.com/Dhruvrajzala2002)"
                >
                  <GithubIcon size={20} />
                  <span>GitHub</span>
                </a>
              </MagneticWrapper>
            </div>

          </motion.div>

          {/* Right Column: Visual Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {/* Frosted Liquid Glass Card with Cyberpunk Accents */}
            <div
              className="glass-card hero-portrait-card"
              style={{
                width: '100%',
                maxWidth: '460px',
                borderRadius: '32px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'visible',
              }}
            >
              {/* Rotating Cyberpunk Laser Glow Frame */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1 / 1.12',
                  borderRadius: '26px',
                  padding: '3px',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 212, 255, 0.25)',
                }}
              >
                {/* 360-deg Continuous Rotating Conic Laser Beam */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    top: '-75%',
                    left: '-75%',
                    width: '250%',
                    height: '250%',
                    background: 'conic-gradient(from 0deg, transparent 0deg, transparent 240deg, var(--accent-primary) 310deg, var(--accent-soft) 360deg)',
                    zIndex: 1,
                  }}
                />

                {/* Inner Image Container */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '23px',
                    overflow: 'hidden',
                    zIndex: 2,
                    backgroundColor: '#0D0D0D',
                  }}
                >
                  <img
                    src="/dhruvraj-profile.jpg"
                    alt="Dhruvraj Zala"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                    }}
                  />
                </div>
              </div>

              {/* Floating Badge 1: Top-Right (AI Specialist) */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 2, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: '-12px',
                  right: '-12px',
                  backgroundColor: 'rgba(10, 8, 22, 0.9)',
                  border: '1px solid rgba(0, 242, 254, 0.45)',
                  backdropFilter: 'blur(16px)',
                  borderRadius: '9999px',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(0, 242, 254, 0.25)',
                  zIndex: 4,
                }}
              >
                <Cpu size={16} color="#38BDF8" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>AI Specialist</span>
              </motion.div>

              {/* Floating Badge 2: Top-Left (AI & ML) */}
              <motion.div
                animate={{ y: [0, 8, 0], x: [0, -2, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                style={{
                  position: 'absolute',
                  top: '18%',
                  left: '-20px',
                  backgroundColor: 'rgba(10, 8, 22, 0.9)',
                  border: '1px solid rgba(0, 212, 255, 0.4)',
                  backdropFilter: 'blur(16px)',
                  borderRadius: '9999px',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(0, 212, 255, 0.25)',
                  zIndex: 4,
                }}
              >
                <Brain size={16} color="var(--accent-primary)" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>AI & ML Models</span>
              </motion.div>

              {/* Floating Badge 3: Bottom-Left (Full Stack Web) */}
              <motion.div
                animate={{ y: [0, -7, 0], x: [0, -3, 0] }}
                transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                style={{
                  position: 'absolute',
                  bottom: '12%',
                  left: '-16px',
                  backgroundColor: 'rgba(10, 8, 22, 0.9)',
                  border: '1px solid rgba(100, 255, 218, 0.4)',
                  backdropFilter: 'blur(16px)',
                  borderRadius: '9999px',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(100, 255, 218, 0.25)',
                  zIndex: 4,
                }}
              >
                <Code size={16} color="#64FFDA" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>Full Stack Web</span>
              </motion.div>

              {/* Floating Badge 4: Bottom-Right (MySQL & Python) */}
              <motion.div
                animate={{ y: [0, 7, 0], x: [0, 3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
                style={{
                  position: 'absolute',
                  bottom: '-12px',
                  right: '-10px',
                  backgroundColor: 'rgba(10, 8, 22, 0.9)',
                  border: '1px solid rgba(0, 212, 255, 0.4)',
                  backdropFilter: 'blur(16px)',
                  borderRadius: '9999px',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(0, 212, 255, 0.25)',
                  zIndex: 4,
                }}
              >
                <Database size={16} color="var(--accent-primary)" />
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>MySQL & Python</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
        @media (max-width: 540px) {
          .hero-portrait-card {
            padding: 16px !important;
          }
        }
        @media (max-width: 480px) {
          .hero-buttons {
            flex-direction: column;
          }
          .hero-buttons .btn {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
