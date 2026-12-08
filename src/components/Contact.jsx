'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import emailjs from '@emailjs/browser';

// ── Security helpers ──────────────────────────────────────────────
const RATE_LIMIT_KEY = 'te_contact_submissions';
const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;

const sanitize = (str) =>
  str.trim().replace(/<[^>]*>/g, '').replace(/[<>"'`]/g, '').slice(0, 500);

const validateEmail = (email) => {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
  const domain = email.split('@')[1] || '';
  const tld = domain.split('.').pop();
  if (tld.length < 2) return false;
  const blocked = ['mailinator', 'guerrillamail', 'tempmail', 'throwam', 'yopmail', 'sharklasers'];
  if (blocked.some((b) => domain.includes(b))) return false;
  return true;
};

const validatePhone = (phone) => /^[+\d\s\-().]{7,20}$/.test(phone);

const checkRateLimit = () => {
  try {
    const raw = localStorage.getItem(RATE_LIMIT_KEY);
    const now = Date.now();
    const submissions = raw ? JSON.parse(raw).filter((t) => now - t < RATE_LIMIT_WINDOW) : [];
    if (submissions.length >= RATE_LIMIT_MAX) {
      const wait = Math.ceil((RATE_LIMIT_WINDOW - (now - submissions[0])) / 60000);
      return { allowed: false, wait };
    }
    submissions.push(now);
    localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(submissions));
    return { allowed: true };
  } catch {
    return { allowed: true };
  }
};
// ─────────────────────────────────────────────────────────────────

const CONTACT_STYLES = `
  .te-contact-section {
    position: relative;
    z-index: 80;
    background-color: #ffffff;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    padding: clamp(64px, 8vw, 110px) clamp(16px, 4vw, 48px);
    overflow: hidden;
  }

  .te-contact-watermark {
    position: absolute;
    top: 14%;
    left: 50%;
    transform: translate(-50%, -50%) scaleY(1.35);
    width: 100%;
    text-align: center;
    z-index: 1;
    pointer-events: none;
    user-select: none;
  }

  .te-contact-watermark-text {
    font-size: clamp(4.5rem, 16vw, 17rem);
    font-weight: 900;
    margin: 0;
    color: rgba(0, 0, 0, 0.04);
    line-height: 0.85;
    text-transform: uppercase;
    letter-spacing: -0.02em;
    font-family: var(--font-plus-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif;
  }

  .te-contact-inner {
    position: relative;
    z-index: 10;
    max-width: 1240px;
    margin: 0 auto;
    width: 100%;
  }

  .te-contact-card {
    background-color: #7c3aed;
    color: #ffffff;
    border-radius: 20px;
    padding: clamp(24px, 4vw, 48px);
    width: 100%;
    max-width: 820px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 24px;
    box-shadow: 0 24px 60px rgba(124, 58, 237, 0.2);
    box-sizing: border-box;
  }

  .te-contact-kicker {
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    margin: 0;
    text-transform: uppercase;
    color: #ffffff;
  }

  .te-contact-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px 40px;
    width: 100%;
  }

  .te-contact-col {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .te-contact-input,
  .te-contact-textarea {
    width: 100%;
    background-color: transparent;
    border: none;
    border-bottom: 1px solid rgba(255, 255, 255, 0.45);
    padding: 0.65rem 0;
    font-size: 16px;
    color: #ffffff;
    font-weight: 500;
    outline: none;
    font-family: inherit;
    border-radius: 0;
  }

  .te-contact-input::placeholder,
  .te-contact-textarea::placeholder {
    color: rgba(255, 255, 255, 0.75);
  }

  .te-contact-input:focus,
  .te-contact-textarea:focus {
    border-bottom-color: #ffffff;
  }

  .te-contact-textarea {
    resize: vertical;
    min-height: 120px;
  }

  .te-contact-submit {
    border: 1px solid #ffffff;
    background: transparent;
    color: #ffffff;
    min-height: 46px;
    padding: 0.65rem 2rem;
    border-radius: 100px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.7rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s ease;
    font-family: inherit;
  }

  .te-contact-submit:hover:not(:disabled) {
    background: #ffffff;
    color: #7c3aed;
  }

  .te-contact-submit:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  @media (max-width: 768px) {
    .te-contact-grid {
      grid-template-columns: 1fr;
      gap: 20px;
    }

    .te-contact-watermark {
      top: 6%;
    }
  }

  @media (max-width: 480px) {
    .te-contact-watermark {
      display: none;
    }

    .te-contact-submit {
      width: 100%;
    }
  }
`;

const Contact = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState('idle');
  const [validationError, setValidationError] = useState('');

  const handleChange = (e) => {
    setValidationError('');
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (honeypot) return;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      return setValidationError('Please enter your full name (at least 2 characters).');
    }
    if (!validateEmail(formData.email)) {
      return setValidationError('Please enter a valid email address.');
    }
    if (!validatePhone(formData.phone)) {
      return setValidationError('Please enter a valid phone number.');
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      return setValidationError('Message must be at least 10 characters.');
    }

    const { allowed, wait } = checkRateLimit();
    if (!allowed) {
      setStatus('rate_limited');
      setTimeout(() => setStatus('idle'), 8000);
      return setValidationError(
        `Too many submissions. Please wait ${wait} minute${wait > 1 ? 's' : ''} before trying again.`
      );
    }

    setStatus('loading');
    setValidationError('');

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    const templateParams = {
      user_name: sanitize(formData.fullName),
      user_email: sanitize(formData.email),
      phone: sanitize(formData.phone),
      message: sanitize(formData.message),
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey).then(
      () => {
        setStatus('success');
        setFormData({ fullName: '', email: '', phone: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      },
      (error) => {
        console.error('EmailJS error:', error?.text ?? error);
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    );
  };

  return (
    <section id="contact" className="te-contact-section">
      <style dangerouslySetInnerHTML={{ __html: CONTACT_STYLES }} />

      {/* Background massive text */}
      <div className="te-contact-watermark" aria-hidden="true">
        <span className="te-contact-watermark-text">CONTACT</span>
      </div>

      <div className="te-contact-inner">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="te-contact-card"
        >
          <h3 className="te-contact-kicker">REACH US</h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full relative z-20">
            {/* Honeypot */}
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, width: 0 }}
            />

            <div className="te-contact-grid">
              {/* Left Column Fields */}
              <div className="te-contact-col">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="First & Last Name"
                  disabled={status === 'loading'}
                  className="contact-input te-contact-input"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Phone"
                  disabled={status === 'loading'}
                  className="contact-input te-contact-input"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email"
                  disabled={status === 'loading'}
                  className="contact-input te-contact-input"
                />

                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem', marginTop: '0.5rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    required
                    style={{ marginTop: '0.2rem', accentColor: '#7c3aed', width: '18px', height: '18px', flexShrink: 0 }}
                  />
                  <span style={{ fontSize: '0.85rem', lineHeight: 1.4, color: 'rgba(255,255,255,0.92)' }}>
                    I give TalentElla permission to contact me at this email address.
                  </span>
                </label>
              </div>

              {/* Right Column Fields */}
              <div className="te-contact-col" style={{ justifyContent: 'space-between' }}>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Type your message here"
                  disabled={status === 'loading'}
                  className="te-contact-textarea"
                />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.5, margin: 0 }}>
                    We value your privacy. For more details on how we handle your data, please review our{' '}
                    <a href="#footer" style={{ textDecoration: 'underline', color: 'white' }}>
                      Privacy Policy
                    </a>
                    .
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="te-contact-submit"
                    >
                      {status === 'loading' ? 'Sending...' : 'Send'}
                      {status !== 'loading' && <ArrowUpRight size={18} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {validationError && (
              <div style={{ color: 'white', background: 'rgba(255,0,0,0.2)', padding: '1rem', borderRadius: '10px', textAlign: 'center', marginTop: '0.5rem' }}>
                {validationError}
              </div>
            )}
            {status === 'success' && (
              <div style={{ color: 'white', background: 'rgba(255,255,255,0.2)', padding: '1rem', borderRadius: '10px', textAlign: 'center', marginTop: '0.5rem' }}>
                Success! Message received loud and clear.
              </div>
            )}
            {status === 'error' && (
              <div style={{ color: 'white', background: 'rgba(255,0,0,0.2)', padding: '1rem', borderRadius: '10px', textAlign: 'center', marginTop: '0.5rem' }}>
                Failed to route. Try sending an email directly.
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
