import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Layers,
  FileText,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/projectsData';

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? 48 : -48,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction >= 0 ? -48 : 48,
  }),
};

const ProjectModal = ({ project, onSelectProject, onClose }) => {
  const [imgError, setImgError] = useState(false);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  const currentIndex = project
    ? projectsData.findIndex((item) => item.id === project.id)
    : -1;

  const navigateBy = useCallback(
    (step) => {
      if (!onSelectProject || currentIndex === -1) return;
      setDirection(step);
      const nextIndex = (currentIndex + step + projectsData.length) % projectsData.length;
      onSelectProject(projectsData[nextIndex]);
    },
    [currentIndex, onSelectProject]
  );

  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        navigateBy(-1);
      } else if (event.key === 'ArrowRight') {
        navigateBy(1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, navigateBy]);

  const prevProject =
    currentIndex !== -1
      ? projectsData[(currentIndex - 1 + projectsData.length) % projectsData.length]
      : null;
  const nextProject =
    currentIndex !== -1
      ? projectsData[(currentIndex + 1) % projectsData.length]
      : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="project-modal-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="project-modal-panel"
            style={{ borderColor: project.accentColor ? `${project.accentColor}55` : undefined }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="project-modal-close"
            >
              <X size={18} />
            </button>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={project.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Project Header */}
                <div style={{ marginBottom: '22px', paddingRight: '44px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: project.accentColor || 'var(--accent-primary)', fontWeight: 800, fontSize: '0.95rem' }}>
                      {project.number}
                    </span>
                    <span
                      style={{
                        fontSize: '0.78rem',
                        padding: '4px 12px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'var(--accent-primary-subtle)',
                        border: '1px solid var(--border-accent)',
                        color: project.accentColor || 'var(--accent-primary)',
                        fontWeight: 600,
                      }}
                    >
                      {project.badge}
                    </span>
                  </div>
                  <h2
                    id="project-modal-title"
                    style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.2 }}
                  >
                    {project.title}
                  </h2>
                </div>

                {/* Project Image / Screenshot */}
                <div className="project-modal-preview">
                  <div className="project-modal-preview-bar">
                    <div className="project-modal-preview-dots" aria-hidden="true">
                      <span style={{ background: '#FF5F56' }} />
                      <span style={{ background: '#FFBD2E' }} />
                      <span style={{ background: '#27C93F' }} />
                    </div>
                    <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {project.id}.app
                    </span>
                  </div>

                  {project.image && !imgError ? (
                    <img
                      src={project.image}
                      alt={`${project.title} web application screenshot — Dhruvraj Zala project`}
                      className="project-modal-preview-img"
                      decoding="async"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div
                      style={{
                        height: '190px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        padding: '24px',
                        background: 'radial-gradient(circle at center, rgba(53, 207, 255, 0.12) 0%, #040912 70%)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {project.icon}
                      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{project.title} Preview</span>
                    </div>
                  )}
                </div>

                {/* Project Overview */}
                <div
                  style={{
                    marginBottom: '22px',
                    padding: '18px 20px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(5, 13, 24, 0.78)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <h3 className="project-modal-section-label">
                    <Cpu size={15} />
                    <span>Project Overview</span>
                  </h3>
                  <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', fontWeight: 600, marginBottom: '8px' }}>
                    {project.subtitle}
                  </p>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {project.details.architecture}
                  </p>
                </div>

                {/* Project Description */}
                <div style={{ marginBottom: '22px' }}>
                  <h3 className="project-modal-section-label">
                    <FileText size={15} />
                    <span>Project Description</span>
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.96rem' }}>
                    {project.description}
                  </p>
                </div>

                {/* Technologies Used */}
                <div style={{ marginBottom: '24px' }}>
                  <h3 className="project-modal-section-label">
                    <Layers size={15} />
                    <span>Technologies Used</span>
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '6px 14px',
                          borderRadius: 'var(--radius-sm)',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: '0.8rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text-secondary)' }}>Stack Summary:</strong> {project.details.techStack}
                  </p>
                </div>

                {/* Key Features */}
                <div style={{ marginBottom: '28px' }}>
                  <h3 className="project-modal-section-label">
                    <Sparkles size={15} />
                    <span>Key Features</span>
                  </h3>
                  <div className="project-modal-features-grid">
                    {project.features.map((feat) => (
                      <div
                        key={feat}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                          padding: '12px 14px',
                          borderRadius: '10px',
                          backgroundColor: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <CheckCircle2 size={16} color={project.accentColor || 'var(--accent-primary)'} style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.45 }}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Action Buttons */}
                <div className="project-modal-actions">
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={18} />
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <GithubIcon size={18} />
                    <span>View Source Code</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Modal Carousel Switcher */}
            {onSelectProject && prevProject && nextProject && (
              <div className="project-modal-carousel-bar">
                <button
                  type="button"
                  className="project-modal-carousel-step"
                  onClick={() => navigateBy(-1)}
                  aria-label={`Previous project: ${prevProject.title}`}
                >
                  <ChevronLeft size={16} />
                  <span>{prevProject.number}</span>
                </button>

                <div className="carousel-dots" aria-label="Switch project">
                  {projectsData.map((item, idx) => {
                    const isActive = item.id === project.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`carousel-dot${isActive ? ' is-active' : ''}`}
                        style={{ '--dot-accent': item.accentColor }}
                        aria-label={`View ${item.title}`}
                        onClick={() => {
                          setDirection(idx >= currentIndex ? 1 : -1);
                          onSelectProject(item);
                        }}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="project-modal-carousel-step"
                  onClick={() => navigateBy(1)}
                  aria-label={`Next project: ${nextProject.title}`}
                >
                  <span>{nextProject.number}</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
