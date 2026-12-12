import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import ResumeModal from './components/ResumeModal';
import FloatingAIBot from './components/FloatingAIBot';
import GlobalBackground3D from './components/GlobalBackground3D';
import LoadingScreen from './components/LoadingScreen';
import MouseSpotlight from './components/MouseSpotlight';
import ScrollProgressBar from './components/ScrollProgressBar';
import { motion, AnimatePresence } from 'framer-motion';

import { CheckCircle, Cpu } from 'lucide-react';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Critical requirement: Ensure scrollRestoration is manual and page resets to top on F5 / Refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  // ScrollSpy to update active navbar section based on viewport scroll position
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'certifications', 'education', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const offsetTop = el.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  return (
    <div className="app-container">
      {/* Top Page Scroll Progress Neon Bar */}
      <ScrollProgressBar />

      {/* Interactive Ambient Mouse Spotlight */}
      <MouseSpotlight />

      {/* Loading Screen Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Navigation Header */}
      <Navbar activeSection={activeSection} scrollToSection={scrollToSection} />

      {/* Main Page Content Sections */}
      <main>
        <Hero
          scrollToSection={scrollToSection}
          onOpenResumeModal={() => setIsResumeOpen(true)}
        />

        <About />

        <Skills />

        <Projects
          onSelectProject={(project) => setSelectedProject(project)}
          isModalOpen={Boolean(selectedProject)}
        />

        <Certifications />

        <Education />

        <Contact showToast={showToast} />
      </main>

      {/* Footer */}
      <Footer scrollToSection={scrollToSection} />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onSelectProject={(project) => setSelectedProject(project)}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        showToast={showToast}
      />

      {/* Floating Animated AI Robot Assistant */}
      <FloatingAIBot scrollToSection={scrollToSection} />

      {/* Floating Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: '98px',
              right: '24px',
              zIndex: 3000,
              backgroundColor: '#0D0D0D',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--radius-md)',
              padding: '14px 22px',
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 212, 255, 0.2)',
            }}
          >
            <CheckCircle size={18} color="var(--accent-primary)" />
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
