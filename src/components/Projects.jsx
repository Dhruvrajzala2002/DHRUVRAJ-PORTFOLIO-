import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const RING_REPEATS = 3;
const TOTAL_PANELS = projectsData.length * RING_REPEATS;
const ANGLE_STEP = 360 / TOTAL_PANELS;

const Projects = ({ onSelectProject, isModalOpen = false }) => {
  const [radius, setRadius] = useState(470);

  const ringRef = useRef(null);
  const panelRefs = useRef([]);
  const radiusRef = useRef(470);
  const rotationRef = useRef(0);
  const targetRotationRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartRotationRef = useRef(0);
  const dragMovedRef = useRef(false);

  // Build 9 panels around the 360° cylinder (3 full cycles of the 3 projects)
  const ringItems = useMemo(
    () =>
      Array.from({ length: TOTAL_PANELS }, (_, panelIdx) => ({
        panelIdx,
        project: projectsData[panelIdx % projectsData.length],
        angle: panelIdx * ANGLE_STEP,
      })),
    []
  );

  // Responsive cylinder radius matching card widths in index.css
  useEffect(() => {
    const updateRadius = () => {
      let nextRadius = 470;
      if (window.innerWidth <= 480) {
        nextRadius = 305;
      } else if (window.innerWidth <= 768) {
        nextRadius = 375;
      }
      radiusRef.current = nextRadius;
      setRadius(nextRadius);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // Auto-advance carousel step every 2.2s (snappy carousel glide from card to card)
  useEffect(() => {
    if (isModalOpen) return undefined;

    const advanceStep = () => {
      if (isDraggingRef.current) return;
      targetRotationRef.current -= ANGLE_STEP;
    };

    const initialTimer = setTimeout(advanceStep, 1200);
    const interval = setInterval(advanceStep, 2400);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [isModalOpen]);

  // 60fps eased 3D carousel render loop
  useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current) {
        const ease = 1 - Math.exp(-dt * 5.8);
        const diff = targetRotationRef.current - rotationRef.current;
        if (Math.abs(diff) < 0.02) {
          rotationRef.current = targetRotationRef.current;
        } else {
          rotationRef.current += diff * ease;
        }
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radiusRef.current}px) rotateX(-6deg) rotateY(${rotationRef.current}deg)`;
      }

      for (let i = 0; i < TOTAL_PANELS; i++) {
        const item = ringItems[i];
        const angleRad = ((rotationRef.current + i * ANGLE_STEP) * Math.PI) / 180;
        const frontness = Math.cos(angleRad);

        const el = panelRefs.current[i];
        if (el) {
          const isVisible = frontness > 0.05;
          const focusFactor = isVisible ? Math.min(1, (frontness - 0.05) / 0.85) : 0;
          const cardScale = 0.88 + 0.12 * focusFactor;
          const cardOpacity = isVisible ? 0.35 + 0.65 * focusFactor : 0;

          el.style.opacity = cardOpacity.toFixed(3);
          el.style.pointerEvents = frontness > 0.25 ? 'auto' : 'none';
          el.style.zIndex = String(Math.round((frontness + 1) * 50));
          el.style.transform = `rotateY(${item.angle}deg) translateZ(${radiusRef.current}px) scale(${cardScale.toFixed(3)})`;

          if (frontness > 0.92) {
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
  }, [ringItems]);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartRotationRef.current = rotationRef.current;
    dragMovedRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      dragMovedRef.current = true;
    }
    rotationRef.current = dragStartRotationRef.current + deltaX * 0.35;
    targetRotationRef.current = rotationRef.current;
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    // Snap cleanly to the nearest carousel slide
    targetRotationRef.current = Math.round(rotationRef.current / ANGLE_STEP) * ANGLE_STEP;
  };

  const handleCardClick = (project) => {
    if (dragMovedRef.current) return;
    if (onSelectProject) {
      onSelectProject(project);
    }
  };

  return (
    <section id="projects" className="section" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '28px', maxWidth: '1080px', marginInline: 'auto' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <div className="section-tag" style={{ marginBottom: '8px' }}>
                <FolderGit2 size={14} color="#35CFFF" />
                <span>Featured Work</span>
              </div>
              <h2 className="section-title">
                Featured <span style={{ color: 'var(--accent-primary)' }}>Projects</span>
              </h2>
            </div>

            <a
              href="https://github.com/Dhruvrajzala2002?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'var(--accent-primary)',
                fontSize: '0.92rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>View All Repositories</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* 3D Cylindrical Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="projects-carousel-wrapper"
          onMouseLeave={handlePointerUp}
          aria-roledescription="carousel"
          aria-label="Featured Projects 3D Carousel"
        >
          <div
            className="cylinder-stage"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div className="cylinder-floor-glow" aria-hidden="true" />

            <div ref={ringRef} className="cylinder-ring">
              {ringItems.map(({ panelIdx, project, angle }) => (
                <button
                  key={panelIdx}
                  ref={(el) => {
                    panelRefs.current[panelIdx] = el;
                  }}
                  type="button"
                  className="cylinder-card"
                  style={{
                    '--project-accent': project.accentColor,
                    transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  }}
                  onClick={() => handleCardClick(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — Dhruvraj Zala project preview`}
                    className="cylinder-card-img"
                    decoding="async"
                    draggable={false}
                  />
                  <div className="cylinder-card-overlay">
                    <span className="cylinder-card-number">{project.number}</span>
                    <h3 className="cylinder-card-title">{project.title}</h3>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
