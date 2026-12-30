import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const slides = [...projectsData, ...projectsData];
const TOTAL_PROJECTS = projectsData.length;

const ProjectCardPreview = ({ project }) => {
  const [failed, setFailed] = useState(false);
  const retriedRef = useRef(false);

  const handleImgError = (e) => {
    if (!retriedRef.current) {
      retriedRef.current = true;
      e.currentTarget.src = `${project.image}?retry=1`;
      return;
    }
    setFailed(true);
  };

  if (failed || !project.image) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          background: `radial-gradient(circle at center, ${project.accentColor}1f 0%, #040912 75%)`,
          color: 'var(--text-secondary)',
        }}
      >
        {project.icon}
        <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{project.title}</span>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} — Dhruvraj Zala project preview`}
      className="project-slide-img"
      loading="eager"
      decoding="async"
      draggable={false}
      onError={handleImgError}
    />
  );
};

const Projects = ({ onSelectProject, isModalOpen = false }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isDesktop3Up, setIsDesktop3Up] = useState(true);

  const sliderRef = useRef(null);
  const dragStartXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const updateLayout = () => setIsDesktop3Up(mq.matches);
    updateLayout();
    mq.addEventListener('change', updateLayout);
    return () => mq.removeEventListener('change', updateLayout);
  }, []);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleNext = useCallback(() => {
    if (isResetting) return;
    setSlideIndex((prev) => (prev >= TOTAL_PROJECTS ? TOTAL_PROJECTS : prev + 1));
  }, [isResetting]);

  const handlePrev = useCallback(() => {
    if (isResetting) return;
    if (slideIndex <= 0) {
      setIsResetting(true);
      setSlideIndex(TOTAL_PROJECTS);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsResetting(false);
          setSlideIndex(TOTAL_PROJECTS - 1);
        });
      });
    } else {
      setSlideIndex((prev) => prev - 1);
    }
  }, [slideIndex, isResetting]);

  useEffect(() => {
    if (isPaused || isModalOpen || !isInView) return undefined;

    const timer = setInterval(() => {
      if (isDraggingRef.current) return;
      handleNext();
    }, 2600);

    return () => clearInterval(timer);
  }, [isPaused, isModalOpen, isInView, handleNext]);

  const handleTransitionEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (slideIndex >= TOTAL_PROJECTS) {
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
      handleNext();
    } else if (deltaX > 45) {
      handlePrev();
    }
  };

  const handleCardClick = (project) => {
    if (dragMovedRef.current) return;
    if (onSelectProject) {
      onSelectProject(project);
    }
  };

  const centerOffset = isDesktop3Up ? 1 : 0;
  const centerCardIndex = slideIndex + centerOffset;
  const activeDotIndex = centerCardIndex % TOTAL_PROJECTS;

  return (
    <section id="projects" className="section" style={{ position: 'relative' }}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '30px' }}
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

        {/* Horizontal Sliding Carousel */}
        <motion.div
          ref={sliderRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="projects-slider-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            isDraggingRef.current = false;
          }}
          aria-roledescription="carousel"
          aria-label="Featured Projects Sliding Carousel"
        >
          <div
            className="projects-slider-viewport"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div
              className="projects-slider-track"
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(calc(-${slideIndex} * (100% + var(--projects-gap)) / var(--visible-projects)), 0, 0)`,
                transition: isResetting ? 'none' : 'transform 0.68s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {slides.map((project, idx) => (
                <button
                  key={`${project.id}-${idx}`}
                  type="button"
                  className={`project-slide-card${idx === centerCardIndex ? ' is-active' : ''}`}
                  style={{ '--project-accent': project.accentColor }}
                  onClick={() => handleCardClick(project)}
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="project-slide-img-wrap">
                    <ProjectCardPreview project={project} />
                    <span className="project-slide-badge">{project.badge}</span>
                  </div>
                  <div className="project-slide-footer">
                    <div className="project-slide-meta">
                      <span className="project-slide-number">{project.number}</span>
                      <h3 className="project-slide-title">{project.title}</h3>
                    </div>
                    <span className="project-slide-arrow" aria-hidden="true">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Slider Navigation Controls */}
          <div className="skills-slider-controls">
            <button
              type="button"
              className="skills-slider-btn"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="skills-slider-dots" role="tablist" aria-label="Project slides">
              {projectsData.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeDotIndex}
                  aria-label={`Focus ${project.title}`}
                  className={`skills-slider-dot${idx === activeDotIndex ? ' is-active' : ''}`}
                  onClick={() => {
                    const nextStart = (idx - centerOffset + TOTAL_PROJECTS) % TOTAL_PROJECTS;
                    setSlideIndex(nextStart);
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              className="skills-slider-btn"
              onClick={handleNext}
              aria-label="Next project"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
