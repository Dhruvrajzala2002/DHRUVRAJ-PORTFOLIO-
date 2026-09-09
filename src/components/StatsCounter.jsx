import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FolderGit2, Cpu, CheckCircle2, Zap, Clock, Sparkles } from 'lucide-react';

const CounterItem = ({ icon, target, suffix = '', prefix = '', label, subtitle, duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView || typeof target !== 'number') return;

    let start = 0;
    const end = target;
    const stepTime = Math.abs(Math.floor((duration * 1000) / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4, borderColor: 'var(--border-accent)' }}
      className="glass-card"
      style={{
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        borderRadius: '20px',
        border: '1px solid var(--border-subtle)',
        background: 'rgba(15, 15, 15, 0.65)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div
        style={{
          width: '46px',
          height: '46px',
          borderRadius: '14px',
          backgroundColor: 'var(--accent-primary-subtle)',
          border: '1px solid var(--border-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {icon}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: '1.6rem',
            fontWeight: 800,
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-mono)',
            lineHeight: 1.1,
            display: 'flex',
            alignItems: 'center',
            gap: '2px',
          }}
        >
          <span className="text-gradient-gold">
            {prefix}
            {typeof target === 'number' ? count : target}
            {suffix}
          </span>
        </div>
        <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: '2px' }}>
          {label}
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {subtitle}
        </div>
      </div>
    </motion.div>
  );
};

const StatsCounter = () => {
  const stats = [
    {
      icon: <FolderGit2 size={22} color="var(--accent-primary)" />,
      target: 5,
      suffix: '+',
      label: 'Projects Built',
      subtitle: 'AI & Web Applications',
    },
    {
      icon: <Cpu size={22} color="#38BDF8" />,
      target: 'MCA',
      suffix: ' (AI)',
      label: 'Specialization',
      subtitle: 'Parul University',
    },
    {
      icon: <Zap size={22} color="#64FFDA" />,
      target: 100,
      suffix: '%',
      label: 'Modern Responsive UI',
      subtitle: 'Fast, Glassmorphic',
    },
    {
      icon: <Clock size={22} color="var(--accent-primary)" />,
      target: 24,
      prefix: '<',
      suffix: 'h',
      label: 'Fast Turnaround',
      subtitle: 'Direct WhatsApp & Email',
    },
  ];

  return (
    <div className="container" style={{ marginTop: '-30px', marginBottom: '40px', position: 'relative', zIndex: 10 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '18px',
        }}
      >
        {stats.map((item, idx) => (
          <CounterItem key={idx} {...item} />
        ))}
      </div>
    </div>
  );
};

export default StatsCounter;
