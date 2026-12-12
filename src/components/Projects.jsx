import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const RING_REPEATS = 3;
const TOTAL_PANELS = projectsData.length * RING_REPEATS;
const ANGLE_STEP = 360 / TOTAL_PANELS;

const Projects = ({ onSelectProject, isModalOpen = false }) => {
  const [radius, setRadius] = useState(470);
  const radiusRef = useRef(470);

  const ringRef = useRef(null);
  const panelRefs = useRef([]);
  const rotationRef = useRef(0);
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

  // Continuous 60fps 3D cylinder animation loop
  useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current && !isModalOpen) {
        rotationRef.current -= dt * 16;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radiusRef.current}px) rotateX(-5deg) rotateY(${rotationRef.current}deg)`;
      }

      for (let i = 0; i < TOTAL_PANELS; i++) {
        const angleRad = ((rotationRef.current + i * ANGLE_STEP) * Math.PI) / 180;
        const frontness = Math.cos(angleRad);

        const el = panelRefs.current[i];
        if (el) {
          const isVisible = frontness > 0.05;
          const visibilityRatio = isVisible ? Math.min(1, (frontness - 0.05) / 0.55) : 0;
          el.style.opacity = visibilityRatio.toFixed(3);
          el.style.pointerEvents = frontness > 0.2 ? 'auto' : 'none';
          el.style.zIndex = String(Math.round((frontness + 1) * 50));
        }
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isModalOpen]);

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
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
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
          onMouseLeave={() => {
            isDraggingRef.current = false;
          }}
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
