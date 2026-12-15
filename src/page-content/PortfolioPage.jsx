'use client';

import React, { useRef, useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowUpRight, Play, X, ArrowDown, ExternalLink, Film, LayoutGrid } from 'lucide-react';
import SEO from '../components/SEO';
import InteractiveHero from '../components/InteractiveHero';
import { servicesData } from '../data/servicesData';
import onepieceImg from '../assets/onepiece.png';
import k72Img from '../assets/K72.png';

const WEBSITE_PROJECTS = [
  {
    id: 22,
    title: 'Kinetra',
    group: 'Studio',
    image: '/projects/kinetra.jpg',
    link: 'https://glaze-main-dusky.vercel.app/',
    metrics: 'Cinema Studio',
    summary: 'A programmable cinema studio platform designed for teams building film, shaders, and motion presets.',
    challenge: 'Kinetra needed a bold, approachable online flagship that pairs tactile 3D storytelling with clear pathways to explore presets and launch the studio.',
    solution: 'We built a sleek dark-mode studio showcase highlighting visual accents, pricing transparency, and instant onboarding.',
    deliverables: ['Studio Website', '3D Visual Direction', 'Onboarding Flow'],
  },
  {
    id: 21,
    title: 'Merrow',
    group: 'Products',
    image: '/projects/merrow.jpg',
    link: 'https://ostreal.vercel.app/',
    metrics: 'Ambient Hardware',
    summary: 'A minimalist product website for an ambient voice capture device built for meetings and field notes.',
    challenge: 'Merrow needed a crisp, trustworthy product flagship capable of explaining on-device acoustic hardware and workflow syncing without overwhelming visitors.',
    solution: 'We designed an uncluttered technical showcase with capture analytics previews, clear hardware specs, and direct unit reservation flows.',
    deliverables: ['Product Website', 'Specs & UI Showcase', 'Reservation Flow'],
  },
  {
    id: 20,
    title: 'Saltline Builders',
    group: 'Real Estate',
    image: '/projects/satline-real-estate.jpg',
    link: 'https://satline-real-estate.vercel.app/',
    metrics: 'Coastal Architecture',
    summary: 'An editorial residential architecture and custom home builders website designed for coastal living.',
    challenge: 'Saltline Builders needed a calm, tactile online flagship that communicates craftsmanship, natural materials, and architectural process to custom-home clients.',
    solution: 'We designed an uncluttered coastal architectural showcase with clear process stages, service breakdowns, completed projects, and effortless quote requests.',
    deliverables: ['Architecture Website', 'Process & Project Showcase', 'Quote Request Flow'],
  },
  {
    id: 19,
    title: 'Solaria Studio',
    group: 'Studio',
    image: '/projects/solaria-studio.jpg',
    link: 'https://video-shoot-agency-kkgl.vercel.app/',
    metrics: 'Video Production Studio',
    summary: 'An editorial video production studio website built to showcase brand films, reels, and motion campaigns.',
    challenge: 'Solaria Studio needed a warm, memorable creative flagship that puts their reels and commercial film work front and center for brand clients.',
    solution: 'We designed an editorial studio showcase pairing expressive typography, fast video-reel browsing, and direct project inquiry paths.',
    deliverables: ['Studio Website', 'Reel & Film Showcase', 'Editorial Design'],
  },
  {
    id: 18,
    title: 'Aurelia Horizon',
    group: 'Real Estate',
    image: '/projects/aurelia-skyline.jpg',
    link: 'https://skylines-homes.vercel.app/',
    metrics: 'Luxury Real Estate',
    summary: 'A luxury residential real estate platform showcasing harbor-view sky suites, cliff villas, and private estate tours.',
    challenge: 'Aurelia needed a high-trust digital flagship for private buyers and investors to explore cantilevered cliff villas, glass-crowned sky suites, and bespoke estates with ease.',
    solution: 'We crafted a sleek, editorial real estate experience combining panoramic visuals, clear property navigation, and effortless advisor inquiry pathways.',
    deliverables: ['Real Estate Platform', 'Property Showcase', 'Investor Inquiry UX'],
  },
  {
    id: 16,
    title: 'Genista Inn',
    group: 'Hotels & Restaurants',
    image: '/projects/genista-inn.jpg',
    link: 'https://genista-main.vercel.app/',
    metrics: 'Luxury Hospitality',
    summary: 'A refined luxury hotel and resort website showcasing premium suites, fine dining, and seamless guest inquiries.',
    challenge: 'Genista Inn needed an elevated online presence that captures the warmth and elegance of a boutique luxury resort while making rooms and dining easy for guests to explore.',
    solution: 'We designed an editorial hospitality website featuring immersive photography, clear suite highlights, and effortless booking and inquiry pathways across desktop and mobile.',
    deliverables: ['Hospitality Website', 'Room & Dining Showcase', 'Mobile Booking UX'],
  },
  {
    id: 17,
    title: 'FARMNUS',
    group: 'Professional Business',
    image: '/projects/farm-n-us.png',
    link: 'https://farm-n-us.vercel.app/',
    metrics: 'Agri-Land Platform',
    summary: 'A modern agricultural platform helping individuals and families turn land into productive, living farms.',
    challenge: 'FARMNUS wanted an approachable, trustworthy website that explains end-to-end farm development clearly for both first-time landowners and families.',
    solution: 'We crafted a clean, nature-forward digital platform with clear step-by-step explanations, visual storytelling, and straightforward inquiry flows.',
    deliverables: ['Website Design', 'Clear Service Flow', 'Lead Generation'],
  },
  {
    id: 1,
    title: 'Symetra Main',
    group: 'Products',
    image: '/projects/image copy.png',
    link: 'https://www.simetratech.com',
    metrics: '+40% Conversion',
    summary: 'An enterprise digital platform for industrial VR safety training and workforce simulation.',
    challenge: 'Symetra needed a clear, trustworthy enterprise website capable of presenting complex training systems to corporate buyers without slowing down.',
    solution: 'We designed and built a fast, clearly structured business platform with intuitive navigation and enterprise-grade reliability.',
    deliverables: ['Website Design', 'Content Architecture', 'Mobile Experience'],
  },
  {
    id: 2,
    title: 'Velora Artisan',
    group: 'Products',
    image: '/projects/velora.jpg',
    link: 'https://vellora-bdhj.vercel.app/',
    metrics: '3D Product Experience',
    summary: 'An editorial storefront and interactive product showcase for a luxury artisanal food brand.',
    challenge: 'Velora needed a memorable online showcase for their handcrafted wild blueberry jam that elevates brand value and encourages direct orders.',
    solution: 'We crafted a warm, story-led shopping experience with interactive product visuals and a smooth path from tasting notes to purchase.',
    deliverables: ['Online Storefront', 'Product Storytelling', 'Visual Direction'],
  },
  {
    id: 3,
    title: 'Zobiit',
    group: 'Real Estate',
    image: '/projects/zobiit.png',
    link: 'https://www.zobiit.com/',
    metrics: '2M+ Monthly Views',
    summary: 'A high-speed digital property and publication platform designed for effortless browsing.',
    challenge: 'Zobiit required a fast, easy-to-use website where visitors can filter listings and find relevant pages without delay.',
    solution: 'We built a streamlined publishing and browsing system with clear category organization and instant page loads.',
    deliverables: ['Website Design', 'Smart Filtering', 'Performance Setup'],
  },
  {
    id: 4,
    title: 'Brand R.Comm',
    group: 'Professional Business',
    image: '/projects/brandrcomm.jpg',
    link: 'https://www.brandrcomm.com/',
    metrics: 'Agri Summit 2026',
    summary: 'An official summit portal built to manage speaker spotlights, sponsors, and delegate sign-ups.',
    challenge: "Brand R.Comm needed an authoritative event website for India's 4th Agriculture & Rural Communication Summit to drive delegate registrations.",
    solution: 'We created a clear event portal featuring session schedules, sponsor sections, and a straightforward registration journey.',
    deliverables: ['Event Portal', 'Registration Flow', 'Sponsor Showcase'],
  },
  {
    id: 5,
    title: 'EcoServeDev',
    group: 'Professional Business',
    image: '/thubnail-website/image copy 2.png',
    link: 'https://www.ecoservedev.org/homepage',
    metrics: '+200% Donations',
    summary: 'An accessible non-profit platform built to inspire supporters and simplify online donations.',
    challenge: 'An environmental organization needed a welcoming, easy-to-read website to grow volunteer sign-ups and community contributions.',
    solution: 'We designed a human-centered non-profit site with transparent impact stories and simple donation and volunteer pathways.',
    deliverables: ['Website Design', 'Donation Flow', 'Accessibility Focus'],
  },
  {
    id: 6,
    title: 'Trenvity',
    group: 'Studio',
    image: '/thubnail-website/image copy.png',
    link: 'https://trenvity.vercel.app/',
    metrics: 'Awwwards Nominee',
    summary: 'An expressive creative showcase blending modern motion with clear project presentation.',
    challenge: 'Trenvity wanted an original digital flagship that stands out visually while keeping their work easy for prospective clients to browse.',
    solution: 'We crafted a bespoke interactive showcase balancing smooth visual motion with clear service and contact pathways.',
    deliverables: ['Creative Direction', 'Interactive Design', 'Visual Identity'],
  },
  {
    id: 7,
    title: 'One Piece OG',
    group: 'Products',
    image: '/thubnail-website/image.png',
    link: 'https://one-piece-og.vercel.app/',
    metrics: '3x Sales Growth',
    summary: 'A bold collector and apparel storefront tailored for fast mobile and desktop checkout.',
    challenge: 'The brand needed a distinctive online shop that captures fan culture while making product discovery and checkout effortless.',
    solution: 'We built an engaging product catalog with clear sizing, fast cart updates, and a streamlined checkout experience.',
    deliverables: ['E-Commerce Design', 'Product Merchandising', 'Checkout Optimization'],
  },
  {
    id: 8,
    title: 'Snail Integral',
    group: 'Professional Business',
    image: '/projects/snailintegral.jpg',
    link: 'https://www.snailintegral.com/',
    metrics: '60+ Brand Clients',
    summary: 'A corporate communications website presenting case studies and leadership across key sectors.',
    challenge: 'Snail Integral required a credible digital home reflecting their long-standing communications work across corporate and public sectors.',
    solution: 'We structured a clean corporate platform featuring client case studies, sector expertise, and clear inquiry options.',
    deliverables: ['Corporate Website', 'Case Study Layout', 'Brand Positioning'],
  },
  {
    id: 9,
    title: 'Thrifty Clothing',
    group: 'Products',
    image: '/projects/image.png',
    link: 'https://thrifty-clothing-frontend.vercel.app/home',
    metrics: '+55% Cart Value',
    summary: 'A clean, mobile-friendly vintage clothing store built for quick browsing and easy ordering.',
    challenge: 'A growing apparel label needed an organized online store where shoppers could browse drops easily on their phones.',
    solution: 'We designed a mobile-first storefront with straightforward category filters, search, and a friction-free shopping bag.',
    deliverables: ['Mobile Storefront', 'Category Browsing', 'Cart & Checkout'],
  },
  {
    id: 10,
    title: 'K27 Animation',
    group: 'Studio',
    image: k72Img,
    link: 'https://react-animated-web-l9i8.vercel.app/',
    metrics: 'Complete Rebrand',
    summary: 'A fresh digital identity and interactive studio page designed to showcase motion work.',
    challenge: 'K27 needed a complete visual refresh to align their website with the quality of their creative direction.',
    solution: 'We refreshed their brand identity and launched a responsive studio showcase that highlights their portfolio clearly.',
    deliverables: ['Brand Refresh', 'Studio Website', 'Motion Showcase'],
  },
  {
    id: 11,
    title: 'Adidas Concept',
    group: 'Creative',
    image: '/projects/addidas.png',
    link: 'https://addidas-animated.vercel.app/',
    metrics: 'Motion Concept',
    summary: 'A conceptual campaign landing page spotlighting flagship footwear with clean storytelling.',
    challenge: 'Create an energetic campaign concept page demonstrating high-impact product presentation and visual pacing.',
    solution: 'We paired crisp product photography with structured editorial sections that guide visitors smoothly down the page.',
    deliverables: ['Concept Design', 'Campaign Layout', 'Product Spotlight'],
  },
  {
    id: 12,
    title: 'One Piece',
    group: 'Products',
    image: onepieceImg,
    link: 'https://one-piece-eight-henna.vercel.app/',
    metrics: '99/100 Speed Score',
    summary: 'A fast, image-rich online store built to stay responsive on slower mobile connections.',
    challenge: 'Deliver rich visual merchandise previews without slow page loads or frustrating delays for everyday shoppers.',
    solution: 'We optimized media delivery and layout structure so product galleries open immediately on both mobile and desktop.',
    deliverables: ['Storefront Design', 'Media Optimization', 'Mobile Responsiveness'],
  },
  {
    id: 13,
    title: 'Astro Portfolio',
    group: 'Creative',
    image: '/projects/astro-portfolio.png',
    link: 'https://astro-portfolio-opal-ten.vercel.app/',
    metrics: '10k+ Visitors',
    summary: 'A distinctive creative portfolio website designed to present visual projects with clarity.',
    challenge: 'Build an atmospheric personal brand showcase that remains easy to read and navigate across screen sizes.',
    solution: 'We combined a signature visual theme with straightforward navigation and clearly organized project cards.',
    deliverables: ['Portfolio Design', 'Visual Theme', 'Navigation UX'],
  },
  {
    id: 14,
    title: 'Ring Portfolio',
    group: 'Creative',
    image: '/projects/rig.png',
    link: 'https://ring-portfolio.vercel.app/',
    metrics: 'Luxury UI Design',
    summary: 'A refined digital lookbook crafted for fine jewelry with generous spacing and crisp imagery.',
    challenge: 'Present intricate fine jewelry pieces online with the calm, elevated feel of an in-person boutique.',
    solution: 'We designed an uncluttered layout with balanced typography and close-up imagery focused squarely on the craft.',
    deliverables: ['Lookbook Design', 'Typography System', 'Gallery Experience'],
  },
  {
    id: 15,
    title: 'Digniteq',
    group: 'Professional Business',
    image: '/projects/digniteq.png',
    link: 'https://www.digniteq.in',
    metrics: 'B2B Growth',
    summary: 'A clean corporate brand identity and B2B website built to establish trust and win inquiries.',
    challenge: 'Digniteq needed a cohesive brand identity and clear business website to communicate services to enterprise clients.',
    solution: 'We delivered unified brand guidelines alongside a fast, approachable corporate site with clear contact touchpoints.',
    deliverables: ['Brand Identity', 'Corporate Website', 'Lead Capture'],
  },
];

