import React, { useEffect, useRef } from 'react';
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

const Skills = () => {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const scrollOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    let frameId = null;
    let isVisible = true;
    let stageWidth = stageEl.clientWidth || window.innerWidth;
    let pitch = window.innerWidth <= 480 ? 172 : window.innerWidth <= 768 ? 198 : 236;
    let lastTime = performance.now();
    const prevZ = new Array(skillItems.length).fill('');
    const prevOp = new Array(skillItems.length).fill('');

    const updateMetrics = () => {
      stageWidth = stageEl.clientWidth || window.innerWidth;
      pitch = window.innerWidth <= 480 ? 172 : window.innerWidth <= 768 ? 198 : 236;
    };

    const resizeObserver = new ResizeObserver(updateMetrics);
    resizeObserver.observe(stageEl);

    const tick = (now) => {
      if (!isVisible || document.hidden) {
        frameId = null;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current) {
        scrollOffsetRef.current += dt * 56;
      }

      const halfSpan = Math.max(stageWidth * 0.52, 260);
      const totalWidth = skillItems.length * pitch;

      for (let i = 0; i < skillItems.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let x = ((i * pitch - scrollOffsetRef.current) % totalWidth + totalWidth) % totalWidth;
        if (x > totalWidth / 2) {
          x -= totalWidth;
        }

        const t = Math.max(-1.35, Math.min(1.35, x / halfSpan));
        const tSq = t * t;
        const rotateY = -t * 28;
        const translateZ = -90 + 135 * tSq;
        const scale = 0.85 + 0.21 * tSq;
        const edgeFade = Math.abs(x) > halfSpan * 1.18 ? Math.max(0, 1 - (Math.abs(x) - halfSpan * 1.18) / 140) : 1;

        el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

        const nextZ = String(Math.round(10 + tSq * 40));
        if (prevZ[i] !== nextZ) {
          prevZ[i] = nextZ;
          el.style.zIndex = nextZ;
        }

        const nextOp = edgeFade === 1 ? '1' : edgeFade.toFixed(2);
        if (prevOp[i] !== nextOp) {
          prevOp[i] = nextOp;
          el.style.opacity = nextOp;
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (frameId === null && isVisible && !document.hidden) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(tick);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (frameId !== null) {
          cancelAnimationFrame(frameId);
          frameId = null;
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(stageEl);

    const handleVisibilityChange = () => {
      if (!document.hidden && isVisible) {
        startLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();
    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = scrollOffsetRef.current;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    scrollOffsetRef.current = dragStartOffsetRef.current - deltaX;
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
            <span>Skills &amp; Tech Stack</span>
          </div>
          <h2 className="section-title">
            Technical <span className="text-gold">Proficiency</span>
          </h2>
        </motion.div>
      </div>

      {/* Full-Width 3D Concave Curved Gallery */}
      <motion.div
        ref={stageRef}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="skills-arc-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseLeave={handlePointerUp}
        aria-label="Technical Proficiency 3D Gallery"
      >
        <div className="skills-arc-track">
          {skillItems.map((skill, idx) => (
            <div
              key={skill.name}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="skills-arc-card"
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
