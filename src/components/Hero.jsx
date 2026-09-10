import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles, GraduationCap, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import * as THREE from 'three';

// 3D Interactive Neural Globe with DZ Core Component
const NeuralGlobe3D = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.2;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Master Group
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Globe Wireframe Sphere (Latitude / Longitude Lines)
    const sphereGeo = new THREE.SphereGeometry(1.6, 28, 28);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x35CFFF,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    masterGroup.add(sphereMesh);

    // 2. Neural Point Cloud (Network Nodes)
    const pointCount = 180;
    const pointGeo = new THREE.BufferGeometry();
    const pointPositions = new Float32Array(pointCount * 3);
    for (let i = 0; i < pointCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 1.62 + (Math.random() - 0.5) * 0.1;
      pointPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pointPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pointPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    pointGeo.setAttribute('position', new THREE.BufferAttribute(pointPositions, 3));
    const pointMat = new THREE.PointsMaterial({
      color: 0x35CFFF,
      size: 0.05,
      transparent: true,
      opacity: 0.85,
    });
    const pointsMesh = new THREE.Points(pointGeo, pointMat);
    masterGroup.add(pointsMesh);

    // 3. Orbital Violet & Cyan Energy Rings
    const ring1Geo = new THREE.TorusGeometry(2.1, 0.015, 16, 100);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x7B61FF,
      transparent: true,
      opacity: 0.75,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    ring1.rotation.y = Math.PI / 6;
    masterGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.2, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x35CFFF,
      transparent: true,
      opacity: 0.7,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 4;
    ring2.rotation.y = -Math.PI / 4;
    masterGroup.add(ring2);

    // Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      masterGroup.rotation.y += 0.005;
      sphereMesh.rotation.y += 0.003;
      ring1.rotation.z += 0.008;
      ring2.rotation.z -= 0.006;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        minHeight: '340px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    />
  );
};

