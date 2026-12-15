import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';

const skillItems = [
  { name: 'Python', category: 'programming', level: 90, icon: '🐍', desc: 'AI/ML scripting, data structures, Pandas/NumPy & backend automation' },
  { name: 'Java', category: 'programming', level: 82, icon: '☕', desc: 'Object-oriented application development, standard libraries & core algorithms' },
  { name: 'React.js', category: 'web', level: 88, icon: '⚛️', desc: 'Component architecture, custom hooks, state management & Framer Motion animations' },
  { name: 'Node.js & Express', category: 'web', level: 82, icon: '🟢', desc: 'Backend REST API services, middleware integration & token streaming pipelines' },
  { name: 'HTML5 & CSS3', category: 'web', level: 92, icon: '🌐', desc: 'Semantic layout markup, Flexbox, CSS Grid, Glassmorphism & responsive viewports' },
  { name: 'MySQL', category: 'database', level: 85, icon: '🐬', desc: 'Relational schema design, complex joins, indexing & query optimization' },
  { name: 'Database Architecture', category: 'database', level: 82, icon: '🗄️', desc: 'Entity-relationship modeling, data normalization & relational transaction management' },
  { name: 'Artificial Intelligence', category: 'expertise', level: 88, icon: '🤖', desc: 'OpenAI API integration, token streaming, prompt design & AI assistance integration' },
  { name: 'Machine Learning', category: 'expertise', level: 84, icon: '🧠', desc: 'Scikit-Learn predictive modeling, feature engineering & meteorological data analysis' },
  { name: 'Web Development', category: 'expertise', level: 92, icon: '💻', desc: 'End-to-end software development lifecycle, UI/UX craft & backend deployment' },
];

const TOTAL_CARDS = skillItems.length;
const ANGLE_STEP = 360 / TOTAL_CARDS;

const Skills = () => {
  const [radius, setRadius] = useState(440);

  const ringRef = useRef(null);
  const cardRefs = useRef([]);
  const radiusRef = useRef(440);
  const rotationRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotationRef = useRef(0);

  useEffect(() => {
    const updateRadius = () => {
      let nextRadius = 440;
      if (window.innerWidth <= 480) {
        nextRadius = 315;
      } else if (window.innerWidth <= 768) {
        nextRadius = 365;
      }
      radiusRef.current = nextRadius;
      setRadius(nextRadius);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current) {
        rotationRef.current -= dt * 18;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radiusRef.current}px) rotateX(-5deg) rotateY(${rotationRef.current}deg)`;
      }

      for (let i = 0; i < TOTAL_CARDS; i++) {
        const angle = i * ANGLE_STEP;
        const angleRad = ((rotationRef.current + angle) * Math.PI) / 180;
        const frontness = Math.cos(angleRad);

        const el = cardRefs.current[i];
        if (el) {
          const isVisible = frontness > 0.08;
          const focusFactor = isVisible ? Math.min(1, (frontness - 0.08) / 0.85) : 0;
          const cardScale = 0.86 + 0.14 * focusFactor;
          const cardOpacity = isVisible ? 0.25 + 0.75 * focusFactor : 0;

          el.style.opacity = cardOpacity.toFixed(3);
          el.style.pointerEvents = frontness > 0.25 ? 'auto' : 'none';
          el.style.zIndex = String(Math.round((frontness + 1) * 50));
          el.style.transform = `rotateY(${angle}deg) translateZ(${radiusRef.current}px) scale(${cardScale.toFixed(3)})`;

          if (frontness > 0.94) {
            el.classList.add('is-active-slide');
          } else {
            el.classList.remove('is-active-slide');
          }
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartRotationRef.current = rotationRef.current;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    rotationRef.current = dragStartRotationRef.current + deltaX * 0.35;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '36px', textAlign: 'center' }}
        >
          <div className="section-tag" style={{ margin: '0 auto 14px' }}>
            <Layers size={14} />
            <span>Skills & Tech Stack</span>
          </div>
          <h2 className="section-title">
            Technical <span className="text-gold">Proficiency</span>
          </h2>
        </motion.div>
      </div>

      {/* 3D Carousel Stage */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="skills-carousel-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseLeave={handlePointerUp}
        aria-roledescription="carousel"
        aria-label="Technical Proficiency 3D Carousel"
      >
        <div className="skills-carousel-glow" aria-hidden="true" />

        <div ref={ringRef} className="skills-carousel-ring">
          {skillItems.map((skill, idx) => (
            <div
              key={skill.name}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="skills-carousel-card"
              style={{
                transform: `rotateY(${idx * ANGLE_STEP}deg) translateZ(${radius}px)`,
              }}
            >
              <div>
                <div className="skills-arc-card-top" style={{ marginBottom: '16px' }}>
                  <div className="skills-arc-icon" aria-hidden="true">
                    <span>{skill.icon}</span>
                  </div>
                  <span className="skills-arc-level">{skill.level}%</span>
                </div>

                <h3 className="skills-arc-title">{skill.name}</h3>
                <p className="skills-arc-desc">{skill.desc}</p>
              </div>

              <div className="skills-arc-meter" aria-label={`${skill.name} proficiency ${skill.level}%`}>
                <div className="skills-arc-meter-fill" style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