const WEBSITE_FILTER_GROUPS = [
  'All Websites',
  'Real Estate',
  'Studio',
  'Hotels & Restaurants',
  'Products',
  'Professional Business',
  'Creative',
];

const VIDEO_CATEGORY_MAP = {
  'VIDEO SHOOTING': 'Commercials & Shoots',
  'INSTAGRAM REELS': 'Social Reels',
  'VIDEO EDITING': 'Video Editing',
  'SMM CAMPAIGN': 'Brand Campaigns',
};

const VIDEO_FILTER_GROUPS = [
  'All Videos',
  'Commercials & Shoots',
  'Social Reels',
  'Video Editing',
  'Brand Campaigns',
];

const RAW_VIDEO_TITLE_MAP = {
  Project: 'Brand Film Highlight',
  '0617 Creative Project': 'Lifestyle Visual Reel',
  '0626 Creative Project': 'Studio Creative Reel',
};

const formatVideoTitle = (title) => {
  if (!title) return 'Studio Production';
  return RAW_VIDEO_TITLE_MAP[title] || title;
};

const formatVideoCategory = (category) => {
  if (!category) return 'Video Production';
  const upper = category.toUpperCase();
  return VIDEO_CATEGORY_MAP[upper] || category;
};

const getPosterUrl = (project) => {
  if (project?.image) {
    return project.image?.src || project.image;
  }
  const videoUrl = project?.content;
  if (!videoUrl) return '';
  if (videoUrl.includes('cloudinary.com')) {
    let posterUrl = videoUrl.replace(/\.mp4$/, '.jpg');
    if (posterUrl.includes('/video/upload/')) {
      posterUrl = posterUrl.replace('/video/upload/', '/video/upload/so_1.0/');
    }
    return posterUrl;
  }
  return '';
};

