import React from 'react';
import { ArrowUp, ExternalLink } from 'lucide-react';

const Footer = ({ scrollToSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: 'rgba(5, 13, 24, 0.95)',
        borderTop: '1px solid rgba(53, 207, 255, 0.15)',
        padding: '40px 0 30px',
        position: 'relative',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
            textAlign: 'center',
          }}
        >
          {/* Centered DZ Monogram */}
          <div
            onClick={scrollToTop}
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(9, 24, 42, 0.9) 0%, rgba(5, 13, 24, 0.95) 100%)',
              border: '2px solid rgba(53, 207, 255, 0.6)',
              boxShadow: '0 0 20px rgba(53, 207, 255, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: 900,
              fontSize: '1rem',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            title="Back to Top"
          >
            DZ
          </div>

          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            Building Intelligent Digital Experiences
          </div>

          <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <span>by <strong style={{ color: 'var(--text-primary)' }}>Dhruvrajsinh Zala</strong></span>
            <span style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>×</span>
            <a
              href="https://design-studio-one-neon.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--accent-primary)',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '3px 12px',
                borderRadius: '8px',
                background: 'rgba(53, 207, 255, 0.08)',
                border: '1px solid rgba(53, 207, 255, 0.28)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(53, 207, 255, 0.18)';
                e.currentTarget.style.borderColor = 'var(--accent-primary)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(53, 207, 255, 0.35)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(53, 207, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(53, 207, 255, 0.28)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span>Design Studio</span>
              <ExternalLink size={14} />
            </a>
          </div>

          {/* Quick Nav Links */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.85rem', marginTop: '6px' }}>
            {['home', 'about', 'skills', 'projects', 'certifications', 'education', 'contact'].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(section);
                }}
                style={{
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  textTransform: 'capitalize',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-primary)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {section}
              </a>
            ))}
          </div>

          {/* Copyright line */}
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            © {new Date().getFullYear()} Dhruvrajsinh Zala. All rights reserved. &middot; Developed with React.js &amp; Design Studio
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
