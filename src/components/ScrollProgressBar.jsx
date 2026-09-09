import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        background: 'linear-gradient(90deg, #00D4FF 0%, #64FFDA 50%, #38BDF8 100%)',
        transformOrigin: '0%',
        scaleX,
        zIndex: 9999,
        boxShadow: '0 0 12px rgba(0, 212, 255, 0.8), 0 0 20px rgba(100, 255, 218, 0.4)',
        pointerEvents: 'none',
      }}
    />
  );
};

export default ScrollProgressBar;
