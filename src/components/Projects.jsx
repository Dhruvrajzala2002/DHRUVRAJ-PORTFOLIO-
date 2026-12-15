import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const slides = [...projectsData, ...projectsData];
const TOTAL_UNIQUE = projectsData.length;

const Projects = ({ onSelectProject, isModalOpen = false }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);

  const dragStartXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);

  // Faster continuous slide interval
  useEffect(() => {
    if (isModalOpen) return undefined;

    const stepSlide = () => {
      if (isDraggingRef.current) return;
      setSlideIndex((prev) => (prev >= TOTAL_UNIQUE ? TOTAL_UNIQUE : prev + 1));
    };

    const initialTimer = setTimeout(stepSlide, 700);
    const timer = setInterval(stepSlide, 1400);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(timer);
    };
  }, [isModalOpen]);

  const handleTransitionEnd = () => {
    if (slideIndex >= TOTAL_UNIQUE) {
      setIsResetting(true);
      setSlideIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsResetting(false);
        });
      });
    }
  };

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragMovedRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    if (Math.abs(e.clientX - dragStartXRef.current) > 8) {
      dragMovedRef.current = true;
    }
  };

  const handlePointerUp = (e) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const deltaX = e.clientX - dragStartXRef.current;

    if (deltaX < -45) {
      setSlideIndex((prev) => (prev >= TOTAL_UNIQUE ? TOTAL_UNIQUE : prev + 1));
    } else if (deltaX > 45) {
      setSlideIndex((prev) => (prev > 0 ? prev - 1 : TOTAL_UNIQUE - 1));
    }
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
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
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

        {/* Simple Horizontal Slide Carousel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="projects-slider-viewport"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-roledescription="carousel"
          aria-label="Featured Projects"
        >
          <div
            className="projects-slider-track"
            onTransitionEnd={handleTransitionEnd}
            style={{
              transform: `translateX(calc(-${slideIndex} * (100% + var(--slider-gap)) / var(--visible-cards)))`,
              transition: isResetting ? 'none' : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {slides.map((project, idx) => (
              <button
                key={`${project.id}-${idx}`}
                type="button"
                className="project-slide-card"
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
                  <ArrowUpRight size={18} className="project-slide-arrow" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
