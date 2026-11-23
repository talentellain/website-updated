'use client';

import React, { useRef, useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight, Play, X, ChevronLeft, ChevronRight, MessageCircle, Monitor, Smartphone, Lock, RotateCw, Share, BookOpen, Copy, Globe, Eye, Sparkles } from 'lucide-react';
import SEO from '../components/SEO';
import InteractiveHero from '../components/InteractiveHero';
import { servicesData } from '../data/servicesData';
import onepieceImg from '../assets/onepiece.png';
import k72Img from '../assets/K72.png';

const allFeatured = [
  { id: 1, title: 'Symetra Main', category: 'ENTERPRISE', image: '/projects/image copy.png', link: 'https://www.simetratech.com', metrics: '🚀 +40% Conversion', challenge: 'Symetra needed a scalable enterprise platform to handle a massive influx of user data securely without compromising speed.', solution: 'We built a high-performance Next.js architecture with server-side rendering and a robust headless CMS backend.', techStack: ['Next.js', 'React', 'Node.js', 'AWS'] },
  { id: 2, title: 'Velora Artisan', category: 'E-COMMERCE', image: '/projects/velora.jpg', link: 'https://vellora-bdhj.vercel.app/', orientation: 'landscape', metrics: '✨ 3D Artisan Experience', challenge: 'Velora needed an immersive, luxury 3D product showcase for their handcrafted wild blueberry artisan jam that elevates brand prestige and drives direct-to-consumer engagement.', solution: 'Engineered an interactive 3D digital experience with kinetic typography, fluid scroll storytelling, and an editorial product sanctuary presentation.', techStack: ['Next.js', 'Three.js', 'GSAP', 'Tailwind'] },
  { id: 3, title: 'Zobiit', category: 'WEB DEVELOPMENT', image: '/projects/zobiit.png', link: 'https://www.zobiit.com/', metrics: '📈 2M+ Pageviews/mo', challenge: 'Zobiit required a blazingly fast content delivery site with highly complex filtering and dynamic routing.', solution: 'Implemented a statically generated site with edge caching and a highly optimized image delivery pipeline.', techStack: ['Next.js', 'Tailwind', 'Vercel'] },
  { id: 4, title: 'Brand R.Comm', category: 'BRAND IDENTITY', image: '/projects/brandrcomm.jpg', link: 'https://www.brandrcomm.com/', orientation: 'landscape', metrics: '🏆 Agri Summit 2026', challenge: "Brand R.Comm needed a high-impact digital platform for India's 4th Edition Agriculture & Rural Communication Summit & Awards to command authority and scale delegate registrations.", solution: 'Architected a high-converting summit portal with event countdowns, delegate onboarding flows, and speaker & sponsor showcase modules.', techStack: ['Next.js', 'React', 'Tailwind', 'Node.js'] },
  { id: 5, title: 'EcoServeDev', category: 'WEB DEVELOPMENT', image: '/thubnail-website/image copy 2.png', link: 'https://www.ecoservedev.org/homepage', orientation: 'landscape', metrics: '🌱 +200% Donations', challenge: 'An environmental NGO needed a modern platform to drive donations and volunteer sign-ups.', solution: 'Built an inspiring, accessible website with clear calls-to-action and a seamless donation integration.', techStack: ['Next.js', 'React', 'Node.js'] },
  { id: 6, title: 'Trenvity', category: 'CREATIVE DEV', image: '/thubnail-website/image copy.png', link: 'https://trenvity.vercel.app/', metrics: '✨ Awwwards Nominee', challenge: 'Trenvity wanted a boundary-pushing creative portfolio that felt like an interactive art exhibit rather than a standard website.', solution: 'Developed a custom WebGL experience using Three.js and GSAP for buttery smooth scroll animations and 3D interactions.', techStack: ['Three.js', 'GSAP', 'React'] },
  { id: 7, title: 'One Piece OG', category: 'E-COMMERCE', image: '/thubnail-website/image.png', link: 'https://one-piece-og.vercel.app/', metrics: '💰 3x Sales Growth', challenge: 'The client needed an immersive, anime-themed e-commerce experience that captured the essence of the brand while maintaining high conversion rates.', solution: 'Created a visually striking, animation-heavy storefront using Framer Motion and an optimized Shopify backend.', techStack: ['React', 'Framer Motion', 'Shopify'] },
  { id: 8, title: 'Snail Integral', category: 'WEB DEVELOPMENT', image: '/projects/snailintegral.jpg', link: 'https://www.snailintegral.com/', orientation: 'landscape', metrics: '📣 60+ Brand Clients', challenge: 'Snail Integral required an authoritative, high-trust digital presence representing their communications leadership across agriculture, corporate, and government sectors.', solution: 'Designed and engineered an immersive modern web platform featuring dynamic storytelling, case study spotlights, and clear client conversion pathways.', techStack: ['React', 'Next.js', 'Tailwind', 'Framer Motion'] },
  { id: 9, title: 'Thrifty Clothing', category: 'WEB DEVELOPMENT', image: '/projects/image.png', link: 'https://thrifty-clothing-frontend.vercel.app/home', metrics: '🛍️ +55% Cart Value', challenge: 'A vintage clothing brand needed a fast, trendy e-commerce platform that appealed to Gen-Z shoppers.', solution: 'Built a mobile-first, highly responsive storefront with instant search, dynamic filtering, and a seamless checkout flow.', techStack: ['Next.js', 'Tailwind', 'Stripe'] },
  { id: 10, title: 'K27 Animation', category: 'BRAND IDENTITY', image: k72Img, link: 'https://react-animated-web-l9i8.vercel.app/', metrics: '🎨 100% Rebrand', challenge: 'K27 needed a complete visual overhaul and a new digital identity that communicated their cutting-edge technology.', solution: 'Designed a comprehensive brand system and applied it to a highly animated, engaging landing page.', techStack: ['Figma', 'React', 'GSAP'] },
  { id: 11, title: 'Adidas Concept', category: 'MOTION DESIGN', image: '/projects/addidas.png', link: 'https://addidas-animated.vercel.app/', metrics: '🔥 Viral Concept', challenge: 'Create an unofficial, highly kinetic conceptual landing page for Adidas to showcase our motion design capabilities.', solution: 'Leveraged advanced scroll-jacking and complex CSS animations to create a highly dynamic product showcase.', techStack: ['HTML/CSS', 'GSAP', 'JavaScript'] },
  { id: 12, title: 'One Piece', category: 'E-COMMERCE', image: onepieceImg, link: 'https://one-piece-eight-henna.vercel.app/', metrics: '⚡ 99/100 Lighthouse', challenge: 'Build a high-performance e-commerce prototype that loads instantly even with heavy image assets.', solution: 'Utilized Next.js image optimization and lazy loading to achieve near-perfect performance scores.', techStack: ['Next.js', 'React'] },
  { id: 13, title: 'Astro Portfolio', category: 'CREATIVE DEV', image: '/projects/astro-portfolio.png', link: 'https://astro-portfolio-opal-ten.vercel.app/', metrics: '🌌 10k+ Visitors', challenge: 'Develop a space-themed creative portfolio that feels expansive and immersive.', solution: 'Implemented custom particle systems and parallax scrolling to simulate deep space navigation.', techStack: ['React', 'Three.js'] },
  { id: 14, title: 'Ring Portfolio', category: 'UX/UI DESIGN', image: '/projects/rig.png', link: 'https://ring-portfolio.vercel.app/', metrics: '💎 Premium UI', challenge: 'Design a sleek, minimalist portfolio for a high-end jewelry brand.', solution: 'Focused on micro-interactions, elegant typography, and high-resolution imagery to convey luxury.', techStack: ['Figma', 'Next.js'] },
  { id: 15, title: 'Digniteq', category: 'BRAND IDENTITY', image: '/projects/digniteq.png', link: 'https://www.digniteq.in', metrics: '🚀 B2B Growth', challenge: 'Digniteq needed a professional corporate identity and website to attract enterprise clients.', solution: 'Delivered a clean, authoritative brand guidelines package and a fast, accessible corporate website.', techStack: ['React', 'Tailwind'] },
];