const PORTFOLIO_STYLES = `
  .te-pf-page {
    background-color: #ffffff;
    color: #111114;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    min-height: 100vh;
  }

  .te-pf-container {
    max-width: 1240px;
    margin: 0 auto;
    padding: 0 clamp(20px, 4vw, 36px);
    box-sizing: border-box;
  }

  .te-pf-jump-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .te-pf-jump-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 46px;
    padding: 10px 20px;
    border-radius: 9999px;
    font-size: 14.5px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
    box-sizing: border-box;
  }

  .te-pf-jump-btn-primary {
    background-color: #111114;
    color: #ffffff;
    border: 1px solid #111114;
  }

  .te-pf-jump-btn-primary:hover {
    background-color: #7c3aed;
    border-color: #7c3aed;
    transform: translateY(-1px);
  }

  .te-pf-jump-btn-secondary {
    background-color: #ffffff;
    color: #111114;
    border: 1px solid #d1d5db;
  }

  .te-pf-jump-btn-secondary:hover {
    border-color: #111114;
    background-color: #f9fafb;
    transform: translateY(-1px);
  }

  .te-pf-jump-count {
    font-size: 12.5px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 9999px;
    background-color: rgba(255, 255, 255, 0.16);
  }

  .te-pf-jump-btn-secondary .te-pf-jump-count {
    background-color: #f3f4f6;
    color: #4b5563;
  }

  .te-pf-jump-hint {
    font-size: 13.5px;
    color: #6b7280;
    margin: 14px 0 0 0;
  }

  /* ── Shared Section Bands ── */
  .te-pf-band-warm {
    background-color: #f7f7f5;
    padding: clamp(56px, 7vw, 88px) 0;
    scroll-margin-top: 96px;
  }

  .te-pf-band-white {
    background-color: #ffffff;
    padding: clamp(52px, 6.5vw, 84px) 0;
    border-top: 1px solid #e5e7eb;
    border-bottom: 1px solid #e5e7eb;
  }

  .te-pf-section-head {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 28px;
  }

  .te-pf-section-eyebrow {
    font-size: 13px;
    font-weight: 700;
    color: #7c3aed;
    letter-spacing: 0.03em;
  }

  .te-pf-section-title {
    font-size: clamp(1.65rem, 3vw, 2.35rem);
    font-weight: 800;
    color: #111114;
    letter-spacing: -0.025em;
    line-height: 1.18;
    margin: 0;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  }

  .te-pf-section-sub {
    font-size: 15.5px;
    line-height: 1.6;
    color: #4b5563;
    margin: 0;
    max-width: 620px;
  }

  /* ── Inline Filter Bar ── */
  .te-pf-filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 32px;
  }

  .te-pf-filter-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 42px;
    padding: 8px 16px;
    border-radius: 9999px;
    border: 1px solid #d1d5db;
    background-color: #ffffff;
    color: #374151;
    font-size: 13.5px;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  }

  .te-pf-filter-btn:hover {
    border-color: #111114;
    color: #111114;
  }

  .te-pf-filter-btn.is-active {
    background-color: #111114;
    border-color: #111114;
    color: #ffffff;
  }

  .te-pf-filter-count {
    font-size: 12px;
    font-weight: 600;
    opacity: 0.72;
  }

  /* ── Websites Editorial Studio Gallery Grid ── */
  .te-pf-web-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 52px 36px;
    align-items: start;
  }

  .te-pf-web-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .te-pf-web-card.is-featured {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: 1.55fr 1fr;
    gap: clamp(24px, 3.5vw, 48px);
    align-items: center;
    background-color: #ffffff;
    border: 1px solid rgba(17, 17, 20, 0.08);
    border-radius: 24px;
    padding: clamp(16px, 2vw, 24px);
    box-shadow: 0 12px 36px rgba(17, 17, 20, 0.04);
  }

  .te-pf-web-mat {
    display: block;
    width: 100%;
    background-color: #ebe9e4;
    border: 1px solid rgba(17, 17, 20, 0.06);
    border-radius: 18px;
    padding: clamp(12px, 1.35vw, 18px);
    cursor: pointer;
    box-sizing: border-box;
    transition: background-color 0.3s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.3s ease;
  }

  .te-pf-web-card:hover .te-pf-web-mat {
    background-color: #e4e1da;
    border-color: rgba(124, 58, 237, 0.25);
    transform: translateY(-4px);
    box-shadow: 0 20px 44px rgba(17, 17, 20, 0.09);
  }

  .te-pf-web-card.is-featured .te-pf-web-mat {
    background-color: #f2f1ed;
    border-radius: 16px;
  }

  .te-pf-web-thumb-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 21 / 10;
    border-radius: 10px;
    overflow: hidden;
    background-color: #111114;
    box-shadow: 0 8px 24px rgba(17, 17, 20, 0.1);
  }

  .te-pf-web-thumb-img {
    object-fit: cover;
    object-position: center top;
    transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .te-pf-web-card:hover .te-pf-web-thumb-img {
    transform: scale(1.02);
  }

  .te-pf-web-body {
    padding: 18px 4px 18px;
    border-bottom: 1px solid rgba(17, 17, 20, 0.1);
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
  }

  .te-pf-web-card.is-featured .te-pf-web-body {
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    border-bottom: none;
    padding: 12px 16px 12px 4px;
    gap: 20px;
  }

  .te-pf-web-info {
    min-width: 0;
  }

  .te-pf-web-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12.5px;
    line-height: 1.4;
    margin-bottom: 6px;
  }

  .te-pf-web-index {
    font-weight: 700;
    color: #9ca3af;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.04em;
  }

  .te-pf-web-slash {
    color: #d1d5db;
  }

  .te-pf-web-group {
    font-weight: 700;
    color: #7c3aed;
    letter-spacing: 0.01em;
  }

  .te-pf-web-title-btn {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    text-align: left;
    cursor: pointer;
    font-family: inherit;
    display: block;
  }

  .te-pf-web-title {
    font-size: clamp(1.2rem, 1.7vw, 1.45rem);
    font-weight: 800;
    color: #111114;
    line-height: 1.2;
    letter-spacing: -0.025em;
    margin: 0;
    transition: color 0.2s ease;
  }

  .te-pf-web-card.is-featured .te-pf-web-title {
    font-size: clamp(1.65rem, 2.5vw, 2.25rem);
    letter-spacing: -0.03em;
  }

  .te-pf-web-title-btn:hover .te-pf-web-title {
    color: #7c3aed;
  }

  .te-pf-web-actions {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;
  }

  .te-pf-web-card.is-featured .te-pf-web-actions {
    padding-top: 4px;
    gap: 14px;
    flex-wrap: wrap;
  }

  .te-pf-overview-btn {
    background: transparent;
    border: none;
    padding: 6px 4px;
    min-height: 40px;
    font-size: 13.5px;
    font-weight: 600;
    color: #52525b;
    cursor: pointer;
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: #d4d4d8;
    transition: color 0.2s ease, text-decoration-color 0.2s ease;
    font-family: inherit;
    white-space: nowrap;
  }

  .te-pf-overview-btn:hover {
    color: #111114;
    text-decoration-color: #111114;
  }

  .te-pf-visit-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 9px 16px;
    border-radius: 9999px;
    background-color: #111114;
    color: #ffffff;
    font-size: 13.5px;
    font-weight: 600;
    text-decoration: none;
    transition: background-color 0.2s ease, transform 0.2s ease;
    white-space: nowrap;
  }

  .te-pf-visit-btn:hover {
    background-color: #7c3aed;
    transform: translateY(-1px);
  }

  /* ── Testimonial Band ── */
  .te-pf-quote-wrap {
    max-width: 820px;
    margin: 0 auto;
    text-align: center;
  }

  .te-pf-stars {
    color: #7c3aed;
    font-size: 16px;
    letter-spacing: 4px;
    margin-bottom: 18px;
  }

  .te-pf-quote {
    font-size: clamp(1.25rem, 2.3vw, 1.85rem);
    font-weight: 600;
    line-height: 1.45;
    letter-spacing: -0.02em;
    color: #111114;
    margin: 0 0 18px 0;
  }

  .te-pf-quote-author {
    font-size: 14px;
    font-weight: 600;
    color: #6b7280;
    margin: 0;
  }

  /* ── Video Sub-grids ── */
  .te-pf-subgrid-block + .te-pf-subgrid-block {
    margin-top: 44px;
  }

  .te-pf-subgrid-label {
    font-size: 15px;
    font-weight: 700;
    color: #111114;
    margin: 0 0 18px 0;
    letter-spacing: -0.01em;
  }

  .te-pf-video-landscape-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    align-items: stretch;
  }

  .te-pf-video-portrait-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
    align-items: stretch;
  }

  .te-pf-video-card {
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 0;
    text-align: left;
    cursor: pointer;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
    font-family: inherit;
  }

  .te-pf-video-card:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 28px rgba(17, 17, 20, 0.08);
    border-color: #c4b5fd;
  }

  .te-pf-video-media {
    position: relative;
    width: 100%;
    background-color: #111114;
    overflow: hidden;
    flex-shrink: 0;
  }

  .te-pf-video-media.is-landscape {
    aspect-ratio: 16 / 9;
  }

  .te-pf-video-media.is-portrait {
    aspect-ratio: 3 / 4;
  }

  .te-pf-video-el {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .te-pf-video-card:hover .te-pf-video-el {
    transform: scale(1.03);
  }

  .te-pf-play-circle {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background-color: #ffffff;
    color: #111114;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
    transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
    pointer-events: none;
  }

  .te-pf-video-card:hover .te-pf-play-circle {
    transform: translate(-50%, -50%) scale(1.08);
    background-color: #7c3aed;
    color: #ffffff;
  }

  .te-pf-video-caption {
    padding: 16px 18px 18px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    flex: 1;
    justify-content: space-between;
  }

  .te-pf-video-cat {
    font-size: 12px;
    font-weight: 700;
    color: #7c3aed;
  }

  .te-pf-video-title {
    font-size: 16px;
    font-weight: 700;
    color: #111114;
    line-height: 1.35;
    margin: 0;
  }

  .te-pf-video-cue {
    font-size: 13px;
    font-weight: 600;
    color: #6b7280;
    margin-top: 4px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  /* ── Bottom CTA Band ── */
  .te-pf-cta-band {
    background-color: #ffffff;
    padding: clamp(56px, 7vw, 84px) 0;
    border-top: 1px solid #e5e7eb;
    text-align: center;
  }

  .te-pf-cta-title {
    font-size: clamp(1.75rem, 3.2vw, 2.5rem);
    font-weight: 800;
    letter-spacing: -0.025em;
    color: #111114;
    margin: 0 0 12px 0;
  }

  .te-pf-cta-desc {
    font-size: 16px;
    line-height: 1.6;
    color: #4b5563;
    max-width: 520px;
    margin: 0 auto 26px;
  }

  .te-pf-cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 48px;
    padding: 12px 28px;
    border-radius: 9999px;
    background-color: #111114;
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    text-decoration: none;
    transition: background-color 0.2s ease, transform 0.2s ease;
  }

  .te-pf-cta-btn:hover {
    background-color: #7c3aed;
    transform: translateY(-1px);
  }

  /* ── Accessible Modals ── */
  .te-pf-modal-overlay {
    position: fixed;
    inset: 0;
    background-color: rgba(17, 17, 20, 0.72);
    backdrop-filter: blur(8px);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: clamp(14px, 3vw, 32px);
  }

  .te-pf-modal-dialog {
    width: 100%;
    max-height: 90vh;
    background-color: #ffffff;
    border-radius: 20px;
    border: 1px solid #e5e7eb;
    box-shadow: 0 28px 80px rgba(0, 0, 0, 0.28);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .te-pf-modal-dialog.is-website {
    max-width: 1040px;
  }

  .te-pf-modal-dialog.is-video {
    max-width: 920px;
  }

  .te-pf-modal-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 24px;
    border-bottom: 1px solid #e5e7eb;
    background-color: #ffffff;
    flex-shrink: 0;
  }

  .te-pf-modal-topbar-meta {
    min-width: 0;
  }

  .te-pf-modal-cat {
    display: block;
    font-size: 12px;
    font-weight: 700;
    color: #7c3aed;
    margin-bottom: 2px;
  }

  .te-pf-modal-heading {
    font-size: clamp(1.2rem, 2vw, 1.5rem);
    font-weight: 800;
    color: #111114;
    margin: 0;
    letter-spacing: -0.02em;
    line-height: 1.25;
  }

  .te-pf-close-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    min-height: 40px;
    padding: 8px 16px;
    border-radius: 9999px;
    background-color: #f3f4f6;
    border: 1px solid #d1d5db;
    color: #111114;
    font-size: 13.5px;
    font-weight: 700;
    cursor: pointer;
    flex-shrink: 0;
    transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    font-family: inherit;
  }

  .te-pf-close-btn:hover {
    background-color: #111114;
    border-color: #111114;
    color: #ffffff;
  }

  .te-pf-modal-scroll {
    overflow-y: auto;
    padding: clamp(20px, 3vw, 32px);
  }

  .te-pf-website-detail-grid {
    display: grid;
    grid-template-columns: 1.15fr 1fr;
    gap: 28px;
    align-items: start;
  }

  .te-pf-modal-preview-frame {
    position: relative;
    width: 100%;
    aspect-ratio: 21 / 10;
    border-radius: 14px;
    overflow: hidden;
    border: 1px solid #e5e7eb;
    background-color: #f3f4f6;
  }

  .te-pf-modal-block {
    margin-bottom: 18px;
  }

  .te-pf-modal-label {
    font-size: 12.5px;
    font-weight: 700;
    color: #7c3aed;
    margin: 0 0 6px 0;
  }

  .te-pf-modal-text {
    font-size: 15px;
    line-height: 1.65;
    color: #374151;
    margin: 0;
  }

  .te-pf-modal-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }

  .te-pf-modal-tag {
    padding: 6px 12px;
    border-radius: 9999px;
    background-color: #f3f4f6;
    border: 1px solid #e5e7eb;
    color: #374151;
    font-size: 13px;
    font-weight: 600;
  }

  .te-pf-modal-primary-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 48px;
    padding: 12px 20px;
    border-radius: 12px;
    background-color: #111114;
    color: #ffffff;
    font-size: 15px;
    font-weight: 700;
    text-decoration: none;
    transition: background-color 0.2s ease;
    box-sizing: border-box;
  }

  .te-pf-modal-primary-link:hover {
    background-color: #7c3aed;
  }

  .te-pf-video-stage {
    width: 100%;
    background-color: #0b0b0e;
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .te-pf-video-player {
    width: 100%;
    max-height: 68vh;
    object-fit: contain;
    display: block;
  }

  .te-pf-video-modal-desc {
    margin: 16px 0 0 0;
    font-size: 15px;
    line-height: 1.6;
    color: #4b5563;
  }

  /* ── Responsive Breakpoints ── */
  @media (max-width: 1024px) {
    .te-pf-web-grid {
      gap: 40px 26px;
    }

    .te-pf-web-card.is-featured {
      grid-template-columns: 1fr;
      gap: 18px;
      padding: 16px;
    }

    .te-pf-web-card.is-featured .te-pf-web-body {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
      padding: 6px 4px 4px;
    }

    .te-pf-video-landscape-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20px;
    }

    .te-pf-video-portrait-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }

    .te-pf-website-detail-grid {
      grid-template-columns: 1fr;
      gap: 22px;
    }
  }

  @media (max-width: 820px) {
    .te-pf-web-grid {
      grid-template-columns: 1fr;
      gap: 36px;
    }

    .te-pf-web-card.is-featured {
      grid-column: auto;
    }
  }

  @media (max-width: 768px) {
    .te-pf-video-portrait-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .te-pf-modal-topbar {
      padding: 14px 18px;
    }
  }

  @media (max-width: 640px) {
    .te-pf-web-body,
    .te-pf-web-card.is-featured .te-pf-web-body {
      flex-direction: column;
      align-items: flex-start;
      gap: 14px;
    }

    .te-pf-web-actions {
      width: 100%;
      justify-content: space-between;
    }

    .te-pf-video-landscape-grid {
      grid-template-columns: 1fr;
      gap: 18px;
    }

    .te-pf-jump-row {
      flex-direction: column;
      align-items: stretch;
      width: 100%;
      max-width: 320px;
    }

    .te-pf-jump-btn {
      justify-content: space-between;
    }
  }
`;

