import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Download, Maximize2, X, ZoomIn } from 'lucide-react';

const Certifications = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const certData = {
    imageSrc: './sih-2026-certificate.jpg',
    pdfSrc: './sih-2026-certificate.pdf',
    alt: 'Smart India Hackathon (SIH) 2026 Certificate - Dhruvraj Zala',
  };

  return (
    <section id="certifications" className="section section-alt" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(0, 212, 255, 0.08) 0%, rgba(255, 210, 31, 0.03) 40%, rgba(0, 0, 0, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: '40px', textAlign: 'center' }}
        >
          <div className="section-tag" style={{ margin: '0 auto 12px' }}>
            <Trophy size={14} color="#FFD21F" />
            <span>Honors & Achievements</span>
          </div>
          <h2 className="section-title">
            Official <span className="text-gold">Certifications</span>
          </h2>
        </motion.div>

        {/* Clean Centerpiece Certificate Showcase Card */}
        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, x: 64 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="glass-card"
            style={{
              position: 'relative',
              background: 'rgba(10, 12, 18, 0.95)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(0, 212, 255, 0.35)',
              borderRadius: '24px',
              padding: '24px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 212, 255, 0.15)',
              overflow: 'hidden',
            }}
          >
            {/* Top Glowing Gradient Accent Line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #00D4FF 0%, #FFD21F 50%, #64FFDA 100%)',
              }}
            />

            {/* Clickable Certificate Image Container */}
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setIsModalOpen(true)}
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                boxShadow: '0 15px 35px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 212, 255, 0.15)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: '#050505',
              }}
              className="cert-image-wrapper"
            >
              <img
                src={certData.imageSrc}
                alt={certData.alt}
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transition: 'transform 0.4s ease',
                }}
              />

              {/* Hover Overlay with Zoom Icon */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0, 0, 0, 0.45)',
                  backdropFilter: 'blur(2px)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  opacity: 0,
                  transition: 'opacity 0.25s ease',
                  color: '#FFFFFF',
                }}
                className="cert-hover-overlay"
              >
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 212, 255, 0.95)',
                    color: '#050505',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 25px rgba(0, 212, 255, 0.7)',
                  }}
                >
                  <ZoomIn size={26} />
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, letterSpacing: '0.5px' }}>
                  Click to View Fullscreen
                </span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '14px',
                marginTop: '20px',
                flexWrap: 'wrap',
              }}
            >
              <button
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary"
                style={{ padding: '10px 22px', fontSize: '0.9rem' }}
              >
                <Maximize2 size={16} />
                <span>View Fullscreen</span>
              </button>

              <a
                href={certData.pdfSrc}
                download="Dhruvraj_Zala_SIH_2026_Certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ padding: '10px 22px', fontSize: '0.9rem' }}
              >
                <Download size={16} />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Interactive Fullscreen Certificate Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                backdropFilter: 'blur(16px)',
              }}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'relative',
                maxWidth: '1000px',
                width: '100%',
                maxHeight: '92vh',
                backgroundColor: '#0D0D10',
                border: '1px solid rgba(0, 212, 255, 0.4)',
                borderRadius: '20px',
                padding: '20px',
                boxShadow: '0 25px 70px rgba(0, 0, 0, 0.95), 0 0 40px rgba(0, 212, 255, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                zIndex: 2,
                overflowY: 'auto',
              }}
            >
              {/* Modal Top Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Trophy size={20} color="#FFD21F" />
                  <span style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Certificate Preview
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <a
                    href={certData.pdfSrc}
                    download="Dhruvraj_Zala_SIH_2026_Certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.8rem', padding: '6px 14px' }}
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>

                  <button
                    onClick={() => setIsModalOpen(false)}
                    aria-label="Close modal"
                    style={{
                      background: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(255, 255, 255, 0.15)',
                      color: 'var(--text-primary)',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Full Image in Modal */}
              <div
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                }}
              >
                <img
                  src={certData.imageSrc}
                  alt={certData.alt}
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        .cert-image-wrapper:hover .cert-hover-overlay {
          opacity: 1 !important;
        }
        .cert-image-wrapper:hover img {
          transform: scale(1.02);
        }
      `}</style>
    </section>
  );
};

export default Certifications;
