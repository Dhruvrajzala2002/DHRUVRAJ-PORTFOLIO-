import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Reusable AI Particle component
const RobotParticles = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const activeParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 4,
      color: Math.random() > 0.5 ? '#00f2fe' : '#ff69b4',
    }));
    setParticles(activeParticles);
  }, []);

  return (
    <div
      style={{
        position: 'absolute',
        width: '120%',
        height: '120%',
        top: '-10%',
        left: '-10%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: '110%', x: `${p.left}%`, opacity: 0 }}
          animate={{
            y: '-10%',
            opacity: [0, 0.7, 0.7, 0],
            x: [`${p.left}%`, `${p.left + (Math.random() * 16 - 8)}%`],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            width: `${p.size}px`,
            height: `${p.size}px`,
            borderRadius: '50%',
            backgroundColor: p.color,
            boxShadow: `0 0 10px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
};

const AnimatedAIRobot = () => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Monitor media query for reduced motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Motion values for mouse movement
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs for smoothing mouse movement
  const mouseXSpring = useSpring(x, { stiffness: 120, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 120, damping: 25 });

  // Map mouse coordinate to 3D rotation angles (-8 to 8 degrees on hover, reduced on normal)
  const maxRotation = isHovered ? 12 : 8;
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [maxRotation, -maxRotation]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-maxRotation, maxRotation]);

  const handleMouseMove = (event) => {
    // Disable parallax on mobile/tablet or when prefers-reduced-motion is active
    if (!containerRef.current || window.innerWidth < 1024 || prefersReducedMotion) return;

    const rect = containerRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Normalize coordinates relative to card center (-0.5 to 0.5)
    const relativeX = (event.clientX - rect.left) / width - 0.5;
    const relativeY = (event.clientY - rect.top) / height - 0.5;

    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '420px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* 1. Page Load Animation */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, x: 30 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center' }}
      >
        {/* 2. Floating Animation */}
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, -12, 0] }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ width: '100%', display: 'flex', justifyContent: 'center', position: 'relative' }}
        >
          {/* Circular HUD/Radar Background Lines */}
          <div
            style={{
              position: 'absolute',
              width: '130%',
              height: '130%',
              top: '-15%',
              left: '-15%',
              zIndex: 0,
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '90%',
                height: '90%',
                borderRadius: '50%',
                border: '1.5px dashed rgba(255, 105, 180, 0.15)',
                boxShadow: '0 0 30px rgba(255, 105, 180, 0.03)',
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '75%',
                height: '75%',
                borderRadius: '50%',
                border: '1px dashed rgba(0, 242, 254, 0.2)',
                borderTopColor: 'transparent',
                borderBottomColor: 'transparent',
                boxShadow: '0 0 40px rgba(0, 242, 254, 0.05)',
              }}
            />
            <motion.div
              animate={{ rotate: 180 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '60%',
                height: '60%',
                borderRadius: '50%',
                border: '1px dotted rgba(255, 255, 255, 0.06)',
              }}
            />
          </div>

          {/* Particles overlaying the space */}
          <RobotParticles />

          {/* Interactive Card Container */}
          <motion.div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
              width: '100%',
              aspectRatio: '1 / 1.15',
              borderRadius: '32px',
              cursor: 'pointer',
              perspective: '1000px', // enabling 3D space
              transformStyle: 'preserve-3d',
              position: 'relative',
              zIndex: 3,
            }}
          >
            {/* 3D Tilt Wrapper */}
            <motion.div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '32px',
                rotateX: prefersReducedMotion ? 0 : rotateX,
                rotateY: prefersReducedMotion ? 0 : rotateY,
                transformStyle: 'preserve-3d',
                position: 'relative',
              }}
              animate={{
                scale: isHovered ? 1.04 : 1.0,
                boxShadow: isHovered
                  ? '0 0 50px rgba(0, 242, 254, 0.25), 0 0 70px rgba(255, 105, 180, 0.25)'
                  : '0 0 35px rgba(0, 242, 254, 0.12), 0 0 50px rgba(255, 105, 180, 0.12)',
              }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              {/* Inner card with background styling */}
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '32px',
                  border: '1.5px solid rgba(0, 242, 254, 0.25)',
                  backgroundColor: '#050505',
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {/* Robot Image */}
                <motion.img
                  src="/cyber-robot.webp"
                  alt="Futuristic AI Robot"
                  style={{
                    width: '105%',
                    height: '105%',
                    objectFit: 'cover',
                    transform: 'translateZ(10px)', // pop image in 3D
                  }}
                />

                {/* Subtle Light Sweep overlay */}
                <motion.div
                  animate={{
                    left: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: 'easeInOut',
                  }}
                  style={{
                    position: 'absolute',
                    top: 0,
                    width: '50%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(0, 242, 254, 0.15), rgba(255, 105, 180, 0.1), transparent)',
                    transform: 'skewX(-25deg)',
                    pointerEvents: 'none',
                    zIndex: 4,
                  }}
                />

                {/* Cyber tech grid aesthetic corners */}
                <div style={{ position: 'absolute', top: '15px', left: '15px', width: '16px', height: '16px', borderLeft: '2px solid #ff69b4', borderTop: '2px solid #ff69b4', transform: 'translateZ(20px)' }} />
                <div style={{ position: 'absolute', top: '15px', right: '15px', width: '16px', height: '16px', borderRight: '2px solid #00f2fe', borderTop: '2px solid #00f2fe', transform: 'translateZ(20px)' }} />
                <div style={{ position: 'absolute', bottom: '15px', left: '15px', width: '16px', height: '16px', borderLeft: '2px solid #00f2fe', borderBottom: '2px solid #00f2fe', transform: 'translateZ(20px)' }} />
                <div style={{ position: 'absolute', bottom: '15px', right: '15px', width: '16px', height: '16px', borderRight: '2px solid #ff69b4', borderBottom: '2px solid #ff69b4', transform: 'translateZ(20px)' }} />
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Shadow Underneath */}
          <motion.div
            animate={prefersReducedMotion ? {} : {
              scale: [0.95, 1.05, 0.95],
              opacity: [0.4, 0.6, 0.4]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              position: 'absolute',
              bottom: '-25px',
              width: '70%',
              height: '12px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0, 242, 254, 0.25) 0%, rgba(255, 105, 180, 0.1) 40%, rgba(0,0,0,0) 80%)',
              filter: 'blur(4px)',
              zIndex: 1,
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AnimatedAIRobot;