const VideoCard = ({ project, isLandscape, onSelect }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '250px' });
  const posterUrl = useMemo(() => getPosterUrl(project), [project]);
  const displayTitle = formatVideoTitle(project.title);
  const displayCategory = formatVideoCategory(project.category);

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      className="te-pf-video-card"
      aria-label={`Play video: ${displayTitle}`}
    >
      <div className={`te-pf-video-media ${isLandscape ? 'is-landscape' : 'is-portrait'}`}>
        {isInView && (
          <video
            src={posterUrl ? project.content : `${project.content}#t=0.5`}
            poster={posterUrl || undefined}
            muted
            playsInline
            preload="metadata"
            className="te-pf-video-el"
          />
        )}
        <div className="te-pf-play-circle" aria-hidden="true">
          <Play size={20} fill="currentColor" style={{ marginLeft: 2 }} />
        </div>
      </div>

      <div className="te-pf-video-caption">
        <div>
          <span className="te-pf-video-cat">{displayCategory}</span>
          <h3 className="te-pf-video-title">{displayTitle}</h3>
        </div>
        <span className="te-pf-video-cue">
          <Play size={12} fill="currentColor" />
          Watch Video
        </span>
      </div>
    </button>
  );
};

const PortfolioPage = () => {
  const smmPortfolio = useMemo(
    () => servicesData.find((s) => s.id === 'social-media-management')?.portfolio || [],
    []
  );

  const [websiteFilter, setWebsiteFilter] = useState('All Websites');
  const [videoFilter, setVideoFilter] = useState('All Videos');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  const websiteCounts = useMemo(() => {
    const counts = { 'All Websites': WEBSITE_PROJECTS.length };
    WEBSITE_PROJECTS.forEach((p) => {
      counts[p.group] = (counts[p.group] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredWebsites = useMemo(() => {
    if (websiteFilter === 'All Websites') return WEBSITE_PROJECTS;
    return WEBSITE_PROJECTS.filter((p) => p.group === websiteFilter);
  }, [websiteFilter]);

  const videoCounts = useMemo(() => {
    const counts = { 'All Videos': smmPortfolio.length };
    smmPortfolio.forEach((p) => {
      const label = formatVideoCategory(p.category);
      counts[label] = (counts[label] || 0) + 1;
    });
    return counts;
  }, [smmPortfolio]);

  const filteredVideos = useMemo(() => {
    if (videoFilter === 'All Videos') return smmPortfolio;
    return smmPortfolio.filter((p) => formatVideoCategory(p.category) === videoFilter);
  }, [videoFilter, smmPortfolio]);

  const landscapeVideos = useMemo(
    () => filteredVideos.filter((p) => p.orientation === 'landscape'),
    [filteredVideos]
  );

  const portraitVideos = useMemo(
    () => filteredVideos.filter((p) => p.orientation !== 'landscape'),
    [filteredVideos]
  );

  const handleOpenVideo = (videoProject) => {
    setSelectedProject({
      ...videoProject,
      type: 'video',
      displayTitle: formatVideoTitle(videoProject.title),
      displayCategory: formatVideoCategory(videoProject.category),
    });
  };

  return (
    <div className="te-pf-page">
      <SEO
        pageTitle="Portfolio | TalentElla Agency"
        description="Explore the websites, brand identities, and video campaigns we have built for our clients."
      />
      <style dangerouslySetInnerHTML={{ __html: PORTFOLIO_STYLES }} />

      {/* ── A. Interactive Hero Landing Section with Clear Jump CTAs ── */}
      <InteractiveHero
        theme="light"
        bgText="PORTFOLIO"
        tagline1="TALENTELLA"
        tagline2="PORTFOLIO PAGE"
        heading="IMPACTFUL"
        cursiveOverlay="Works"
        description={"Explore the websites, brand identities, and video campaigns we have built for our clients.\nClick any project below to read the overview or visit the live site."}
      >
        <div className="te-pf-jump-row" style={{ justifyContent: 'center' }}>
          <a href="#websites" className="te-pf-jump-btn te-pf-jump-btn-primary">
            <LayoutGrid size={17} />
            <span>Websites</span>
            <span className="te-pf-jump-count">{WEBSITE_PROJECTS.length}</span>
            <ArrowDown size={15} />
          </a>
          <a href="#videos" className="te-pf-jump-btn te-pf-jump-btn-secondary">
            <Film size={17} />
            <span>Videos & Reels</span>
            <span className="te-pf-jump-count">{smmPortfolio.length}</span>
            <ArrowDown size={15} />
          </a>
        </div>
        <p className="te-pf-jump-hint" style={{ marginTop: 0 }}>
          Scroll down to browse everything at your own pace.
        </p>
      </InteractiveHero>

      {/* ── B. Section 1: Websites & Digital Platforms ── */}
      <section id="websites" className="te-pf-band-warm">
        <div className="te-pf-container">
          <div className="te-pf-section-head">
            <span className="te-pf-section-eyebrow">01 / Websites</span>
            <h2 className="te-pf-section-title">Websites & Digital Platforms</h2>
            <p className="te-pf-section-sub">
              Click any website to view its summary, or open the live site directly in a new tab.
            </p>
          </div>

          <div className="te-pf-filter-bar" role="tablist" aria-label="Filter websites by category">
            {WEBSITE_FILTER_GROUPS.map((group) => {
              const active = websiteFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setWebsiteFilter(group)}
                  className={`te-pf-filter-btn ${active ? 'is-active' : ''}`}
                >
                  <span>{group}</span>
                  <span className="te-pf-filter-count">({websiteCounts[group] || 0})</span>
                </button>
              );
            })}
          </div>

          <div className="te-pf-web-grid">
            {filteredWebsites.map((project, index) => {
              const isFeatured =
                index === 0 &&
                (filteredWebsites.length === 1 ||
                  (filteredWebsites.length >= 3 && filteredWebsites.length % 2 === 1));
              const numLabel = String(index + 1).padStart(2, '0');

              return (
                <article
                  key={project.id}
                  className={`te-pf-web-card ${isFeatured ? 'is-featured' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject({ ...project, type: 'website' })}
                    className="te-pf-web-mat"
                    aria-label={`View details for ${project.title}`}
                  >
                    <div className="te-pf-web-thumb-frame">
                      <Image
                        src={project.image?.src || project.image}
                        alt={`${project.title} website preview`}
                        fill
                        sizes={
                          isFeatured
                            ? '(max-width: 1024px) 100vw, 760px'
                            : '(max-width: 820px) 100vw, 50vw'
                        }
                        className="te-pf-web-thumb-img"
                        priority={index < 3}
                      />
                    </div>
                  </button>

                  <div className="te-pf-web-body">
                    <div className="te-pf-web-info">
                      <div className="te-pf-web-meta">
                        <span className="te-pf-web-index">{numLabel}</span>
                        <span className="te-pf-web-slash" aria-hidden="true">/</span>
                        <span className="te-pf-web-group">{project.group}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject({ ...project, type: 'website' })}
                        className="te-pf-web-title-btn"
                      >
                        <h3 className="te-pf-web-title">{project.title}</h3>
                      </button>
                    </div>

                    <div className="te-pf-web-actions">
                      <button
                        type="button"
                        onClick={() => setSelectedProject({ ...project, type: 'website' })}
                        className="te-pf-overview-btn"
                      >
                        Details
                      </button>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="te-pf-visit-btn"
                      >
                        <span>Visit Site</span>
                        <ArrowUpRight size={15} strokeWidth={2.2} />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── C. Calm Editorial Testimonial Band ── */}
      <section className="te-pf-band-white" aria-label="Client testimonial">
        <div className="te-pf-container">
          <div className="te-pf-quote-wrap">
            <div className="te-pf-stars" aria-label="5 out of 5 stars">★★★★★</div>
            <blockquote className="te-pf-quote">
              “TalentElla didn’t just build us a website; they created a digital presence that changed how our clients see us. The return on investment has been remarkable.”
            </blockquote>
            <p className="te-pf-quote-author">— Enterprise Client Partner</p>
          </div>
        </div>
      </section>

      {/* ── D. Section 2: Video Production & Social Campaigns ── */}
      <section id="videos" className="te-pf-band-warm">
        <div className="te-pf-container">
          <div className="te-pf-section-head">
            <span className="te-pf-section-eyebrow">02 / Video & Social</span>
            <h2 className="te-pf-section-title">Videos, Commercials & Reels</h2>
            <p className="te-pf-section-sub">
              Click any video card below to watch it in full size with sound.
            </p>
          </div>

          <div className="te-pf-filter-bar" role="tablist" aria-label="Filter videos by category">
            {VIDEO_FILTER_GROUPS.map((group) => {
              const active = videoFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setVideoFilter(group)}
                  className={`te-pf-filter-btn ${active ? 'is-active' : ''}`}
                >
                  <span>{group}</span>
                  <span className="te-pf-filter-count">({videoCounts[group] || 0})</span>
                </button>
              );
            })}
          </div>

          {filteredVideos.length === 0 ? (
            <p className="te-pf-section-sub">No videos found in this category yet.</p>
          ) : (
            <>
              {landscapeVideos.length > 0 && (
                <div className="te-pf-subgrid-block">
                  <h3 className="te-pf-subgrid-label">Widescreen Films & Commercials</h3>
                  <div className="te-pf-video-landscape-grid">
                    {landscapeVideos.map((video, idx) => (
                      <VideoCard
                        key={video.id || `land-${idx}`}
                        project={video}
                        isLandscape
                        onSelect={handleOpenVideo}
                      />
                    ))}
                  </div>
                </div>
              )}

              {portraitVideos.length > 0 && (
                <div className="te-pf-subgrid-block">
                  <h3 className="te-pf-subgrid-label">Vertical Reels & Short-Form</h3>
                  <div className="te-pf-video-portrait-grid">
                    {portraitVideos.map((video, idx) => (
                      <VideoCard
                        key={video.id || `port-${idx}`}
                        project={video}
                        isLandscape={false}
                        onSelect={handleOpenVideo}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── E. Clean Bottom Contact CTA Band ── */}
      <section className="te-pf-cta-band">
        <div className="te-pf-container">
          <h2 className="te-pf-cta-title">Have a project in mind?</h2>
          <p className="te-pf-cta-desc">
            Tell us about your business and we will help you build a website, brand, or campaign that works.
          </p>
          <Link href="/#contact" className="te-pf-cta-btn">
            <span>Get in Touch</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      {/* ── Accessible Detail & Video Modal ── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="te-pf-modal-overlay"
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.displayTitle || selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`te-pf-modal-dialog ${selectedProject.type === 'video' ? 'is-video' : 'is-website'}`}
            >
              <div className="te-pf-modal-topbar">
                <div className="te-pf-modal-topbar-meta">
                  <span className="te-pf-modal-cat">
                    {selectedProject.type === 'video'
                      ? selectedProject.displayCategory
                      : selectedProject.group}
                  </span>
                  <h3 className="te-pf-modal-heading">
                    {selectedProject.displayTitle || selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="te-pf-close-btn"
                  aria-label="Close popup"
                >
                  <span>Close</span>
                  <X size={16} strokeWidth={2.4} />
                </button>
              </div>

              <div className="te-pf-modal-scroll">
                {selectedProject.type === 'video' ? (
                  <div>
                    <div className="te-pf-video-stage">
                      <video
                        src={selectedProject.content}
                        controls
                        autoPlay
                        playsInline
                        className="te-pf-video-player"
                      />
                    </div>
                    {selectedProject.description && (
                      <p className="te-pf-video-modal-desc">{selectedProject.description}</p>
                    )}
                  </div>
                ) : (
                  <div className="te-pf-website-detail-grid">
                    <div className="te-pf-modal-preview-frame">
                      <Image
                        src={selectedProject.image?.src || selectedProject.image}
                        alt={`${selectedProject.title} preview`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        style={{ objectFit: 'cover', objectPosition: 'center top' }}
                      />
                    </div>

                    <div>
                      {selectedProject.challenge && (
                        <div className="te-pf-modal-block">
                          <h4 className="te-pf-modal-label">The Goal</h4>
                          <p className="te-pf-modal-text">{selectedProject.challenge}</p>
                        </div>
                      )}

                      {selectedProject.solution && (
                        <div className="te-pf-modal-block">
                          <h4 className="te-pf-modal-label">What We Delivered</h4>
                          <p className="te-pf-modal-text">{selectedProject.solution}</p>
                        </div>
                      )}

                      {selectedProject.deliverables && selectedProject.deliverables.length > 0 && (
                        <div className="te-pf-modal-block">
                          <h4 className="te-pf-modal-label">Scope</h4>
                          <div className="te-pf-modal-tags">
                            {selectedProject.deliverables.map((item) => (
                              <span key={item} className="te-pf-modal-tag">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedProject.link && (
                        <a
                          href={selectedProject.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="te-pf-modal-primary-link"
                        >
                          <span>Visit Live Website</span>
                          <ExternalLink size={17} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortfolioPage;
