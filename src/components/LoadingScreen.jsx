import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const statuses = [
    'CONNECTING TO NEURAL PORTFOLIO...',
    'INITIALIZING AI CORE ENGINE...',
    'LOADING GRAPHICS & 3D MATRIX...',
    'OPTIMIZING COGNITIVE INTERFACE...',
    'PORTFOLIO ONLINE. READY.'
  ];

  useEffect(() => {
    // Progress counter animation
    const duration = 2800; // 2.8 seconds loading
    const intervalTime = 30;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    // Status text cycle
    const statusTimer = setInterval(() => {
      setStatusIndex((prev) => {
        if (prev < statuses.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, duration / statuses.length);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        if (onComplete) onComplete();
      }, 600); // Small delay for smooth exit transition
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#050505',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background Tech Grids & Glows */}
      <div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, rgba(5, 5, 5, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '30px',
          maxWidth: '400px',
          width: '90%',
        }}
      >
        {/* Robot Image Container with Laser Scan Animation */}
        <div
          style={{
            position: 'relative',
            width: '240px',
            height: '320px',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 0 50px rgba(0, 242, 254, 0.15), inset 0 0 20px rgba(0, 242, 254, 0.05)',
            border: '1px solid rgba(0, 242, 254, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Thinking Robot Image */}
          <motion.img
            src="/cyber-robot.jpg"
            alt="Thinking AI Loader"
            initial={{ scale: 1.45, opacity: 0 }}
            animate={{ scale: 1.35, opacity: 0.9 }}
            transition={{ duration: 1.5 }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />

          {/* Scanning Laser Line */}
          <motion.div
            animate={{ 
              top: ['0%', '100%', '0%'],
              opacity: [0.4, 1, 0.4]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: 'easeInOut' 
            }}
            style={{
              position: 'absolute',
              left: 0,
              width: '100%',
              height: '3px',
              background: 'linear-gradient(90deg, transparent, #00f2fe, #4facfe, transparent)',
              boxShadow: '0 0 10px #00f2fe, 0 0 20px #4facfe',
              zIndex: 3,
            }}
          />

          {/* Sci-Fi Corners overlay */}
          <div style={{ position: 'absolute', top: '10px', left: '10px', width: '12px', height: '12px', borderLeft: '2px solid #00f2fe', borderTop: '2px solid #00f2fe' }} />
          <div style={{ position: 'absolute', top: '10px', right: '10px', width: '12px', height: '12px', borderRight: '2px solid #00f2fe', borderTop: '2px solid #00f2fe' }} />
          <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '12px', height: '12px', borderLeft: '2px solid #00f2fe', borderBottom: '2px solid #00f2fe' }} />
          <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '12px', height: '12px', borderRight: '2px solid #00f2fe', borderBottom: '2px solid #00f2fe' }} />
        </div>

        {/* Loading Progress Text */}
        <div style={{ width: '100%', textAlign: 'center' }}>
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '2rem',
              fontWeight: 800,
              color: '#FFFFFF',
              textShadow: '0 0 15px rgba(0, 242, 254, 0.4)',
              marginBottom: '4px',
            }}
          >
            {Math.round(progress)}%
          </div>

          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.75rem',
              letterSpacing: '2px',
              color: '#00D4FF',
              fontWeight: 500,
              height: '18px',
              textTransform: 'uppercase',
            }}
          >
            {statuses[statusIndex]}
          </div>
        </div>

        {/* Tech Loading Bar */}
        <div
          style={{
            width: '100%',
            height: '4px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '9999px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <motion.div
            style={{
              height: '100%',
              background: 'linear-gradient(90deg, #00f2fe, #4facfe)',
              boxShadow: '0 0 10px #00f2fe',
              width: `${progress}%`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
