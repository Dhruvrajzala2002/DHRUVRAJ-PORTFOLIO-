import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Sparkles, Trophy, ExternalLink, Calendar, FileText, Download, Maximize2, X, ZoomIn } from 'lucide-react';

const Certifications = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const certData = {
    title: 'Smart India Hackathon (SIH) 2026',
    subtitle: 'Institute-Level Internal Hackathon & National Nomination Round',
    issuer: 'Parul University (Technical Events Cell)',
    recognizedBy: 'Ministry of Education (Govt. of India) • AICTE • MHRD Innovation Cell',
    recipient: 'Mr. Dhruvraj Zala',
    year: '2026',
    badge: 'National Hackathon Selection',
    color: '#00D4FF',
    accentColor: '#FFD21F',
    imageSrc: './sih-2026-certificate.jpg',
    pdfSrc: './sih-2026-certificate.pdf',
    description:
      'Awarded for active participation and selection in the Smart India Hackathon (SIH) 2026 Institute-Level Internal Hackathon organised by the Technical Events Cell, Parul University. Conducted as the official selection process for nominating teams to the prestigious SIH 2026 National-Level Round.',
    partners: [
      { name: 'Ministry of Education', role: 'Government of India' },
      { name: 'AICTE', role: 'Technical Education Council' },
      { name: 'MHRD Innovation Cell', role: 'Innovation Division' },
      { name: 'Parul University', role: 'Technical Events Cell' },
    ],
    highlights: [
      'Successfully competed in SIH-2026 internal rounds among top engineering & MCA teams.',
      'Demonstrated high-impact technical problem solving, system architecture & teamwork.',
      'Officially recognized by Provost Prof. (Dr.) K. N. Madhusoodanan & Pro-VC Dr. Kunjal Sinha.',
      'Part of the university nomination track for the SIH 2026 National Grand Finale.',
    ],
    skills: [
      'Smart India Hackathon',
      'AI & Full-Stack Prototyping',
      'System Architecture',
      'Rapid Problem Solving',
      'Technical Presentation',
      'Team Leadership',
    ],
    signatories: [
      { name: 'Dr. Jay Gandhi', designation: 'Senior Manager, Technical Events Cell' },
      { name: 'Dr. Kunjal Sinha', designation: 'Pro-Vice Chancellor, Parul University' },
      { name: 'Prof. (Dr.) K. N. Madhusoodanan', designation: 'Provost, Parul University' },
    ],
  };

  return (
    <section id="certifications" className="section section-alt" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '700px',
          height: '450px',
          background: 'radial-gradient(ellipse, rgba(0, 212, 255, 0.08) 0%, rgba(255, 210, 31, 0.04) 40%, rgba(0, 0, 0, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '45px', textAlign: 'center' }}
        >
          <div className="section-tag" style={{ margin: '0 auto 12px' }}>
            <Trophy size={14} color="#FFD21F" />
            <span>Honors & Certifications</span>
          </div>
          <h2 className="section-title">
            Official <span className="text-gold">Accreditation</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto', maxWidth: '650px' }}>
            Verified certificate of achievement and national competition recognition.
          </p>
        </motion.div>

        {/* Featured Certificate Card with Image */}
        <div style={{ maxWidth: '1050px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card"
            style={{
              position: 'relative',
              background: 'linear-gradient(135deg, rgba(10, 15, 25, 0.95) 0%, rgba(8, 8, 12, 0.98) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(0, 212, 255, 0.35)',
              borderRadius: '24px',
              padding: '36px',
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

            {/* Header Badges Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '14px',
                marginBottom: '28px',
                paddingBottom: '20px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2) 0%, rgba(255, 210, 31, 0.15) 100%)',
                    border: '1px solid rgba(0, 212, 255, 0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.6rem',
                    boxShadow: '0 0 20px rgba(0, 212, 255, 0.25)',
                  }}
                >
                  🏆
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#00D4FF', textTransform: 'uppercase', letterSpacing: '1.2px' }}>
                    GOVERNMENT OF INDIA & PARUL UNIVERSITY
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    SIH-2026 Technical Events Cell
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 210, 31, 0.12)',
                    color: '#FFD21F',
                    border: '1px solid rgba(255, 210, 31, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Sparkles size={14} />
                  {certData.badge}
                </span>

                <span
                  style={{
                    padding: '6px 14px',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    backgroundColor: 'rgba(0, 212, 255, 0.12)',
                    color: '#00D4FF',
                    border: '1px solid rgba(0, 212, 255, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <ShieldCheck size={14} />
                  Verified Credential
                </span>

                <span
                  style={{
                    padding: '6px 12px',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    color: 'var(--text-primary)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                >
                  {certData.year}
                </span>
              </div>
            </div>

            {/* Main Content Layout: Grid with Image Preview and Details */}
            <div
              className="cert-main-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '1.05fr 1.25fr',
                gap: '32px',
                alignItems: 'start',
                marginBottom: '28px',
              }}
            >
              {/* Left Column: Interactive Certificate Visual Image */}
              <div style={{ position: 'relative' }}>
                <div
                  onClick={() => setIsModalOpen(true)}
                  style={{
                    position: 'relative',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    boxShadow: '0 15px 35px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 212, 255, 0.2)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    background: '#050505',
                  }}
                  className="cert-image-wrapper"
                >
                  <img
                    src={certData.imageSrc}
                    alt="Smart India Hackathon 2026 Certificate - Dhruvraj Zala"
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
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(0, 212, 255, 0.9)',
                        color: '#050505',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 20px rgba(0, 212, 255, 0.6)',
                      }}
                    >
                      <ZoomIn size={24} />
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.5px' }}>
                      Click to View Full Certificate
                    </span>
                  </div>
                </div>

                {/* Quick Action Buttons below Image */}
                <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}
                  >
                    <Maximize2 size={15} />
                    <span>Enlarge Certificate</span>
                  </button>

                  <a
                    href={certData.pdfSrc}
                    download="Dhruvraj_Zala_SIH_2026_Certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1, justifyContent: 'center', fontSize: '0.85rem' }}
                  >
                    <Download size={15} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Detailed Accreditation Info */}
              <div>
                <h3
                  style={{
                    fontSize: '1.65rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    marginBottom: '6px',
                    lineHeight: 1.25,
                  }}
                >
                  {certData.title}
                </h3>
                <div style={{ fontSize: '1rem', color: '#64FFDA', fontWeight: 600, marginBottom: '16px' }}>
                  {certData.subtitle}
                </div>

                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.94rem',
                    lineHeight: 1.65,
                    marginBottom: '20px',
                  }}
                >
                  {certData.description}
                </p>

                {/* Key Highlights */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                    Key Achievements & Scope:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {certData.highlights.map((h, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                        <CheckCircle2 size={15} color="#00D4FF" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {certData.skills.map((skill, index) => (
                    <span
                      key={index}
                      style={{
                        padding: '5px 12px',
                        borderRadius: '8px',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        backgroundColor: 'rgba(0, 212, 255, 0.06)',
                        color: 'var(--text-primary)',
                        border: '1px solid rgba(0, 212, 255, 0.2)',
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Organizing & Partner Bodies */}
            <div style={{ marginBottom: '24px', paddingTop: '20px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                Organizing & Accreditating Authorities:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
                {certData.partners.map((p, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '12px 14px',
                      borderRadius: '12px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--text-primary)', marginBottom: '2px' }}>
                      {p.name}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {p.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Signatories & Official Verification Footer */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '18px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '2px' }}>
                  CERTIFIED PARTICIPANT:
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#FFD21F', letterSpacing: '0.5px' }}>
                  {certData.recipient}
                </div>
              </div>

              {/* Signatories List */}
              <div style={{ display: 'flex', gap: '18px', flexWrap: 'wrap' }}>
                {certData.signatories.map((sig, idx) => (
                  <div key={idx} style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{sig.name}</div>
                    <div>{sig.designation}</div>
                  </div>
                ))}
              </div>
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
                backgroundColor: 'rgba(0, 0, 0, 0.88)',
                backdropFilter: 'blur(16px)',
              }}
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              style={{
                position: 'relative',
                maxWidth: '960px',
                width: '100%',
                maxHeight: '92vh',
                backgroundColor: '#0D0D10',
                border: '1px solid rgba(0, 212, 255, 0.4)',
                borderRadius: '20px',
                padding: '24px',
                boxShadow: '0 25px 70px rgba(0, 0, 0, 0.95), 0 0 40px rgba(0, 212, 255, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                zIndex: 2,
                overflowY: 'auto',
              }}
            >
              {/* Modal Top Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Trophy size={20} color="#FFD21F" />
                  <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                    Smart India Hackathon (SIH) 2026 Certificate
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <a
                    href={certData.pdfSrc}
                    download="Dhruvraj_Zala_SIH_2026_Certificate.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ fontSize: '0.8rem', padding: '6px 12px' }}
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

              {/* Full Image */}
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
                  alt="SIH 2026 Certificate Full View"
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
          transform: scale(1.03);
        }
        @media (max-width: 860px) {
          .cert-main-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
