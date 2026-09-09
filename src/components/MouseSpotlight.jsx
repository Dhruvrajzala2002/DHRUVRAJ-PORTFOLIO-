import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const MouseSpotlight = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Smooth spring physics for fluid torch spotlight tracking
  const springX = useSpring(-500, { stiffness: 220, damping: 28 });
  const springY = useSpring(-500, { stiffness: 220, damping: 28 });

  useEffect(() => {
    // Disable on touch screens to optimize performance and prevent stuck glows
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isTouch);
    if (isTouch) return;

    const handleMouseMove = (e) => {
      springX.set(e.clientX);
      springY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [springX, springY, isVisible]);

  if (isTouchDevice) return null;

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        width: '650px',
        height: '650px',
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(0, 212, 255, 0.075) 0%, rgba(100, 255, 218, 0.025) 45%, rgba(0, 0, 0, 0) 70%)',
        pointerEvents: 'none',
        zIndex: 9998,
        opacity: isVisible ? 1 : 0,
        transition: 'opacity 0.4s ease',
      }}
    />
  );
};

export default MouseSpotlight;
