import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = ({ scrollToSection }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: 'rgba(5, 13, 24, 0.95)',
        borderTop: '1px solid rgba(53, 207, 255, 0.15)',
        padding: '36px 0 28px',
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
          >
            DZ
          </div>

          <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            Dhruvraj Zala
          </div>

          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Building intelligent digital experiences.
          </div>

          {/* Quick Nav Links */}
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', fontSize: '0.85rem' }}>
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
            © {new Date().getFullYear()} Dhruvraj Zala. All rights reserved. &middot; Developed with React.js &amp; Three.js
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
