'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const FAQ_STYLES = `
  .te-faq-section {
    padding: clamp(56px, 7vw, 100px) clamp(20px, 5vw, 48px);
    background-color: #ffffff;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  .te-faq-layout {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    flex-direction: row;
    gap: clamp(32px, 6vw, 120px);
    align-items: flex-start;
  }

  .te-faq-left {
    flex: 1.5;
    width: 100%;
    position: sticky;
    top: 100px;
    text-align: left;
  }

  .te-faq-kicker {
    font-weight: 800;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    font-size: 0.65rem;
    display: block;
    margin-bottom: 0.75rem;
    color: #ac58e9;
  }

  .te-faq-heading {
    font-size: clamp(2.2rem, 4.6vw, 4.2rem);
    font-weight: 900;
    line-height: 0.94;
    color: #0f1015;
    margin: 0 0 1.2rem 0;
    text-transform: uppercase;
    letter-spacing: -0.04em;
    font-family: var(--font-plus-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif;
  }

  .te-faq-heading-accent {
    color: #ac58e9;
    font-family: 'Bespoke Serif', Georgia, serif;
    font-style: italic;
    font-weight: 400;
    text-transform: none;
    letter-spacing: -0.01em;
    padding-right: 0.06em;
  }

  .te-faq-sub {
    color: #555562;
    font-size: 0.95rem;
    line-height: 1.55;
    margin: 0 0 2rem 0;
    max-width: 320px;
  }

  .te-faq-cta {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 46px;
    padding: 0.9rem 2rem;
    border-radius: 100px;
    background: #ac58e9;
    color: #ffffff;
    border: none;
    font-weight: 800;
    font-size: 0.8rem;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    letter-spacing: 0.05em;
    transition: transform 0.25s ease, background-color 0.25s ease;
  }

  .te-faq-cta:hover {
    background-color: #7c3aed;
    transform: scale(1.03);
  }

  .te-faq-right {
    flex: 2.5;
    width: 100%;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  .te-faq-item {
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  }

  .te-faq-trigger {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: clamp(22px, 2.5vw, 32px) 0;
    background: none;
    border: none;
    cursor: pointer;
    color: #0f1015;
    text-align: left;
  }

  .te-faq-question {
    font-size: clamp(0.9rem, 1.1vw, 0.98rem);
    font-weight: 800;
    margin: 0;
    text-transform: uppercase;
    transition: color 0.25s ease;
    line-height: 1.4;
    font-family: var(--font-plus-jakarta), 'Plus Jakarta Sans', system-ui, sans-serif;
  }

  .te-faq-answer {
    color: #555562;
    font-size: 0.92rem;
    line-height: 1.65;
    padding-bottom: clamp(22px, 2.5vw, 32px);
    margin: 0;
    max-width: 100%;
  }

  @media (max-width: 900px) {
    .te-faq-layout {
      flex-direction: column;
      gap: 2.5rem;
    }

    .te-faq-left {
      position: static;
      text-align: center;
      margin-bottom: 0.5rem;
    }

    .te-faq-sub {
      max-width: 480px;
      margin: 0 auto 1.75rem auto;
    }
  }
`;

const HomeFAQ = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(null);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section id="faq" className="te-faq-section">
      <style dangerouslySetInnerHTML={{ __html: FAQ_STYLES }} />

      <div className="te-faq-layout">
        {/* Left Column: Title & CTA */}
        <div className="te-faq-left">
          <span className="te-faq-kicker">Inquiry &amp; Support</span>
          <h2 className="te-faq-heading">
            QUESTIONS
            <br />
            <span className="te-faq-heading-accent">Answered</span>
          </h2>
          <p className="te-faq-sub">
            Have a specific query? Our experts are here to provide the clarity you need.
          </p>
          <Link href="/#contact" className="te-faq-cta">
            Ask a Question
          </Link>
        </div>

        {/* Right Column: Accordion */}
        <div className="te-faq-right">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="te-faq-item">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="te-faq-trigger"
                >
                  <h3
                    className="te-faq-question"
                    style={{ color: isOpen ? '#AC58E9' : '#0f1015' }}
                  >
                    {faq.question}
                  </h3>
                  <span
                    style={{
                      fontSize: '1.25rem',
                      color: isOpen ? '#AC58E9' : 'rgba(0,0,0,0.35)',
                      fontWeight: 300,
                      transition: 'color 0.25s ease',
                      flexShrink: 0,
                    }}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p className="te-faq-answer">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;
