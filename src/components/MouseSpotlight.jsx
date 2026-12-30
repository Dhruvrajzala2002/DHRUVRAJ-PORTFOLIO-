import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const MouseSpotlight = () => {
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const rawX = useMotionValue(-500);
  const rawY = useMotionValue(-500);
  const opacity = useMotionValue(0);

  // Smooth spring physics strictly on compositor transforms
  const springX = useSpring(rawX, { stiffness: 260, damping: 32, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 260, damping: 32, mass: 0.5 });

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isTouch);
    if (isTouch) return undefined;

    const handleMouseMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (opacity.get() === 0) opacity.set(1);
    };

    const handleMouseLeave = () => opacity.set(0);
    const handleMouseEnter = () => opacity.set(1);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [rawX, rawY, opacity]);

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
        width: '540px',
        height: '540px',
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(0, 212, 255, 0.07) 0%, rgba(100, 255, 218, 0.02) 45%, rgba(0, 0, 0, 0) 70%)',
        pointerEvents: 'none',
        zIndex: 9998,
        opacity,
        willChange: 'transform, opacity',
      }}
    />
  );
};

export default MouseSpotlight;
