'use client';

import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { useState, useMemo, useRef, useEffect } from 'react';

const getPosterUrl = (item) => {
  if (item?.image) return item.image?.src || item.image;
  const content = item?.content;
  if (!content) return undefined;
  if (content.includes('cloudinary.com')) {
    let poster = content.replace(/\.mp4$/, '.jpg');
    if (poster.includes('/video/upload/')) {
      poster = poster.replace('/video/upload/', '/video/upload/so_1.0/');
    }
    return poster;
  }
  return undefined;
};

const PortfolioVideoTile = ({ item, isLandscape, onSelect }) => {
  const tileRef = useRef(null);
  const videoRef = useRef(null);
  const isNearViewport = useInView(tileRef, { once: true, margin: '250px' });
  const isVisible = useInView(tileRef, { amount: 0.2 });
  const posterUrl = useMemo(() => getPosterUrl(item), [item]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !isNearViewport) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isVisible && !prefersReducedMotion) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  }, [isNearViewport, isVisible]);

  return (
    <div
      ref={tileRef}
      onClick={() => onSelect(item.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item.id);
        }
      }}
      className={`portfolio-bento-card ${
        isLandscape ? 'portfolio-card-landscape' : 'portfolio-card-portrait'
      }`}
    >
      {item.type === 'video' ? (
        isNearViewport ? (
          <video
            ref={videoRef}
            src={item.content}
            poster={posterUrl}
            loop
            muted
            playsInline
            preload="none"
            className="portfolio-card-video"
          />
        ) : null
      ) : (
        <img
          src={item.content}
          alt={item.title}
          loading="lazy"
          decoding="async"
          className="portfolio-card-video"
        />
      )}
      <div className="portfolio-card-overlay" />

      <div className="portfolio-card-text">
        <span className="portfolio-card-category">
          {item.category || 'VIDEO PRODUCTION'}
        </span>
        <h3 className="portfolio-card-title">{item.title}</h3>
        {item.description && (
          <p className="portfolio-card-desc">{item.description}</p>
        )}
      </div>

      <div className="portfolio-card-arrow">
        <ArrowUpRight size={18} />
      </div>
    </div>
  );
};