const Hero = ({ scrollToSection, onOpenResumeModal }) => {
  return (
    <section
      id="home"
      className="section"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingTop: 'calc(var(--nav-height) + 30px)',
        paddingBottom: '60px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Subtle Radial Lighting */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '550px',
          height: '550px',
          background: 'radial-gradient(circle, rgba(53, 207, 255, 0.09) 0%, rgba(5, 13, 24, 0) 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '5%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(123, 97, 255, 0.07) 0%, rgba(5, 13, 24, 0) 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Main 2-Column Hero Grid */}
        <div
          className="hero-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.95fr',
            gap: '40px',
            alignItems: 'center',
            marginBottom: '48px',
          }}
        >
          {/* Left Column: Text, Bio, CTAs & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Pill Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '9999px',
                backgroundColor: 'rgba(53, 207, 255, 0.08)',
                border: '1px solid rgba(53, 207, 255, 0.25)',
                marginBottom: '20px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 8px #10B981',
                }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#35CFFF', letterSpacing: '0.3px' }}>
                Available for Opportunities
              </span>
            </div>

            {/* Name Subheading */}
            <div
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: 'var(--text-secondary)',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}
            >
              DHRUVRAJSINH ZALA
            </div>

            {/* Large Main Headline */}
            <h1
              style={{
                fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
                marginBottom: '14px',
                color: 'var(--text-primary)',
              }}
            >
              AI & FULL STACK <br />
              <span style={{ color: 'var(--accent-primary)', textShadow: '0 0 25px rgba(53, 207, 255, 0.35)' }}>
                DEVELOPER
              </span>
            </h1>

            {/* Supporting Headline */}
            <p
              style={{
                fontSize: '1.2rem',
                color: 'var(--text-primary)',
                fontWeight: 600,
                marginBottom: '16px',
                letterSpacing: '-0.01em',
              }}
            >
              Building Intelligent Digital Experiences.
            </p>

            {/* Detailed Description */}
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '32px',
                maxWidth: '560px',
              }}
            >
              MCA Artificial Intelligence student passionate about building scalable web applications and AI-powered solutions that solve real-world problems.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '28px', alignItems: 'center' }}>
              <button
                onClick={() => scrollToSection('projects')}
                className="btn btn-primary btn-lg"
                style={{
                  boxShadow: '0 0 25px rgba(53, 207, 255, 0.35)',
                  fontWeight: 700,
                }}
              >
                <span>Explore Projects</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={onOpenResumeModal}
                className="btn btn-secondary btn-lg"
                style={{ fontWeight: 600 }}
              >
                <Download size={18} color="var(--accent-primary)" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Icons Strip */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <a
                href="https://www.linkedin.com/in/dhruvrajzala/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(9, 24, 42, 0.65)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  e.currentTarget.style.color = 'var(--accent-primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <LinkedinIcon size={18} />
              </a>

              <a
                href="https://github.com/Dhruvrajzala2002"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(9, 24, 42, 0.65)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  e.currentTarget.style.color = 'var(--accent-primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <GithubIcon size={18} />
              </a>

              <a
                href="mailto:dhruvrajsinhzala2002@gmail.com"
                aria-label="Email"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(9, 24, 42, 0.65)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent-primary)';
                  e.currentTarget.style.color = 'var(--accent-primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <Mail size={18} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: High-Tech Visual Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              display: 'flex',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            {/* Frosted Liquid Glass Card with Cyberpunk Accents */}
            <div
              className="glass-card hero-portrait-card"
              style={{
                width: '100%',
                maxWidth: '460px',
                borderRadius: '32px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'visible',
                background: 'linear-gradient(135deg, rgba(9, 24, 42, 0.75) 0%, rgba(5, 13, 24, 0.9) 100%)',
                border: '1px solid rgba(53, 207, 255, 0.35)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(53, 207, 255, 0.2)',
              }}
            >
              {/* Rotating Cyberpunk Laser Glow Frame */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '1 / 1.14',
                  borderRadius: '26px',
                  padding: '3px',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7), 0 0 30px rgba(53, 207, 255, 0.25)',
                  backgroundColor: '#050D18',
                }}
              >
                {/* 360-deg Continuous Rotating Conic Laser Beam */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  style={{
                    position: 'absolute',
                    top: '-75%',
                    left: '-75%',
                    width: '250%',
                    height: '250%',
                    background: 'conic-gradient(from 0deg, transparent 0deg, transparent 240deg, #35CFFF 310deg, #64FFDA 360deg)',
                    zIndex: 1,
                  }}
                />

                {/* Inner Image Container */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '100%',
                    borderRadius: '23px',
                    overflow: 'hidden',
                    zIndex: 2,
                    backgroundColor: '#050D18',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <img
                    src="./dhruvraj-profile.png"
                    alt="Dhruvraj Zala"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center 12%',
                      transition: 'transform 0.5s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                  />
                </div>
              </div>

              {/* 4 Floating Technology Chips */}
              {/* 1. Python (Top Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: '12px',
                  left: '-16px',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: 'rgba(9, 24, 42, 0.92)',
                  border: '1px solid rgba(53, 207, 255, 0.4)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(53, 207, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 5,
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span>🐍</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>Python</span>
              </motion.div>

              {/* 2. React (Top Right) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                style={{
                  position: 'absolute',
                  top: '12px',
                  right: '-16px',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: 'rgba(9, 24, 42, 0.92)',
                  border: '1px solid rgba(123, 97, 255, 0.4)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(123, 97, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 5,
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span>⚛️</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>React</span>
              </motion.div>

              {/* 3. Node.js (Bottom Left) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '-16px',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: 'rgba(9, 24, 42, 0.92)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(16, 185, 129, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 5,
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span>🟢</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>Node.js</span>
              </motion.div>

              {/* 4. MySQL (Bottom Right) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '-16px',
                  padding: '8px 16px',
                  borderRadius: '12px',
                  background: 'rgba(9, 24, 42, 0.92)',
                  border: '1px solid rgba(53, 207, 255, 0.4)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 15px rgba(53, 207, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  zIndex: 5,
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span>🐬</span>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FFFFFF' }}>MySQL</span>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Achievement Strip (Directly Below Hero Grid as per Mockup) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card"
          style={{
            padding: '24px 36px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(9, 24, 42, 0.75) 0%, rgba(5, 13, 24, 0.85) 100%)',
            border: '1px solid rgba(53, 207, 255, 0.25)',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.6)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          {/* Stat 1: 7.88 CGPA */}
          <div style={{ padding: '0 12px', borderRight: '1px solid rgba(255, 255, 255, 0.08)' }} className="stat-col">
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '4px' }}>
              7.88 CGPA
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              Academic Performance
            </div>
          </div>

          {/* Stat 2: 3+ Projects */}
          <div style={{ padding: '0 12px', borderRight: '1px solid rgba(255, 255, 255, 0.08)' }} className="stat-col">
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '4px' }}>
              3+ Projects
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              Built with Real Impact
            </div>
          </div>

          {/* Stat 3: AI Specialization */}
          <div style={{ padding: '0 12px' }} className="stat-col">
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--accent-primary)', marginBottom: '4px' }}>
              AI Specialization
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              MCA Artificial Intelligence
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
        @media (max-width: 768px) {
          .stat-col {
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            padding-bottom: 16px;
          }
          .stat-col:last-child {
            border-bottom: none !important;
            padding-bottom: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
