import React from 'react';
import { ArrowUp, Mail, Code2, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Footer = ({ scrollToSection }) => {
  return (
    <footer
      style={{
        backgroundColor: '#030303',
        borderTop: '1px solid var(--border-subtle)',
        padding: '30px 0',
        position: 'relative',
      }}
    >
      <div className="container">
        {/* Bottom Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            © 2026 <span style={{ color: 'var(--accent-primary)', fontWeight: 600 }}>Dhruvraj Zala</span> &middot; This website is designed &amp; developed by <a href="https://design-studio-one-neon.vercel.app" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-primary)', textDecoration: 'underline', fontWeight: 600 }}>Design Studio</a> using React.js + Vite.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
