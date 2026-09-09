import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, Sparkles, Palette, ExternalLink } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const Contact = ({ showToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('dhruvrajsinhzala2002@gmail.com');
    setCopiedEmail(true);
    showToast('Email address copied to clipboard!');
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('Please fill in all required fields.');
      return;
    }
    setIsSubmitting(true);

    const formattedMessage = `*New Direct Message from Portfolio*%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Email:* ${encodeURIComponent(formData.email)}%0A*Subject:* ${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}%0A*Message:* ${encodeURIComponent(formData.message)}`;
    const whatsappUrl = `https://wa.me/917567012355?text=${formattedMessage}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Redirecting to send your message directly to Dhruvraj on WhatsApp!');
      
      window.open(whatsappUrl, '_blank');

      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 6000);
    }, 600);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        {/* Section Header - Centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 50px auto' }}
        >
          <h2 className="section-title">
            Let's Build Something <span className="text-gold">Impactful</span>
          </h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Let’s build something intelligent together. Open to AI innovations, modern web projects, and exciting opportunities—let’s connect and create.
          </p>
        </motion.div>

        {/* Contact Layout Grid - Balanced Formation */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            alignItems: 'stretch',
            maxWidth: '1080px',
            margin: '0 auto',
          }}
        >
          {/* Left Column: Direct Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{ display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'space-between' }}
          >
            {/* Email Card */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--accent-primary-subtle)', border: '1px solid var(--border-accent)' }}>
                  <Mail size={20} color="var(--accent-primary)" />
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=dhruvrajsinhzala2002@gmail.com"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                    style={{ padding: '6px 12px', fontSize: '0.8rem', textDecoration: 'none' }}
                    title="Open Gmail Composer"
                  >
                    <span>Send Email</span>
                    <ExternalLink size={14} />
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="btn btn-secondary btn-sm"
                    title="Copy email address"
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                  >
                    {copiedEmail ? <Check size={14} color="#50FA7B" /> : <Copy size={14} />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>
              <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '4px' }}>
                Email Address
              </h3>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=dhruvrajsinhzala2002@gmail.com"
                target="_blank"
                rel="noreferrer"
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                  wordBreak: 'break-all',
                }}
                title="Open Gmail Composer"
              >
                dhruvrajsinhzala2002@gmail.com
              </a>
            </div>

            {/* Phone Card */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--accent-primary-subtle)', border: '1px solid var(--border-accent)' }}>
                  <Phone size={20} color="var(--accent-primary)" />
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <a
                    href="tel:+917567012355"
                    className="btn btn-primary btn-sm"
                    style={{ padding: '6px 12px', fontSize: '0.8rem', textDecoration: 'none' }}
                    title="Open Phone Dialer / Call Log"
                  >
                    <span>Call Now</span>
                    <Phone size={14} />
                  </a>
                  <a
                    href="https://wa.me/917567012355"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '6px 12px', fontSize: '0.8rem', textDecoration: 'none' }}
                    title="Chat on WhatsApp"
                  >
                    <span>WhatsApp</span>
                    <ExternalLink size={14} color="var(--accent-primary)" />
                  </a>
                </div>
              </div>
              <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '4px' }}>
                Phone / WhatsApp
              </h3>
              <a
                href="tel:+917567012355"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                }}
                title="Click to dial +91-75670-12355"
              >
                +91-75670-12355
              </a>
            </div>

            {/* Location Card */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--accent-primary-subtle)', border: '1px solid var(--border-accent)' }}>
                  <MapPin size={20} color="var(--accent-primary)" />
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Anand,+Gujarat+388001"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '6px 12px', fontSize: '0.8rem', textDecoration: 'none' }}
                  title="View on Google Maps"
                >
                  <span>View Map</span>
                  <ExternalLink size={14} color="var(--accent-primary)" />
                </a>
              </div>
              <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '4px' }}>
                Location
              </h3>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Anand,+Gujarat+388001"
                target="_blank"
                rel="noreferrer"
                style={{
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                }}
              >
                Anand, Gujarat — 388001
              </a>
            </div>

            {/* Graphics Design Studio Card */}
            <div className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--accent-primary-subtle)', border: '1px solid var(--border-accent)' }}>
                  <Palette size={20} color="var(--accent-primary)" />
                </div>
                <a
                  href="https://design-studio-one-neon.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '6px 12px', fontSize: '0.8rem', textDecoration: 'none' }}
                >
                  <span>Visit Studio</span>
                  <ExternalLink size={14} color="var(--accent-primary)" />
                </a>
              </div>
              <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: '4px' }}>
                Graphics Design
              </h3>
              <a
                href="https://design-studio-one-neon.vercel.app"
                target="_blank"
                rel="noreferrer"
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  textDecoration: 'none',
                }}
              >
                Design Studio Portfolio
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card"
            style={{ padding: '36px' }}
          >
            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, marginBottom: '8px', color: 'var(--text-primary)' }}>
              Send a Direct Message
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '28px' }}>
              Fill out the form below and I will get back to you promptly.
            </p>

            {isSubmitted && (
              <div
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(39, 201, 63, 0.15)',
                  border: '1px solid rgba(39, 201, 63, 0.4)',
                  color: '#50FA7B',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  marginBottom: '24px',
                }}
              >
                ✓ Message prepared! Opening WhatsApp to send directly to Dhruvraj Zala (+91-75670-12355).
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Your Full Name <span style={{ color: 'var(--accent-primary)' }}>*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Mercer"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    color: '#FFFFFF',
                    fontSize: '0.95rem',
                    outline: 'none',
                    fontFamily: 'var(--font-sans)',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Your Email Address <span style={{ color: 'var(--accent-primary)' }}>*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. alex@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    color: '#FFFFFF',
                    fontSize: '0.95rem',
                    outline: 'none',
                    fontFamily: 'var(--font-sans)',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Project Inquiry / Collaboration"
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    color: '#FFFFFF',
                    fontSize: '0.95rem',
                    outline: 'none',
                    fontFamily: 'var(--font-sans)',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  Your Message <span style={{ color: 'var(--accent-primary)' }}>*</span>
                </label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.22)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    color: '#FFFFFF',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'var(--font-sans)',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '8px' }}
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
