import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const InteractiveHero = ({
  bgText = 'PORTFOLIO',
  tagline1 = 'TALENTELLA',
  tagline2 = 'PORTFOLIO PAGE',
  heading = 'IMPACTFUL',
  cursiveOverlay = null,
  description = null,
  links = [],
  theme = 'dark',
  children = null,
}) => {
  const isLight = theme === 'light';
  const hasChildren = Boolean(children);

  return (
    <section
      style={{
        minHeight: '100vh',
        height: hasChildren ? 'auto' : '100vh',
        width: '100%',
        padding: hasChildren
          ? 'clamp(110px, 12vh, 140px) 20px clamp(48px, 6vh, 72px)'
          : 0,
        boxSizing: 'border-box',
        backgroundColor: isLight ? '#ffffff' : '#05001a',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Background Gradient & Huge Text */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isLight
            ? 'radial-gradient(circle at center, rgba(172, 88, 233, 0.12) 0%, rgba(255, 255, 255, 0.98) 70%)'
            : 'radial-gradient(circle at center, #3a0066 0%, #05001a 70%)',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '35vw',
          fontWeight: 900,
          color: isLight ? 'rgba(0, 0, 0, 0.03)' : 'rgba(170, 59, 255, 0.04)',
          whiteSpace: 'nowrap',
          zIndex: 0,
          fontFamily: "var(--font-space-grotesk), 'Space Grotesk', Impact, sans-serif",
          userSelect: 'none',
        }}
      >
        {bgText}
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'center',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Top Text */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.3rem',
            marginBottom: '1.5rem',
            padding: '0 16px',
          }}
        >
          <span
            style={{
              fontSize: '0.7rem',
              color: isLight ? '#7C3AED' : '#fff',
              fontWeight: 700,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            {tagline1}
          </span>
          <span
            style={{
              fontSize: '0.7rem',
              color: isLight ? '#555562' : '#fff',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
            }}
          >
            {tagline2}
          </span>
        </motion.div>

        {/* Main Text Container */}
        <div
          style={{
            position: 'relative',
            display: 'inline-block',
            maxWidth: '94vw',
            padding: '0 12px',
            boxSizing: 'border-box',
          }}
        >
          <motion.h1
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(2.4rem, 11vw, 10rem)',
              fontWeight: 900,
              margin: 0,
              lineHeight: 1,
              textTransform: 'uppercase',
              color: isLight ? '#7C3AED' : '#fff',
              fontFamily: 'Impact, sans-serif',
              transform: 'scaleY(1.5)',
              letterSpacing: '-0.02em',
              display: 'inline-block',
              maxWidth: '100%',
              wordBreak: 'break-word',
            }}
          >
            {heading}
          </motion.h1>

          {/* Cursive Overlay */}
          {cursiveOverlay && (
            <motion.div
              initial={{ opacity: 0, x: -30, rotate: -5 }}
              animate={{ opacity: 1, x: 0, rotate: -12 }}
              transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%) rotate(-12deg)',
                fontSize: 'clamp(2.6rem, 8vw, 7rem)',
                fontFamily: 'var(--font-great-vibes), "Great Vibes", "Brush Script MT", cursive',
                color: isLight ? '#AC58E9' : '#aa3bff',
                WebkitTextStroke: isLight ? '3px #ffffff' : '2px #fff',
                textShadow: isLight ? '0 4px 20px rgba(124, 58, 237, 0.35)' : 'none',
                whiteSpace: 'nowrap',
                zIndex: 3,
              }}
            >
              {cursiveOverlay}
            </motion.div>
          )}
        </div>

        {/* Bottom Text, Links & Optional CTAs */}
        {(description || links.length > 0 || hasChildren) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
            style={
              hasChildren
                ? {
                    marginTop: 'clamp(3.5rem, 8vh, 5.5rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '0 16px',
                    width: '100%',
                    boxSizing: 'border-box',
                  }
                : {
                    position: 'absolute',
                    bottom: '-20vh',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1.25rem',
                    padding: '0 20px',
                    width: '100%',
                    boxSizing: 'border-box',
                  }
            }
          >
            {description && (
              <p
                style={{
                  fontSize: hasChildren ? '0.85rem' : '0.68rem',
                  color: isLight ? '#4b5563' : '#fff',
                  fontWeight: isLight ? (hasChildren ? 500 : 600) : 400,
                  letterSpacing: hasChildren ? '0.01em' : '0.08em',
                  textAlign: 'center',
                  maxWidth: hasChildren ? '560px' : '480px',
                  lineHeight: 1.6,
                  textTransform: hasChildren ? 'none' : 'uppercase',
                  whiteSpace: 'pre-line',
                  margin: 0,
                }}
              >
                {typeof description === 'string'
                  ? description.replace(/\\n/g, '\n')
                  : description}
              </p>
            )}
            {links.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '1rem 2rem',
                }}
              >
                {links.map((link, idx) =>
                  link.url.startsWith('/') || link.url.startsWith('#') ? (
                    <Link
                      key={idx}
                      href={link.url}
                      style={{
                        color: isLight ? '#7C3AED' : '#fff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        textDecoration: 'underline',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {link.text}
                    </Link>
                  ) : (
                    <a
                      key={idx}
                      href={link.url}
                      style={{
                        color: isLight ? '#7C3AED' : '#fff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        textDecoration: 'underline',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {link.text}
                    </a>
                  )
                )}
              </div>
            )}
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default InteractiveHero;
