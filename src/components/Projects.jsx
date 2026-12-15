import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const arcItems = [...projectsData, ...projectsData];

const Projects = ({ onSelectProject, isModalOpen = false }) => {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const scrollOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const dragMovedRef = useRef(false);

  useEffect(() => {
    let frameId;
    let lastTime = performance.now();

    const getPitch = () => {
      if (window.innerWidth <= 480) return 196;
      if (window.innerWidth <= 768) return 228;
      return 268;
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isDraggingRef.current && !isModalOpen) {
        scrollOffsetRef.current += dt * 72;
      }

      const stageWidth = stageRef.current ? stageRef.current.clientWidth : window.innerWidth;
      const halfSpan = Math.max(stageWidth * 0.52, 260);
      const pitch = getPitch();
      const totalWidth = arcItems.length * pitch;

      for (let i = 0; i < arcItems.length; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let x = ((i * pitch - scrollOffsetRef.current) % totalWidth + totalWidth) % totalWidth;
        if (x > totalWidth / 2) {
          x -= totalWidth;
        }

        const t = Math.max(-1.35, Math.min(1.35, x / halfSpan));
        const tSq = t * t;
        const rotateY = -t * 26;
        const translateZ = -80 + 120 * tSq;
        const scale = 0.86 + 0.16 * tSq;
        const edgeFade = Math.abs(x) > halfSpan * 1.18 ? Math.max(0, 1 - (Math.abs(x) - halfSpan * 1.18) / 140) : 1;

        el.style.transform = `translate3d(${x.toFixed(1)}px, 0px, ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(10 + tSq * 40));
        el.style.opacity = edgeFade.toFixed(3);
      }

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isModalOpen]);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = scrollOffsetRef.current;
    dragMovedRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 6) {
      dragMovedRef.current = true;
    }
    scrollOffsetRef.current = dragStartOffsetRef.current - deltaX;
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
          style={{ marginBottom: '36px' }}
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
      </div>

      {/* Full-Width 3D Concave Curved Sliding Gallery */}
      <motion.div
        ref={stageRef}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="projects-arc-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseLeave={handlePointerUp}
        aria-roledescription="carousel"
        aria-label="Featured Projects 3D Sliding Gallery"
      >
        <div className="projects-arc-track">
          {arcItems.map((project, idx) => (
            <button
              key={`${project.id}-${idx}`}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              className="projects-arc-card"
              style={{ '--project-accent': project.accentColor }}
              onClick={() => handleCardClick(project)}
              aria-label={`View details for ${project.title}`}
            >
              <div className="project-slide-img-wrap">
                <img
                  src={project.image}
                  alt={`${project.title} — Dhruvraj Zala project preview`}
                  className="project-slide-img"
                  decoding="async"
                  draggable={false}
                />
              </div>
              <div className="project-slide-footer">
                <div className="project-slide-meta">
                  <span className="project-slide-number">{project.number}</span>
                  <h3 className="project-slide-title">{project.title}</h3>
                </div>
                <ArrowUpRight size={16} className="project-slide-arrow" aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
