import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

const slides = [...projectsData, ...projectsData];
const TOTAL_PROJECTS = projectsData.length;

const Projects = ({ onSelectProject, isModalOpen = false }) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const dragStartXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragMovedRef = useRef(false);

  const handleNext = useCallback(() => {
    setSlideIndex((prev) => (prev >= TOTAL_PROJECTS ? TOTAL_PROJECTS : prev + 1));
  }, []);

  const handlePrev = useCallback(() => {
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
  }, [slideIndex]);

  useEffect(() => {
    if (isPaused || isModalOpen) return undefined;

    const timer = setInterval(() => {
      if (isDraggingRef.current) return;
      handleNext();
    }, 1800);

    return () => clearInterval(timer);
  }, [isPaused, isModalOpen, handleNext]);

  const handleTransitionEnd = () => {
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

  const activeDotIndex = slideIndex % TOTAL_PROJECTS;
  const centerCardIndex = slideIndex + 1;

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

        {/* Horizontal Sliding Carousel */}
        <motion.div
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
                transform: `translateX(calc(-${slideIndex} * (100% + var(--projects-gap)) / var(--visible-projects)))`,
                transition: isResetting ? 'none' : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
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
                  aria-label={`Slide to ${project.title}`}
                  className={`skills-slider-dot${idx === activeDotIndex ? ' is-active' : ''}`}
                  onClick={() => setSlideIndex(idx)}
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
