import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Layers, ChevronLeft, ChevronRight } from 'lucide-react';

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

const slides = [...skillItems, ...skillItems];
const TOTAL_SKILLS = skillItems.length;

const Skills = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isResetting, setIsResetting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isDesktop3Up, setIsDesktop3Up] = useState(true);

  const dragStartXRef = useRef(0);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)');
    const updateLayout = () => setIsDesktop3Up(mq.matches);
    updateLayout();
    mq.addEventListener('change', updateLayout);
    return () => mq.removeEventListener('change', updateLayout);
  }, []);

  const handleNext = useCallback(() => {
    setSlideIndex((prev) => (prev >= TOTAL_SKILLS ? TOTAL_SKILLS : prev + 1));
  }, []);

  const handlePrev = useCallback(() => {
    if (slideIndex <= 0) {
      setIsResetting(true);
      setSlideIndex(TOTAL_SKILLS);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsResetting(false);
          setSlideIndex(TOTAL_SKILLS - 1);
        });
      });
    } else {
      setSlideIndex((prev) => prev - 1);
    }
  }, [slideIndex]);

  useEffect(() => {
    if (isPaused) return undefined;

    const initialTimer = setTimeout(() => {
      if (!isDraggingRef.current) handleNext();
    }, 900);

    const timer = setInterval(() => {
      if (isDraggingRef.current) return;
      handleNext();
    }, 2200);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(timer);
    };
  }, [isPaused, handleNext]);

  const handleTransitionEnd = () => {
    if (slideIndex >= TOTAL_SKILLS) {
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

  const centerOffset = isDesktop3Up ? 1 : 0;
  const centerCardIndex = slideIndex + centerOffset;
  const activeDotIndex = centerCardIndex % TOTAL_SKILLS;

  const getCardPositionClass = (idx) => {
    if (idx === centerCardIndex) return ' is-center';
    if (idx < centerCardIndex) return ' is-left';
    return ' is-right';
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

        {/* Horizontal Carousel with Coverflow Depth */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="skills-slider-wrapper"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            isDraggingRef.current = false;
          }}
          aria-roledescription="carousel"
          aria-label="Technical Proficiency Carousel"
        >
          <div
            className="skills-slider-viewport"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <div
              className="skills-slider-track"
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translateX(calc(-${slideIndex} * (100% + var(--skills-gap)) / var(--visible-skills)))`,
                transition: isResetting ? 'none' : 'transform 0.72s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {slides.map((skill, idx) => (
                <div
                  key={`${skill.name}-${idx}`}
                  className={`skills-slider-card${getCardPositionClass(idx)}`}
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
          </div>

          {/* Carousel Navigation Controls */}
          <div className="skills-slider-controls">
            <button
              type="button"
              className="skills-slider-btn"
              onClick={handlePrev}
              aria-label="Previous skill"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="skills-slider-dots" role="tablist" aria-label="Skill slides">
              {skillItems.map((skill, idx) => (
                <button
                  key={skill.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeDotIndex}
                  aria-label={`Focus ${skill.name}`}
                  className={`skills-slider-dot${idx === activeDotIndex ? ' is-active' : ''}`}
                  onClick={() => {
                    const nextStart = (idx - centerOffset + TOTAL_SKILLS) % TOTAL_SKILLS;
                    setSlideIndex(nextStart);
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              className="skills-slider-btn"
              onClick={handleNext}
              aria-label="Next skill"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