const SocialMediaPortfolio = ({ portfolio }) => {
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (!selectedId) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedId]);

  // Interweave portrait and landscape items into a balanced grid pattern
  const mixedPortfolio = useMemo(() => {
    if (!portfolio || portfolio.length === 0) return [];

    const portraits = [...portfolio.filter((item) => item.orientation !== 'landscape')];
    const landscapes = [...portfolio.filter((item) => item.orientation === 'landscape')];

    const mixed = [];
    let pIdx = 0;
    let lIdx = 0;

    if (portraits[pIdx]) mixed.push(portraits[pIdx++]);
    if (landscapes[lIdx]) mixed.push(landscapes[lIdx++]);

    if (landscapes[lIdx]) mixed.push(landscapes[lIdx++]);
    if (portraits[pIdx]) mixed.push(portraits[pIdx++]);

    for (let i = 0; i < 3; i++) {
      if (portraits[pIdx]) mixed.push(portraits[pIdx++]);
    }

    while (pIdx < portraits.length) {
      mixed.push(portraits[pIdx++]);
    }
    while (lIdx < landscapes.length) {
      mixed.push(landscapes[lIdx++]);
    }

    return mixed;
  }, [portfolio]);

  if (!portfolio || portfolio.length === 0) return null;

  const selectedItem = portfolio.find((item) => item.id === selectedId);
  const selectedIsLandscape = selectedItem?.orientation === 'landscape';

  return (
    <div style={{ position: 'relative', width: '100%', backgroundColor: 'transparent', padding: '30px 0' }}>
      <style dangerouslySetInnerHTML={{ __html: `
        .portfolio-grid-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          grid-auto-flow: dense;
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        .portfolio-bento-card {
          position: relative;
          border-radius: 24px;
          background-color: #0e0e11;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 24px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .portfolio-bento-card:hover {
          border-color: rgba(172, 88, 233, 0.35);
          box-shadow: 0 20px 40px rgba(172, 88, 233, 0.15);
        }

        .portfolio-card-portrait {
          grid-column: span 1;
          grid-row: span 2;
          min-height: 480px;
        }

        .portfolio-card-landscape {
          grid-column: span 2;
          grid-row: span 1;
          min-height: 230px;
        }

        .portfolio-card-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.55;
          pointer-events: none;
          transition: opacity 0.4s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .portfolio-bento-card:hover .portfolio-card-video {
          opacity: 0.9;
          transform: scale(1.05);
        }

        .portfolio-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.25) 60%, transparent 100%);
          pointer-events: none;
          z-index: 10;
        }

        .portfolio-card-text {
          position: relative;
          z-index: 20;
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: left;
        }

        .portfolio-card-category {
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #AC58E9;
        }

        .portfolio-card-title {
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: -0.015em;
          color: #ffffff;
          margin: 0;
          line-height: 1.2;
          transition: color 0.3s ease;
        }

        .portfolio-bento-card:hover .portfolio-card-title {
          color: #AC58E9;
        }

        .portfolio-card-desc {
          font-size: 12px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.55);
          line-height: 1.5;
          margin: 4px 0 0 0;
          max-width: 92%;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .portfolio-card-arrow {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 20;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          opacity: 0;
          transform: translateY(6px);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .portfolio-bento-card:hover .portfolio-card-arrow {
          opacity: 1;
          transform: translateY(0);
          background: #AC58E9;
          border-color: #AC58E9;
          box-shadow: 0 0 15px rgba(172, 88, 233, 0.4);
        }

        @media (max-width: 1024px) {
          .portfolio-grid-container {
            grid-template-columns: repeat(2, 1fr);
          }
          .portfolio-card-portrait {
            min-height: 420px;
          }
          .portfolio-card-landscape {
            min-height: 200px;
          }
        }

        @media (max-width: 768px) {
          .portfolio-grid-container {
            grid-template-columns: 1fr;
            padding: 0 16px;
          }
          .portfolio-card-portrait, .portfolio-card-landscape {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
            min-height: 260px !important;
          }
        }
      ` }} />

      {/* Bento Grid Layout Container */}
      <div className="portfolio-grid-container select-none">
        {mixedPortfolio.map((item) => (
          <PortfolioVideoTile
            key={item.id}
            item={item}
            isLandscape={item.orientation === 'landscape'}
            onSelect={setSelectedId}
          />
        ))}
      </div>

      {/* Pop-out Modal Overlay and Video Player */}
      <AnimatePresence>
        {selectedId && selectedItem && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'rgba(0,0,0,0.92)',
                backdropFilter: 'blur(16px)',
                zIndex: 1000,
              }}
            />
            <div
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 1001,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none',
                padding: 'clamp(14px, 3vw, 32px)',
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                style={{
                  width: '100%',
                  maxWidth: selectedIsLandscape ? '920px' : '420px',
                  aspectRatio: selectedIsLandscape ? '16 / 9' : '9 / 16',
                  maxHeight: '85vh',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  backgroundColor: '#0b0b0e',
                  pointerEvents: 'auto',
                  position: 'relative',
                  boxShadow: '0 32px 90px rgba(0,0,0,0.85)',
                }}
              >
                {selectedItem.type === 'video' ? (
                  <video
                    src={selectedItem.content}
                    autoPlay
                    controls
                    playsInline
                    preload="metadata"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <img
                    src={selectedItem.content}
                    alt={selectedItem.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    loading="lazy"
                    decoding="async"
                  />
                )}

                {/* Modal Close Button */}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Close video"
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1rem',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.65)',
                    border: '1px solid rgba(255,255,255,0.28)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backdropFilter: 'blur(10px)',
                    zIndex: 10,
                  }}
                >
                  <X size={20} />
                </button>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SocialMediaPortfolio;