const categoryColors = {
  'E-COMMERCE': '#AC58E9',
  'BRAND IDENTITY': '#AC58E9',
  'WEB DEVELOPMENT': '#AC58E9',
  'ENTERPRISE': '#AC58E9',
  'CREATIVE DEV': '#AC58E9',
  'MOTION DESIGN': '#AC58E9',
  'UX/UI DESIGN': '#AC58E9',
  'INSTAGRAM REELS': '#AC58E9',
  'VIDEO SHOOTING': '#AC58E9',
  'VIDEO EDITING': '#AC58E9',
  'SMM CAMPAIGN': '#AC58E9',
};

const topFeatured = allFeatured.slice(0, 5);
const remainingFeatured = allFeatured.slice(5);

const HorizontalWork = ({ setSelectedProject }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end']
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [deviceView, setDeviceView] = useState('desktop'); // 'desktop' | 'mobile'
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimerRef = useRef(null);
  const [loadedIframes, setLoadedIframes] = useState({});
  const [isMobile, setIsMobile] = useState(false);
  const [metrics, setMetrics] = useState({ cardWidth: 980, gap: 42, distance: 4088, padding: 360 });

  // Disable iframe pointer events while scrolling to guarantee 60fps silky smooth carousel motion
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', () => {
      setIsScrolling(true);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    });
    return () => {
      unsubscribe();
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, [scrollYProgress]);

  useEffect(() => {
    const updateMetrics = () => {
      const mob = window.innerWidth < 768;
      setIsMobile(mob);
      if (deviceView === 'mobile') {
        const cardW = mob ? 152 : 196;
        const gap = mob ? 14 : 32;
        const padding = (window.innerWidth - cardW) / 2;
        const distance = 4 * (cardW + gap);
        setMetrics({ cardWidth: cardW, gap, distance, padding });
      } else {
        if (mob) {
          const cardW = Math.round(Math.min(340, window.innerWidth * 0.88));
          const gap = 14;
          const padding = (window.innerWidth - cardW) / 2;
          const distance = 4 * (cardW + gap);
          setMetrics({ cardWidth: cardW, gap, distance, padding });
        } else {
          // Perfectly proportioned 16:10 MacBook display mockup with comfortable vertical margins
          const maxScreenH = Math.min(360, Math.max(260, window.innerHeight - 310));
          const cardW = Math.round(Math.min(640, Math.max(480, maxScreenH * 1.6)));
          const gap = 36;
          const padding = (window.innerWidth - cardW) / 2;
          const distance = 4 * (cardW + gap);
          setMetrics({ cardWidth: cardW, gap, distance, padding });
        }
      }
    };

    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, [deviceView]);

  const startThreshold = 0.08;
  const endThreshold = 0.92;

  // Direct transform mapping eliminates spring overhead entirely
  const x = useTransform(scrollYProgress, [startThreshold, endThreshold], [0, -metrics.distance], { clamp: true });

  // Throttle activeIndex updates
  const lastIndexRef = useRef(0);
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      let idx;
      if (v <= startThreshold) {
        idx = 0;
      } else if (v >= endThreshold) {
        idx = topFeatured.length - 1;
      } else {
        const normalized = (v - startThreshold) / (endThreshold - startThreshold);
        idx = Math.min(topFeatured.length - 1, Math.max(0, Math.round(normalized * (topFeatured.length - 1))));
      }
      if (idx !== lastIndexRef.current) {
        lastIndexRef.current = idx;
        setActiveIndex(idx);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollToCard = (index) => {
    if (!targetRef.current) return;
    const sectionTop = targetRef.current.offsetTop;
    const sectionScrollable = targetRef.current.offsetHeight - window.innerHeight;
    if (sectionScrollable <= 0) return;

    let targetP;
    if (index <= 0) {
      targetP = 0.04;
    } else if (index >= topFeatured.length - 1) {
      targetP = 0.96;
    } else {
      const t = index / (topFeatured.length - 1);
      targetP = startThreshold + t * (endThreshold - startThreshold);
    }

    window.scrollTo({ top: sectionTop + targetP * sectionScrollable, behavior: 'smooth' });
  };

  return (
    <section 
      id="featured-showcase"
      ref={targetRef} 
      style={{ 
        height: isMobile ? '280vh' : '360vh', 
        position: 'relative', 
        background: '#ffffff', 
        borderTop: '1px solid rgba(0,0,0,0.06)',
        willChange: 'transform'
      }}
    >
      <div style={{
        position: 'sticky',
        top: 0,
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        paddingTop: isMobile ? '68px' : '82px',
        paddingBottom: isMobile ? '8px' : '14px',
        boxSizing: 'border-box',
        overflow: 'hidden',
        zIndex: 1
      }}>
        {/* Showcase Header */}
        <div style={{
          width: '100%',
          maxWidth: isMobile ? '92%' : 'min(92%, 980px)',
          margin: '0 auto',
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: isMobile ? '0.55rem' : '0.85rem',
          zIndex: 10,
          gap: isMobile ? '0.45rem' : '1rem'
        }}>
          {/* Top Row on Mobile: Featured Work badge on Left, Prev/Next on Right */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: isMobile ? '100%' : 'auto',
            gap: '0.75rem',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.32rem 0.8rem',
                borderRadius: '100px',
                backgroundColor: 'rgba(172, 88, 233, 0.1)',
                border: '1px solid rgba(172, 88, 233, 0.25)',
                color: '#7C3AED',
                fontSize: isMobile ? '0.66rem' : '0.74rem',
                fontWeight: 800,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                flexShrink: 0
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#7C3AED', display: 'inline-block' }} />
                Featured Work
              </span>
              <span style={{
                fontSize: isMobile ? '0.72rem' : '0.82rem',
                color: '#6b7280',
                fontWeight: 700,
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
                flexShrink: 0
              }}>
                0{activeIndex + 1} <span style={{ opacity: 0.4 }}>/ 0{topFeatured.length}</span>
              </span>
            </div>

            {/* Mobile Arrows in Row 1 */}
            {isMobile && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexShrink: 0 }}>
                <button
                  onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  style={{
                    width: '32px', height: '32px',
                    borderRadius: '50%', border: '1px solid rgba(0,0,0,0.12)',
                    backgroundColor: activeIndex === 0 ? 'rgba(0,0,0,0.02)' : '#ffffff',
                    color: activeIndex === 0 ? '#9ca3af' : '#0f1015',
                    cursor: activeIndex === 0 ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s ease', opacity: activeIndex === 0 ? 0.35 : 1
                  }}
                >
                  <ChevronLeft size={16} strokeWidth={2.4} />
                </button>
                <button
                  onClick={() => scrollToCard(Math.min(topFeatured.length - 1, activeIndex + 1))}
                  disabled={activeIndex === topFeatured.length - 1}
                  aria-label="Next project"
                  style={{
                    width: '32px', height: '32px',
                    borderRadius: '50%', border: '1px solid rgba(0,0,0,0.12)',
                    backgroundColor: activeIndex === topFeatured.length - 1 ? 'rgba(0,0,0,0.02)' : '#ffffff',
                    color: activeIndex === topFeatured.length - 1 ? '#9ca3af' : '#0f1015',
                    cursor: activeIndex === topFeatured.length - 1 ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s ease', opacity: activeIndex === topFeatured.length - 1 ? 0.35 : 1
                  }}
                >
                  <ChevronRight size={16} strokeWidth={2.4} />
                </button>
              </div>
            )}
          </div>

          {/* Device Mockup Toggle (Desktop Screen 🖥️ vs Phone Dummy 📱) */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '3px',
            borderRadius: '100px',
            backgroundColor: '#f1f5f9',
            border: '1px solid rgba(0,0,0,0.08)',
            gap: '2px',
            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.04)',
            alignSelf: isMobile ? 'center' : 'auto',
            flexShrink: 0
          }}>
            <button
              type="button"
              onClick={() => setDeviceView('desktop')}
              aria-label="Desktop screen preview"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: isMobile ? '4px 10px' : '6px 14px',
                borderRadius: '100px',
                border: 'none',
                cursor: 'pointer',
                fontSize: isMobile ? '0.7rem' : '0.75rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                backgroundColor: deviceView === 'desktop' ? '#0f172a' : 'transparent',
                color: deviceView === 'desktop' ? '#ffffff' : '#64748b',
                boxShadow: deviceView === 'desktop' ? '0 2px 8px rgba(15,23,42,0.2)' : 'none',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <Monitor size={isMobile ? 12 : 14} strokeWidth={2.4} />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceView('mobile')}
              aria-label="Phone dummy screen preview"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: isMobile ? '4px 10px' : '6px 14px',
                borderRadius: '100px',
                border: 'none',
                cursor: 'pointer',
                fontSize: isMobile ? '0.7rem' : '0.75rem',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                backgroundColor: deviceView === 'mobile' ? '#7C3AED' : 'transparent',
                color: deviceView === 'mobile' ? '#ffffff' : '#64748b',
                boxShadow: deviceView === 'mobile' ? '0 2px 8px rgba(124,58,237,0.3)' : 'none',
                transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <Smartphone size={isMobile ? 12 : 14} strokeWidth={2.4} />
              <span>{isMobile ? 'Phone' : 'Phone Dummy'}</span>
            </button>
          </div>

          {/* Desktop Only: Arrows on right */}
          {!isMobile && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexShrink: 0 }}>
              <button
                onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                style={{
                  width: '34px', height: '34px',
                  borderRadius: '50%', border: '1px solid rgba(0,0,0,0.12)',
                  backgroundColor: activeIndex === 0 ? 'rgba(0,0,0,0.02)' : '#ffffff',
                  color: activeIndex === 0 ? '#9ca3af' : '#0f1015',
                  cursor: activeIndex === 0 ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s ease', opacity: activeIndex === 0 ? 0.35 : 1
                }}
              >
                <ChevronLeft size={18} strokeWidth={2.4} />
              </button>
              <button
                onClick={() => scrollToCard(Math.min(topFeatured.length - 1, activeIndex + 1))}
                disabled={activeIndex === topFeatured.length - 1}
                aria-label="Next project"
                style={{
                  width: '34px', height: '34px',
                  borderRadius: '50%', border: '1px solid rgba(0,0,0,0.12)',
                  backgroundColor: activeIndex === topFeatured.length - 1 ? 'rgba(0,0,0,0.02)' : '#ffffff',
                  color: activeIndex === topFeatured.length - 1 ? '#9ca3af' : '#0f1015',
                  cursor: activeIndex === topFeatured.length - 1 ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.2s ease', opacity: activeIndex === topFeatured.length - 1 ? 0.35 : 1
                }}
              >
                <ChevronRight size={18} strokeWidth={2.4} />
              </button>
            </div>
          )}
        </div>

        {/* Horizontal Motion Track — GPU-composited translate only */}
        <motion.div 
          style={{ 
            x,
            display: 'flex', 
            gap: `${metrics.gap}px`, 
            paddingLeft: `${metrics.padding}px`, 
            paddingRight: `${metrics.padding}px`, 
            width: 'max-content',
            alignItems: 'center',
            alignSelf: 'flex-start',
            willChange: 'transform'
          }}
        >
          {topFeatured.map((project, i) => {
            const isCurrent = activeIndex === i;
            const categoryColor = categoryColors[project.category] || '#AC58E9';
            const cleanUrl = project.link ? project.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '') : 'simetratech.com';

            // Exact scaling math for responsive desktop preview inside MacBook screen
            const DESKTOP_REF_W = 1280;
            const desktopInnerW = Math.max(280, metrics.cardWidth - 5);
            const desktopScale = desktopInnerW / DESKTOP_REF_W;

            // Exact scaling math for phone dummy
            const PHONE_REF_W = 375;
            const phoneInnerW = isMobile ? 142 : 174;
            const phoneScale = phoneInnerW / PHONE_REF_W;

            return (
              <div
                key={project.id}
                onClick={() => { if (!isCurrent) scrollToCard(i); }}
                style={{
                  width: `${metrics.cardWidth}px`,
                  flexShrink: 0,
                  position: 'relative',
                  cursor: isCurrent ? 'default' : 'pointer',
                  userSelect: 'none',
                  transform: `scale(${isCurrent ? 1 : 0.91})`,
                  opacity: isCurrent ? 1 : 0.35,
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease',
                  willChange: 'transform, opacity'
                }}
              >
                {deviceView === 'mobile' ? (
                  /* ── PHONE DUMMY MODE: REALISTIC IPHONE 15 PRO MOCKUP (REDUCED HEIGHT) ── */
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    paddingTop: '0.15rem'
                  }}>
                    {/* Realistic iPhone Chassis with Side Buttons */}
                    <div style={{
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {/* Left Side Buttons */}
                      <div style={{ position: 'absolute', left: '-3.5px', top: '22%', width: '2.5px', height: '14px', backgroundColor: '#64748b', borderRadius: '2px 0 0 2px' }} />
                      <div style={{ position: 'absolute', left: '-3.5px', top: '30%', width: '2.5px', height: '28px', backgroundColor: '#64748b', borderRadius: '2px 0 0 2px' }} />
                      <div style={{ position: 'absolute', left: '-3.5px', top: '40%', width: '2.5px', height: '28px', backgroundColor: '#64748b', borderRadius: '2px 0 0 2px' }} />

                      {/* Right Side Button */}
                      <div style={{ position: 'absolute', right: '-3.5px', top: '32%', width: '2.5px', height: '38px', backgroundColor: '#64748b', borderRadius: '0 2px 2px 0' }} />

                      {/* Phone Body (Reduced Height: 360px desktop / 295px mobile) */}
                      <div style={{
                        position: 'relative',
                        height: isMobile ? '295px' : '360px',
                        width: isMobile ? '148px' : '180px',
                        borderRadius: isMobile ? '24px' : '30px',
                        backgroundColor: '#000000',
                        border: '2.5px solid #718096',
                        boxShadow: isCurrent 
                          ? '0 0 0 2.5px #1e293b, 0 24px 60px -12px rgba(0,0,0,0.45), 0 6px 16px rgba(0,0,0,0.16)' 
                          : '0 0 0 2px #334155, 0 12px 28px -8px rgba(0,0,0,0.22)',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        transition: 'box-shadow 0.3s ease'
                      }}>
                        {/* Top Notch & Status Bar */}
                        <div style={{
                          position: 'relative',
                          backgroundColor: '#000000',
                          paddingTop: '3px',
                          paddingBottom: '2px',
                          zIndex: 30
                        }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '2px 10px 0',
                            fontSize: '9px',
                            fontWeight: 700,
                            color: '#ffffff',
                            fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", system-ui, sans-serif'
                          }}>
                            <span>9:09</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                              <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1px', height: '7px' }}>
                                <span style={{ width: '1.5px', height: '2px', backgroundColor: '#ffffff', borderRadius: '0.5px' }} />
                                <span style={{ width: '1.5px', height: '3.5px', backgroundColor: '#ffffff', borderRadius: '0.5px' }} />
                                <span style={{ width: '1.5px', height: '5px', backgroundColor: '#ffffff', borderRadius: '0.5px' }} />
                                <span style={{ width: '1.5px', height: '6.5px', backgroundColor: '#ffffff', borderRadius: '0.5px' }} />
                              </div>
                              <span style={{ fontSize: '7.5px', fontWeight: 800, letterSpacing: '0.04em' }}>5G</span>
                              <div style={{
                                width: '13px',
                                height: '7px',
                                border: '1px solid rgba(255,255,255,0.85)',
                                borderRadius: '2px',
                                padding: '1px',
                                display: 'flex',
                                alignItems: 'center',
                                position: 'relative'
                              }}>
                                <div style={{ width: '75%', height: '100%', backgroundColor: '#ffffff', borderRadius: '1px' }} />
                              </div>
                            </div>
                          </div>

                          {/* Notch Cutout */}
                          <div style={{
                            position: 'absolute',
                            top: 0,
                            left: '50%',
                            transform: 'translateX(-50%)',
                            width: isMobile ? '68px' : '76px',
                            height: '14px',
                            backgroundColor: '#000000',
                            borderRadius: '0 0 10px 10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 35
                          }}>
                            <div style={{ width: '24px', height: '2px', backgroundColor: '#1c1c1e', borderRadius: '2px' }} />
                            <div style={{
                              position: 'absolute',
                              right: '14px',
                              width: '4.5px',
                              height: '4.5px',
                              borderRadius: '50%',
                              backgroundColor: '#0c1b29',
                              border: '1px solid #1e293b'
                            }} />
                          </div>
                        </div>

                        {/* Phone Screen Body */}
                        <div style={{
                          position: 'relative',
                          flex: 1,
                          width: '100%',
                          overflow: 'hidden',
                          backgroundColor: '#0a0a0f'
                        }}>
                          {/* High-res Screenshot (ALWAYS visible underneath, zero white flash) */}
                          <Image
                            src={project.image?.src || project.image}
                            alt={`${project.title} Phone Preview`}
                            fill
                            sizes="280px"
                            style={{ objectFit: 'cover', objectPosition: 'center top' }}
                            priority={i <= 1}
                          />

                          {/* Full Interactive Live Website in Phone Dummy */}
                          {isCurrent && project.link && (
                            <iframe
                              src={project.link}
                              title={`${project.title} iPhone Screen`}
                              scrolling="yes"
                              allow="accelerometer; autoplay; camera; gyroscope; payment; web-share"
                              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                              onLoad={() => {
                                setTimeout(() => {
                                  setLoadedIframes(prev => ({ ...prev, [`mobile-${project.id}`]: true }));
                                }, 450);
                              }}
                              style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: `${PHONE_REF_W}px`,
                                height: `${100 / phoneScale}%`,
                                transform: `scale(${phoneScale})`,
                                transformOrigin: 'top left',
                                border: 'none',
                                zIndex: 5,
                                overflowY: 'auto',
                                overflowX: 'hidden',
                                scrollbarWidth: 'none',
                                msOverflowStyle: 'none',
                                backgroundColor: '#0a0a0f',
                                opacity: loadedIframes[`mobile-${project.id}`] ? 1 : 0,
                                transition: 'opacity 0.4s ease',
                                pointerEvents: isScrolling ? 'none' : 'auto'
                              }}
                              loading="eager"
                            />
                          )}
                        </div>

                        {/* Safari Bottom Browser Bar */}
                        <div style={{
                          backgroundColor: '#1c1c1e',
                          borderTop: '1px solid rgba(255,255,255,0.08)',
                          paddingTop: '4px',
                          paddingBottom: '2px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                          zIndex: 30,
                          position: 'relative'
                        }}>
                          <div style={{
                            backgroundColor: '#2c2c2e',
                            margin: '0 6px',
                            borderRadius: '6px',
                            padding: '3px 6px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            color: '#ffffff'
                          }}>
                            <span style={{ fontSize: '8.5px', fontWeight: 600, opacity: 0.9, flexShrink: 0 }}>AA</span>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', fontSize: '8.5px', fontWeight: 500, color: '#f5f5f7', maxWidth: '75%', overflow: 'hidden' }}>
                              <Lock size={7.5} strokeWidth={2.4} style={{ opacity: 0.8, flexShrink: 0 }} />
                              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                {cleanUrl}
                              </span>
                            </div>
                            <RotateCw size={8.5} strokeWidth={2.2} style={{ opacity: 0.8, flexShrink: 0 }} />
                          </div>

                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '2px 10px 1px',
                            color: 'rgba(255,255,255,0.85)'
                          }}>
                            <ChevronLeft size={12} strokeWidth={2.2} style={{ cursor: 'pointer' }} />
                            <ChevronRight size={12} strokeWidth={2.2} style={{ opacity: 0.35 }} />
                            <Share size={11} strokeWidth={2.2} style={{ cursor: 'pointer' }} />
                            <BookOpen size={11} strokeWidth={2.2} style={{ cursor: 'pointer' }} />
                            <Copy size={11} strokeWidth={2.2} style={{ cursor: 'pointer' }} />
                          </div>

                          <div style={{
                            width: '60px',
                            height: '2.5px',
                            borderRadius: '100px',
                            backgroundColor: '#ffffff',
                            opacity: 0.75,
                            margin: '1px auto 1px',
                            pointerEvents: 'none'
                          }} />
                        </div>
                      </div>
                    </div>

                    {/* Clean Project Caption Below Phone Dummy */}
                    <div style={{
                      marginTop: isMobile ? '0.5rem' : '0.65rem',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '0.35rem',
                      opacity: isCurrent ? 1 : 0,
                      pointerEvents: isCurrent ? 'auto' : 'none',
                      transition: 'opacity 0.3s ease'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ fontSize: isMobile ? '0.8rem' : '0.85rem', fontWeight: 800, color: '#0f172a' }}>{project.title}</span>
                        <span style={{
                          fontSize: '0.6rem',
                          fontWeight: 700,
                          color: categoryColor,
                          backgroundColor: `${categoryColor}15`,
                          padding: '0.12rem 0.45rem',
                          borderRadius: '100px'
                        }}>
                          {project.category}
                        </span>
                      </div>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                          padding: '0.2rem 0.65rem',
                          borderRadius: '100px',
                          backgroundColor: '#0f172a',
                          color: '#ffffff',
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          textDecoration: 'none',
                          transition: 'opacity 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.opacity = '0.85'}
                        onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                      >
                        <span>Visit Website</span>
                        <ArrowUpRight size={10} strokeWidth={2.4} />
                      </a>
                    </div>
                  </div>
                ) : (
                  /* ── DESKTOP SCREEN VIEW: STANDALONE MACBOOK DUMMY (PROPORTIONATE SIZE & FULL ACCESS) ── */
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    position: 'relative'
                  }}>
                    {/* MacBook Display Frame (Authentic 16:10 Laptop Screen Ratio) */}
                    <div style={{
                      position: 'relative',
                      width: '100%',
                      borderRadius: isMobile ? '12px' : '16px 16px 0 0',
                      backgroundColor: '#0c0d12',
                      border: '2.5px solid #334155',
                      boxShadow: isCurrent 
                        ? `0 20px 50px -12px ${categoryColor}32, 0 8px 20px rgba(0,0,0,0.14)` 
                        : '0 8px 20px -8px rgba(0,0,0,0.1)',
                      display: 'flex',
                      flexDirection: 'column',
                      overflow: 'hidden',
                      transition: 'box-shadow 0.3s ease, border-color 0.3s ease'
                    }}>
                      {/* MacBook Top Display Bezel with Centered Webcam Dot */}
                      <div style={{
                        height: isMobile ? '16px' : '18px',
                        backgroundColor: '#090a0f',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                        flexShrink: 0
                      }}>
                        <div style={{
                          width: 4,
                          height: 4,
                          borderRadius: '50%',
                          backgroundColor: '#0d2238',
                          border: '0.8px solid #1e293b'
                        }} />
                      </div>

                      {/* Clean macOS Safari Browser Chrome Bar */}
                      <div style={{
                        height: isMobile ? '24px' : '28px',
                        backgroundColor: '#16161d',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0 10px',
                        zIndex: 20,
                        flexShrink: 0
                      }}>
                        {/* macOS Window Traffic Lights */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4.5px' }}>
                          <span style={{ width: 6.5, height: 6.5, borderRadius: '50%', backgroundColor: '#ff5f56', display: 'inline-block' }} />
                          <span style={{ width: 6.5, height: 6.5, borderRadius: '50%', backgroundColor: '#ffbd2e', display: 'inline-block' }} />
                          <span style={{ width: 6.5, height: 6.5, borderRadius: '50%', backgroundColor: '#27c93f', display: 'inline-block' }} />
                        </div>

                        {/* Safari Address Bar Pill (Clean & Centered) */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '5px',
                          backgroundColor: '#0c0d12',
                          padding: '2.5px 12px',
                          borderRadius: '6px',
                          border: '1px solid rgba(255,255,255,0.08)',
                          fontSize: '10px',
                          color: 'rgba(255,255,255,0.7)',
                          width: 'min(280px, 46%)',
                          overflow: 'hidden'
                        }}>
                          <Lock size={9} color="#22c55e" style={{ flexShrink: 0, opacity: 0.85 }} />
                          <span style={{ fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {cleanUrl}
                          </span>
                        </div>

                        {/* Right: Live Website Status Indicator */}
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          {isCurrent ? (
                            <div
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '3.5px',
                                padding: '1.5px 7px',
                                borderRadius: '100px',
                                border: '1px solid rgba(34,197,94,0.3)',
                                backgroundColor: 'rgba(34,197,94,0.12)',
                                color: '#4ade80',
                                fontSize: '9px',
                                fontWeight: 700
                              }}
                            >
                              <span style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block' }} />
                              <span>Live Web</span>
                            </div>
                          ) : (
                            <div style={{ width: 44 }} />
                          )}
                        </div>
                      </div>

                      {/* Display Screen Body: Authentic 16:10 MacBook Display Ratio (1280x800) */}
                      <div style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '16 / 10',
                        overflow: 'hidden',
                        backgroundColor: '#06070a'
                      }}>
                        {/* High-res Screenshot (Pristine, 0 white flash) */}
                        <Image
                          src={project.image?.src || project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 92vw, 600px"
                          style={{ objectFit: 'cover', objectPosition: 'top' }}
                          priority={i <= 1}
                        />

                        {/* Full Interactive Live Website in 16:10 Desktop Screen */}
                        {isCurrent && project.link && (
                          <iframe
                            src={project.link}
                            title={`${project.title} Desktop Screen`}
                            scrolling="yes"
                            allow="accelerometer; autoplay; camera; gyroscope; payment; web-share"
                            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                            onLoad={() => {
                              setTimeout(() => {
                                setLoadedIframes(prev => ({ ...prev, [`desktop-${project.id}`]: true }));
                              }, 450);
                            }}
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: `${DESKTOP_REF_W}px`,
                              height: '800px',
                              transform: `scale(${desktopScale})`,
                              transformOrigin: 'top left',
                              border: 'none',
                              zIndex: 5,
                              overflowY: 'auto',
                              overflowX: 'hidden',
                              backgroundColor: '#06070a',
                              opacity: loadedIframes[`desktop-${project.id}`] ? 1 : 0,
                              transition: 'opacity 0.4s ease',
                              pointerEvents: isScrolling ? 'none' : 'auto'
                            }}
                            loading="eager"
                          />
                        )}
                      </div>
                    </div>

                    {/* MacBook Lower Chin / Base with Thumb Notch */}
                    {!isMobile && (
                      <div style={{
                        width: 'calc(100% + 16px)',
                        height: '8px',
                        backgroundColor: '#1e293b',
                        borderRadius: '0 0 8px 8px',
                        boxShadow: '0 10px 24px -5px rgba(0,0,0,0.22)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'center',
                        position: 'relative',
                        borderTop: '1px solid #334155'
                      }}>
                        <div style={{
                          width: '64px',
                          height: '2px',
                          backgroundColor: '#0f172a',
                          borderRadius: '0 0 2px 2px'
                        }} />
                      </div>
                    )}

                    {/* Editorial Project Info Row Below MacBook (Spacious & Clean) */}
                    <div style={{
                      marginTop: isMobile ? '0.5rem' : '0.65rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: '0 4px',
                      opacity: isCurrent ? 1 : 0,
                      pointerEvents: isCurrent ? 'auto' : 'none',
                      transition: 'opacity 0.3s ease'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <h3 style={{ fontSize: isMobile ? '0.9rem' : '0.98rem', fontWeight: 800, color: '#0f172a', margin: 0, letterSpacing: '-0.02em' }}>
                          {project.title}
                        </h3>
                        <span style={{
                          fontSize: '0.62rem',
                          fontWeight: 800,
                          color: categoryColor,
                          backgroundColor: `${categoryColor}14`,
                          border: `1px solid ${categoryColor}25`,
                          padding: '0.15rem 0.5rem',
                          borderRadius: '100px',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}>
                          {project.category}
                        </span>
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: '#0f172a',
                          textDecoration: 'none',
                          padding: '0.28rem 0.75rem',
                          borderRadius: '100px',
                          backgroundColor: '#f1f5f9',
                          border: '1px solid rgba(0,0,0,0.06)',
                          transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0f172a'; e.currentTarget.style.color = '#ffffff'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = '#0f172a'; }}
                      >
                        <span>Visit Website</span>
                        <ArrowUpRight size={12} strokeWidth={2.4} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>

        {/* Dots Pagination (Minimal & Clean) */}
        <div style={{
          margin: '0 auto',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          marginTop: isMobile ? '0.45rem' : '0.6rem', zIndex: 10
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '0.45rem',
            padding: '0.3rem 0.65rem', borderRadius: '100px',
            backgroundColor: 'rgba(0,0,0,0.04)', border: '1px solid rgba(0,0,0,0.06)'
          }}>
            {topFeatured.map((proj, i) => {
              const isCurr = activeIndex === i;
              return (
                <button
                  key={proj.id}
                  onClick={() => scrollToCard(i)}
                  aria-label={`Go to ${proj.title}`}
                  style={{
                    height: '6px', width: isCurr ? '22px' : '6px',
                    borderRadius: '100px',
                    backgroundColor: isCurr ? (categoryColors[proj.category] || '#AC58E9') : 'rgba(0,0,0,0.22)',
                    border: 'none', padding: 0, cursor: 'pointer',
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};




const RemainingWork = ({ isMobile = false }) => {
  const containerRef = useRef(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const isDragging = useRef(false);
  const scrollTimeoutRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "200px" });

  const handleMouseDown = (e) => {
    setIsMouseDown(true);
    isDragging.current = false;
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
    setIsHovered(false);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    isDragging.current = true;
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.8;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleLinkClick = (e) => {
    if (isDragging.current) {
      e.preventDefault();
    }
  };

  const handleArrowClick = (direction) => {
    setIsHovered(true);
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    
    if (containerRef.current) {
      const scrollStep = isMobile ? 320 : 420;
      const offset = direction === 'left' ? -scrollStep : scrollStep;
      containerRef.current.scrollTo({
        left: containerRef.current.scrollLeft + offset,
        behavior: 'smooth'
      });
    }

    scrollTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 4000);
  };

  useEffect(() => {
    let animationFrameId;
    const speed = 0.8;

    const tick = () => {
      const container = containerRef.current;
      if (container && !isMouseDown && !isHovered && isInView) {
        const maxScroll = container.scrollWidth - container.clientWidth;
        if (container.scrollLeft >= maxScroll - 1) {
          container.scrollLeft = 0;
        } else {
          container.scrollLeft += speed;
        }
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [isMouseDown, isHovered, isInView]);

  return (
    <section style={{ position: 'relative', zIndex: 20, padding: isMobile ? '8vh 4%' : '10vh 5%', background: '#ffffff', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3.5rem', gap: '1rem', flexWrap: 'wrap' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span style={{ fontSize: '0.65rem', color: '#7C3AED', fontWeight: 800, letterSpacing: '0.3em', textTransform: 'uppercase', display: 'block', marginBottom: '0.8rem' }}>More Featured</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', fontWeight: 900, margin: 0, letterSpacing: '-0.03em', color: '#0f1015', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Rest of Websites</h2>
          </motion.div>
          <div style={{ display: 'flex', gap: '0.8rem', flexShrink: 0 }}>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#7C3AED', color: '#fff', borderColor: '#7C3AED' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleArrowClick('left')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: '#f8f9fc',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                color: '#0f1015',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#7C3AED', color: '#fff', borderColor: '#7C3AED' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleArrowClick('right')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: '#f8f9fc',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                color: '#0f1015',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </motion.button>
          </div>
        </div>

        {/* Centered Scrollable Carousel */}
        <div 
          ref={containerRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          style={{ 
            overflowX: 'auto', 
            width: '100%', 
            paddingBottom: '1.5rem', 
            cursor: isMouseDown ? 'grabbing' : 'grab',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          <div style={{ display: 'flex', gap: '1.75rem', width: 'max-content', padding: '0.5rem 4px 1rem' }}>
            {remainingFeatured.map((p, i) => {
              return (
                <motion.a 
                  key={`${p.id || i}-${i}`}
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleLinkClick}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  style={{ 
                    width: isMobile ? '82vw' : '390px', 
                    flexShrink: 0, 
                    backgroundColor: '#ffffff', 
                    borderRadius: '20px', 
                    border: '1px solid rgba(0, 0, 0, 0.08)', 
                    boxShadow: '0 6px 25px rgba(0,0,0,0.04)',
                    overflow: 'hidden', 
                    display: 'flex',
                    flexDirection: 'column',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  {/* Clean Website Screenshot: Modern, humanized, full-bleed, no black letterboxing */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16/10',
                      backgroundColor: '#f5f5f7',
                      overflow: 'hidden',
                      display: 'block'
                    }}
                  >
                    <Image
                      src={p.image?.src || p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 768px) 82vw, 390px"
                      style={{
                        objectFit: 'cover',
                        objectPosition: 'top',
                        pointerEvents: 'none',
                        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                    />
                  </div>

                  {/* Clean Modern Agency Card Footer */}
                  <div style={{
                    padding: '1.4rem 1.5rem',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.8rem'
                  }}>
                    <div style={{ minWidth: 0 }}>
                      {p.metrics && (
                        <span style={{
                          display: 'inline-block',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: '#7C3AED',
                          backgroundColor: 'rgba(124, 58, 237, 0.08)',
                          padding: '0.25rem 0.65rem',
                          borderRadius: '6px',
                          marginBottom: '0.4rem'
                        }}>
                          {p.metrics}
                        </span>
                      )}
                      <h4 style={{
                        margin: 0,
                        fontWeight: 800,
                        fontSize: '1.25rem',
                        color: '#0f1015',
                        letterSpacing: '-0.02em',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {p.title}
                      </h4>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        backgroundColor: '#f5f6fa',
                        border: '1px solid rgba(0,0,0,0.06)',
                        color: '#0f1015',
                        flexShrink: 0,
                        transition: 'all 0.25s ease'
                      }}
                    >
                      <ArrowUpRight size={17} strokeWidth={2.4} />
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const getPosterUrl = (videoUrl) => {
  if (!videoUrl) return '';
  if (videoUrl.includes('cloudinary.com')) {
    let posterUrl = videoUrl.replace(/\.mp4$/, '.jpg');
    if (posterUrl.includes('/video/upload/')) {
      posterUrl = posterUrl.replace('/video/upload/', '/video/upload/so_1.0/');
    }
    return posterUrl;
  }
  if (videoUrl.startsWith('/video/')) {
    return videoUrl.replace(/\.mp4$/, '.jpg');
  }
  return '';
};

const HoverVideo = ({ src, isHovered, onDimensionsLoaded }) => {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "200px" });

  useEffect(() => {
    if (videoRef.current && isInView) {
      if (isHovered) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
        if (videoRef.current.readyState >= 1) {
          try {
            videoRef.current.currentTime = 0.5;
          } catch(e) {}
        }
      }
    }
  }, [isHovered, isInView]);

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      if (!isHovered) {
        try {
          videoRef.current.currentTime = 0.5;
        } catch(e) {}
      }
      if (onDimensionsLoaded) onDimensionsLoaded(videoRef.current.videoWidth, videoRef.current.videoHeight);
    }
  };

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', backgroundColor: '#050505' }}>
      {isInView && (
        <video
          ref={videoRef} src={src} poster={getPosterUrl(src)} muted loop playsInline preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease', transform: isHovered ? 'scale(1.06)' : 'scale(1)' }}
        />
      )}
    </div>
  );
};

const PortfolioCard = ({ p, index, setSelectedProject, isMobile }) => {
  const [isHovered, setIsHovered] = useState(false);
  const initialAspectRatio = p.orientation === 'landscape' ? '16/9' : '4/5';
  const [aspectRatio, setAspectRatio] = useState(initialAspectRatio);
  const [orientationKnown, setOrientationKnown] = useState(false);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { margin: "200px" });

  const catColor = categoryColors[p.category] || '#aa3bff';
  const isVideo = p.type === 'video';
  const projectLink = p.link || p.url || '#';
  const projectTitle = p.title || 'Project';
  const imgSrc = p.image || p.thumbnail;

  const handleDimensions = (w, h) => {
    if (!orientationKnown) {
      setAspectRatio(w > h ? '16/9' : '4/5');
      setOrientationKnown(true);
    }
  };

  return (
    <motion.div
      onClick={(e) => { e.preventDefault(); setSelectedProject({ ...p, aspectRatio }); }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ delay: Math.min(index * 0.05, 0.4), duration: 0.5 }}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      ref={containerRef}
      style={{
        aspectRatio: aspectRatio,
        backgroundColor: '#f8f9fc',
        borderRadius: isMobile ? '16px' : '12px',
        border: isHovered ? `1px solid ${catColor}` : '1px solid rgba(0,0,0,0.08)',
        overflow: 'hidden',
        position: 'relative',
        cursor: 'pointer',
        transition: 'border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)',
        boxShadow: isHovered ? `0 20px 45px rgba(172, 88, 233, 0.18)` : '0 2px 10px rgba(0,0,0,0.03)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      {isVideo && isMobile ? (
        <div style={{ width: '100%', height: '100%', position: 'relative', backgroundColor: '#050505' }}>
          {isInView && (
            <video
              src={p.content}
              poster={getPosterUrl(p.content)}
              muted
              playsInline
              preload="metadata"
              onLoadedMetadata={(e) => handleDimensions(e.target.videoWidth, e.target.videoHeight)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              backgroundColor: `${catColor}20`, backdropFilter: 'blur(8px)',
              border: `1px solid ${catColor}50`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Play size={18} color={catColor} fill={catColor} style={{ marginLeft: 2 }} />
            </div>
          </div>
        </div>
      ) : isVideo ? (
        <HoverVideo src={p.content} isHovered={isHovered} onDimensionsLoaded={handleDimensions} />
      ) : (
        <Image
          src={imgSrc?.src || imgSrc}
          alt={projectTitle}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          style={{ objectFit: 'cover', objectPosition: 'top', transition: 'transform 0.6s ease', transform: isHovered ? 'scale(1.06)' : 'scale(1)' }}
        />
      )}

      <div style={{
        position: 'absolute', inset: 0,
        background: isHovered
          ? 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.3) 50%, transparent 80%)'
          : 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)',
        transition: 'background 0.5s ease',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: isMobile ? '1.2rem' : '1.5rem',
      }}>
        {p.metrics && (
          <span style={{
            display: 'inline-block', padding: '0.25rem 0.65rem', borderRadius: '4px',
            border: `1px solid rgba(255,255,255,0.2)`, fontSize: '0.65rem', color: '#fff',
            fontWeight: 600, letterSpacing: '0.05em', backgroundColor: 'rgba(255,255,255,0.1)',
            backdropFilter: 'blur(4px)', marginBottom: '0.5rem', width: 'fit-content',
            boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
          }}>
            {p.metrics}
          </span>
        )}
        <h4 style={{ margin: 0, fontWeight: 900, fontSize: isMobile ? '1rem' : '1.15rem', lineHeight: 1.2, textTransform: 'uppercase', letterSpacing: '-0.01em', color: 'white' }}>
          {projectTitle}
        </h4>
        {isVideo && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.5rem', opacity: isMobile ? 0.7 : (isHovered ? 1 : 0), transition: 'opacity 0.3s ease' }}>
            <Play size={11} color={catColor} fill={catColor} />
            <span style={{ fontSize: '0.65rem', color: catColor, fontWeight: 600 }}>Play video</span>
          </div>
        )}
      </div>

      {isVideo && (
        <motion.div
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'absolute', top: '0.85rem', right: '0.85rem',
            width: 36, height: 36, borderRadius: '50%',
            backgroundColor: `${catColor}25`, backdropFilter: 'blur(6px)',
            border: `1px solid ${catColor}55`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Play size={14} color={catColor} fill={catColor} />
        </motion.div>
      )}
    </motion.div>
  );
};

const LandscapeMarquee = ({ videos, setSelectedProject, isMobile }) => {
  const containerRef = useRef(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const isDragging = useRef(false);
  const isInView = useInView(containerRef, { margin: "200px" });

  const handleMouseDown = (e) => {
    setIsMouseDown(true);
    isDragging.current = false;
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
    setIsHovered(false);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    isDragging.current = true;
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.8;
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleScroll = () => {
    const container = containerRef.current;
    if (!container) return;
    const halfWidth = container.scrollWidth / 2;
    if (container.scrollLeft >= halfWidth) {
      container.scrollLeft -= halfWidth;
    } else if (container.scrollLeft <= 0) {
      container.scrollLeft += halfWidth;
    }
  };

  useEffect(() => {
    let animationFrameId;
    const speed = 0.8;

    const tick = () => {
      const container = containerRef.current;
      if (container && !isMouseDown && !isHovered && isInView) {
        container.scrollLeft += speed;
      }
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isMouseDown, isHovered]);

  return (
    <div 
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onScroll={handleScroll}
      style={{ 
        overflowX: 'auto', 
        width: '100%', 
        paddingBottom: '1rem', 
        marginLeft: 'calc(-50vw + 50%)', 
        marginRight: 'calc(-50vw + 50%)', 
        paddingLeft: 'max(5%, calc(50vw - 700px))', 
        paddingRight: 'max(5%, calc(50vw - 700px))',
        cursor: isMouseDown ? 'grabbing' : 'grab',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        WebkitOverflowScrolling: 'touch'
      }}
    >
      <div style={{ display: 'flex', gap: isMobile ? '1rem' : '1.5rem', width: 'max-content' }}>
        {[...videos, ...videos].map((p, i) => (
          <div 
            key={`${p.id || i}-${i}`} 
            style={{ width: isMobile ? '85vw' : '400px', flexShrink: 0 }}
            onClickCapture={(e) => {
              if (isDragging.current) {
                e.stopPropagation();
                e.preventDefault();
              }
            }}
          >
            <PortfolioCard p={p} index={i} setSelectedProject={setSelectedProject} isMobile={isMobile} />
          </div>
        ))}
      </div>
    </div>
  );
};

const PortfolioTestimonial = ({ isMobile }) => {
  return (
    <section style={{ position: 'relative', zIndex: 20, height: isMobile ? '70vh' : '80vh', padding: isMobile ? '8vh 5%' : '12vh 5%', backgroundColor: '#ffffff', borderTop: '1px solid rgba(0,0,0,0.08)', borderBottom: '1px solid rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(172, 88, 233, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        style={{ maxWidth: '1000px', textAlign: 'center', position: 'relative', zIndex: 2 }}
      >
        <div style={{ marginBottom: '2rem' }}>
          {[...Array(5)].map((_, i) => (
            <span key={i} style={{ color: '#AC58E9', fontSize: '1.5rem', margin: '0 4px' }}>★</span>
          ))}
        </div>
        <h2 style={{ fontSize: isMobile ? '1.8rem' : '3.2rem', fontWeight: 800, color: '#0f1015', lineHeight: 1.25, margin: '0 0 2rem 0', letterSpacing: '-0.02em', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          "TalentElla didn't just build us a website; they engineered a digital experience that completely transformed how our clients perceive us. The ROI has been absolutely astronomical."
        </h2>
      </motion.div>
    </section>
  );
};

const VIDEO_CATEGORIES = ['ALL', 'INSTAGRAM REELS', 'VIDEO SHOOTING', 'VIDEO EDITING', 'SMM CAMPAIGN'];

const PortfolioPage = () => {
  const smmPortfolio = servicesData.find(s => s.id === 'social-media-management')?.portfolio || [];
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const allProjects = useMemo(() => [...smmPortfolio], [smmPortfolio]);
  
  const filtered = useMemo(() => 
    activeFilter === 'ALL'
      ? allProjects
      : allProjects.filter(p => (p.category || '').toUpperCase() === activeFilter),
    [activeFilter, allProjects]
  );

  const landscapeVideos = useMemo(() => filtered.filter(p => p.orientation === 'landscape'), [filtered]);
  const portraitVideos = useMemo(() => filtered.filter(p => p.orientation !== 'landscape'), [filtered]);

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#0f1015', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <SEO
        pageTitle="Immersive Portfolio | TalentElla Agency"
        description="Experience the future of digital marketing. Explore our award-winning work in branding, development, and social media."
      />

      <InteractiveHero
        theme="light"
        bgText="PORTFOLIO"
        tagline1="TALENTELLA"
        tagline2="PORTFOLIO PAGE"
        heading="IMPACTFUL"
        cursiveOverlay="Works"
        description={"CURRENTLY SHOWCASE OUR MOST IMPACTFUL PROJECTS.\nFOR MORE INFORMATION AND ADDITIONAL DETAILS, PLEASE CONTACT US."}
        links={[{ text: 'Explore Featured Works ↓', url: '#featured-showcase' }]}
      />

      <HorizontalWork setSelectedProject={setSelectedProject} />
      
      <PortfolioTestimonial isMobile={isMobile} />

      <RemainingWork isMobile={isMobile} />

      <section style={{ padding: isMobile ? '8vh 4% 14vh' : '12vh 5% 16vh', backgroundColor: '#ffffff', position: 'relative', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ marginBottom: isMobile ? '2.5rem' : '3.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem' }}
          >
            <div>
              <span style={{ fontSize: '0.65rem', color: '#7C3AED', fontWeight: 800, letterSpacing: '0.3em', textTransform: 'uppercase', display: 'block', marginBottom: '0.6rem' }}>
                Explore By Category
              </span>
              <h2 style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', fontWeight: 900, margin: 0, letterSpacing: '-0.03em', textTransform: 'uppercase', color: '#0f1015', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                All Creatives
              </h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.5rem 1rem', background: '#f8f9fc', border: '1px solid rgba(0,0,0,0.08)', borderRadius: '100px' }}>
              <span style={{ fontSize: '0.7rem', color: '#555562', letterSpacing: '0.15em', fontWeight: 700 }}>{filtered.length} PROJECTS</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            style={{ 
              display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: isMobile ? '2.5rem' : '4rem',
              position: 'sticky', top: '20px', zIndex: 100, padding: '1rem 0', backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(0,0,0,0.06)'
            }}
          >
            {VIDEO_CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                style={{
                  padding: isMobile ? '0.5rem 1rem' : '0.6rem 1.4rem',
                  borderRadius: '100px',
                  border: `1px solid ${activeFilter === cat ? '#AC58E9' : 'rgba(0,0,0,0.08)'}`,
                  backgroundColor: activeFilter === cat ? '#AC58E9' : '#f8f9fc',
                  color: activeFilter === cat ? '#ffffff' : '#555562',
                  fontSize: isMobile ? '0.7rem' : '0.75rem',
                  fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                  cursor: 'pointer', transition: 'all 0.3s ease',
                  boxShadow: activeFilter === cat ? '0 4px 15px rgba(172,88,233,0.3)' : 'none',
                }}
              >
                {cat === 'ALL' ? 'All' : cat.split(' ').map(w => w.charAt(0) + w.slice(1).toLowerCase()).join(' ')}
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ textAlign: 'center', padding: '6rem 0', color: '#888896' }}>
                No projects match this category yet.
              </motion.div>
            ) : (
              <motion.div
                key={activeFilter}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {landscapeVideos.length > 0 && (
                  <div style={{ marginBottom: isMobile ? '3rem' : '4rem' }}>
                    <h3 style={{ fontSize: isMobile ? '1.2rem' : '1.4rem', fontWeight: 800, marginBottom: '1.5rem', color: '#0f1015', letterSpacing: '0.02em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Cinematic & Landscape</h3>
                    <LandscapeMarquee videos={landscapeVideos} setSelectedProject={setSelectedProject} isMobile={isMobile} />
                  </div>
                )}

                {portraitVideos.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: isMobile ? '1.2rem' : '1.4rem', fontWeight: 800, marginBottom: '1.5rem', color: '#0f1015', letterSpacing: '0.02em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Reels & Portrait</h3>
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
                      gap: isMobile ? '0.75rem' : '1.25rem',
                      alignItems: 'start',
                    }}>
                      {portraitVideos.map((p, i) => (
                        <PortfolioCard key={p.id || i} p={p} index={landscapeVideos.length + i} setSelectedProject={setSelectedProject} isMobile={isMobile} />
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            style={{
              position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 16, 21, 0.75)',
              backdropFilter: 'blur(16px)', zIndex: 9999,
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              padding: isMobile ? '1rem' : '3rem',
            }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%', maxWidth: '1200px', maxHeight: '90vh',
                backgroundColor: '#ffffff', borderRadius: '24px',
                border: '1px solid rgba(0, 0, 0, 0.1)',
                overflow: 'auto', boxShadow: '0 40px 100px rgba(0,0,0,0.2), 0 0 60px rgba(172, 88, 233, 0.15)',
                position: 'relative', display: 'flex', flexDirection: isMobile ? 'column' : 'row',
              }}
            >
              {/* Media Section */}
              <div style={{ flex: isMobile ? 'none' : '1.2', position: 'relative', backgroundColor: '#0a0a0c', minHeight: isMobile ? '40vh' : 'auto', borderRight: isMobile ? 'none' : '1px solid rgba(0,0,0,0.08)' }}>
                {selectedProject.type === 'video' ? (
                  <video
                    src={selectedProject.content}
                    autoPlay controls preload="auto"
                    style={{ width: '100%', height: '100%', objectFit: 'contain', maxHeight: isMobile ? '50vh' : '90vh' }}
                  />
                ) : (
                  <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: isMobile ? '300px' : '500px' }}>
                    <Image
                      src={selectedProject.image?.src || selectedProject.image}
                      alt={selectedProject.title || 'Project'}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      style={{ objectFit: 'cover', objectPosition: 'top' }}
                    />
                  </div>
                )}
              </div>

              {/* Info Section */}
              <div style={{ flex: '1', padding: isMobile ? '2rem 1.5rem' : '3.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div>
                  <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <span style={{
                      padding: '0.3rem 0.8rem', borderRadius: '4px',
                      backgroundColor: 'rgba(172, 88, 233, 0.12)',
                      border: '1px solid rgba(172, 88, 233, 0.3)',
                      color: '#7C3AED',
                      fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.15em', textTransform: 'uppercase'
                    }}>
                      {selectedProject.category || 'Portfolio Project'}
                    </span>
                    {selectedProject.metrics && (
                      <span style={{
                        padding: '0.3rem 0.8rem', borderRadius: '4px',
                        backgroundColor: '#f8f9fc',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        color: '#0f1015', fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.05em'
                      }}>
                        {selectedProject.metrics}
                      </span>
                    )}
                  </div>
                  
                  <h3 style={{ fontSize: isMobile ? '2rem' : '2.5rem', fontWeight: 900, color: '#0f1015', margin: 0, lineHeight: 1.1, letterSpacing: '-0.02em', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                    {selectedProject.title}
                  </h3>
                </div>

                <div style={{ flex: 1 }}>
                  {selectedProject.challenge && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h4 style={{ fontSize: '0.85rem', color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: 700 }}>The Challenge</h4>
                      <p style={{ color: '#444452', fontSize: '1rem', lineHeight: 1.6, margin: 0 }}>{selectedProject.challenge}</p>
                    </div>
                  )}

                  {selectedProject.solution && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h4 style={{ fontSize: '0.85rem', color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: 700 }}>The Solution</h4>
                      <p style={{ color: '#444452', fontSize: '1rem', lineHeight: 1.6, margin: 0 }}>{selectedProject.solution}</p>
                    </div>
                  )}

                  {(!selectedProject.challenge && !selectedProject.solution && selectedProject.description) && (
                    <div style={{ marginBottom: '1.5rem' }}>
                      <h4 style={{ fontSize: '0.85rem', color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', fontWeight: 700 }}>Overview</h4>
                      <p style={{ color: '#444452', fontSize: '1rem', lineHeight: 1.6, margin: 0 }}>{selectedProject.description}</p>
                    </div>
                  )}

                  {selectedProject.techStack && (
                    <div>
                      <h4 style={{ fontSize: '0.85rem', color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.8rem', fontWeight: 700 }}>Technologies Used</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {selectedProject.techStack.map(tech => (
                          <span key={tech} style={{ padding: '0.4rem 0.8rem', backgroundColor: '#f8f9fc', border: '1px solid rgba(0, 0, 0, 0.08)', borderRadius: '100px', fontSize: '0.75rem', color: '#555562', fontWeight: 600 }}>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {selectedProject.link && (
                  <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                    <a
                      href={selectedProject.link} target="_blank" rel="noopener noreferrer"
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem',
                        width: '100%', padding: '1rem', borderRadius: '12px',
                        backgroundColor: '#AC58E9',
                        color: '#ffffff', fontSize: '1rem', fontWeight: 700, textDecoration: 'none',
                        transition: 'opacity 0.2s', cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(172, 88, 233, 0.3)'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
                      onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
                    >
                      Visit Live Website <ArrowUpRight size={18} strokeWidth={3} />
                    </a>
                  </div>
                )}
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute', top: '1.5rem', right: '1.5rem',
                  backgroundColor: '#f8f9fc', border: '1px solid rgba(0,0,0,0.1)',
                  color: '#0f1015', width: '40px', height: '40px', borderRadius: '50%',
                  cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center',
                  zIndex: 10, backdropFilter: 'blur(8px)', transition: 'all 0.2s',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#AC58E9'; e.currentTarget.style.color = '#ffffff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f8f9fc'; e.currentTarget.style.color = '#0f1015'; }}
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


    </div>
  );
};

export default PortfolioPage;
