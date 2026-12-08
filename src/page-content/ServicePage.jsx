'use client';

import React from 'react';
import { ArrowLeft, Check, Code, Share2, Palette, Settings, Zap, ArrowUpRight, Shield, Database, LifeBuoy, Rocket, ChevronDown, ChevronUp, Smartphone } from 'lucide-react';
import { servicesData } from '../data/servicesData';
import SEO from '../components/SEO';
import InteractiveHero from '../components/InteractiveHero';

 
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const iconMap = {
  Code,
  Share2,
  Palette,
  Settings,
  Zap,
  Smartphone
};

/* ──────────────────────────────────────────────
   ServiceCard (Mirrored from Services.jsx)
   ────────────────────────────────────────────── */
const ServiceCard = ({ s }) => {
  const IconComponent = iconMap[s.icon] || Zap;
  const displayTitle = s.title.toUpperCase().split(' ').map((word, idx) => (
    <React.Fragment key={idx}>{word}<br /></React.Fragment>
  ));
  const targetPath = s.id === 'app-development' ? '/app-development' : `/services/${s.id}`;
  return (
    <Link href={targetPath} style={{ textDecoration: 'none', display: 'block', height: '100%', outline: 'none' }}>
      <div className="modern-service-card" style={{ position: 'relative', height: '100%', width: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', borderRadius: '24px' }}>
        <div className="card-giant-text">{displayTitle}</div>
        <div className="card-hover-content">
          <div className="blob-icon-wrapper"><IconComponent size={56} color="#000000" strokeWidth={2.5} /></div>
          <p className="card-hover-desc">{s.description}</p>
        </div>
      </div>
    </Link>
  );
};

/* ──────────────────────────────────────────────
   Expert Insight Section
   ────────────────────────────────────────────── */
const ExpertInsightSection = ({ service, isMobile }) => {
  if (!service.answerBlock) return null;
  return (
    <section style={{ padding: isMobile ? '60px 5% 40px' : '100px 8% 60px', backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '60vw', height: '60vw', background: 'radial-gradient(circle, rgba(172, 88, 233, 0.05) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', marginBottom: '2.5rem' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#AC58E9', boxShadow: '0 0 15px #AC58E9' }}></div>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#7C3AED', letterSpacing: '0.4em', textTransform: 'uppercase' }}>Expert Perspective</span>
          </div>
          <div itemScope itemType="https://schema.org/Answer" itemProp="acceptedAnswer">
            <h2 itemProp="text" style={{ color: '#0f1015', fontSize: 'clamp(1.5rem, 4vw, 2.4rem)', lineHeight: 1.5, fontWeight: 500, margin: 0, fontFamily: '"Playfair Display", serif', fontStyle: 'italic' }}>"{service.answerBlock.answer}"</h2>
          </div>
          <div style={{ marginTop: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
            <div style={{ width: '40px', height: '1px', backgroundColor: 'rgba(0,0,0,0.1)' }}></div>
            <span style={{ color: '#555562', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>TalentElla Core Insight</span>
            <div style={{ width: '40px', height: '1px', backgroundColor: 'rgba(0,0,0,0.1)' }}></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ──────────────────────────────────────────────
   FAQ Accordion
   ────────────────────────────────────────────── */
const TechMarquee = ({ serviceId }) => {
  const serviceMarquees = {
    'app-development': ['REACT NATIVE', 'FLUTTER', 'SWIFT', 'KOTLIN', 'FIREBASE', 'NODE.JS', 'AWS', 'GRAPHQL', 'MONGODB'],
    'website-development': ['REACT', 'NEXT.JS', 'VITE', 'NODE.JS', 'TYPESCRIPT', 'HTML5', 'CSS3', 'SEO', 'CORE WEB VITALS'],
    'social-media-management': ['INSTAGRAM', 'FACEBOOK', 'LINKEDIN', 'YOUTUBE', 'CONTENT CREATION', 'INFLUENCER MARKETING', 'AD CAMPAIGNS', 'ANALYTICS'],
    'visual-identity-design': ['LOGO DESIGN', 'BRAND BOOK', 'TYPOGRAPHY', 'COLOR PALETTE', 'ILLUSTRATOR', 'PHOTOSHOP', 'FIGMA', 'STATIONERY', 'REBRANDING']
  };

  const techStack = serviceMarquees[serviceId] || ['MARKETING', 'DEVELOPMENT', 'BRANDING', 'STRATEGY', 'CREATIVE', 'DESIGN', 'SEO', 'GROWTH'];

  return (
    <div style={{ padding: '3rem 0', borderTop: '1px solid rgba(0,0,0,0.08)', borderBottom: '1px solid rgba(0,0,0,0.08)', backgroundColor: '#ffffff', overflow: 'hidden', display: 'flex', position: 'relative' }}>
      <style>
        {`
          @keyframes scrollMarquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            white-space: nowrap;
            align-items: center;
            width: max-content;
            animation: scrollMarquee 30s linear infinite;
          }
          .marquee-track:hover {
            animation-play-state: paused;
          }
        `}
      </style>
      <div className="marquee-track">
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center' }}>
            {techStack.map((tech, j) => (
              <div key={j} style={{ display: 'flex', alignItems: 'center', cursor: 'default' }}>
                <span 
                  style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 900, color: 'transparent', WebkitTextStroke: '1.5px rgba(0,0,0,0.2)', textTransform: 'uppercase', letterSpacing: '0.15em', transition: 'all 0.3s ease' }}
                  onMouseOver={(e) => { e.target.style.color = '#7C3AED'; e.target.style.WebkitTextStroke = '0px'; e.target.style.textShadow = '0 0 20px rgba(172, 88, 233, 0.25)'; }} 
                  onMouseOut={(e) => { e.target.style.color = 'transparent'; e.target.style.WebkitTextStroke = '1.5px rgba(0,0,0,0.2)'; e.target.style.textShadow = 'none'; }}
                >
                  {tech}
                </span>
                <span style={{ color: '#AC58E9', margin: '0 3vw', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', fontWeight: 900 }}>*</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const ServiceFAQ = ({ faqs, isMobile }) => {
  const [openIndex, setOpenIndex] = useState(0);
  if (!faqs || faqs.length === 0) return null;
  return (
    <div className="te-svc-faq-layout" style={{ padding: isMobile ? '0 5%' : '0' }}>
      {/* Left Column: Title & CTA */}
      <div
        className="te-svc-faq-left"
        style={{
          textAlign: isMobile ? 'center' : 'left',
          marginBottom: isMobile ? '1rem' : '0',
        }}
      >
        <h2 style={{ 
          fontSize: isMobile ? 'clamp(1.8rem, 8vw, 2.4rem)' : 'clamp(2.5rem, 5vw, 4.5rem)', 
          fontWeight: 900, 
          lineHeight: 0.9, 
          color: '#0f1015', 
          margin: '0 0 1.2rem 0', 
          textTransform: 'uppercase', 
          letterSpacing: '-0.04em',
          wordBreak: isMobile ? 'break-word' : 'normal',
          overflowWrap: isMobile ? 'break-word' : 'normal',
          whiteSpace: isMobile ? 'normal' : 'nowrap',
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
        }}>
          QUESTIONS<br /><span style={{ color: '#AC58E9' }}>ANSWERED</span>
        </h2>
        <p style={{ 
          color: '#555562', 
          fontSize: '0.9rem', 
          lineHeight: 1.5, 
          marginBottom: '2rem', 
          maxWidth: isMobile ? '100%' : '300px',
          margin: isMobile ? '0 auto 2rem auto' : '0 0 2rem 0'
        }}>
          Have a specific query? Our experts are here to provide the clarity you need.
        </p>
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: '#7C3AED' }}
          onClick={() => {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
            else window.location.href = '/#contact';
          }}
          style={{ 
            padding: isMobile ? '1rem 2.2rem' : '1rem 2rem', 
            borderRadius: '100px', 
            background: '#AC58E9', 
            color: '#fff', 
            border: 'none', 
            fontWeight: 800, 
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            cursor: 'pointer',
            letterSpacing: '0.05em',
            transition: '0.3s ease',
            margin: isMobile ? '0 auto' : '0',
            boxShadow: '0 4px 15px rgba(172, 88, 233, 0.3)'
          }}
        >
          Ask a Question
        </motion.button>
      </div>

      {/* Right Column: Accordion */}
      <div style={{ flex: isMobile ? 'none' : '2.5', width: '100%', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        {faqs.map((faq, idx) => (
          <div key={idx} style={{ borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
            <button 
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)} 
              style={{ 
                width: '100%', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: isMobile ? '2.2rem 0' : '2rem 0', 
                background: 'none', 
                border: 'none', 
                cursor: 'pointer', 
                color: '#0f1015', 
                textAlign: 'left' 
              }}
            >
              <h3 style={{ 
                fontSize: isMobile ? '0.9rem' : '0.95rem', 
                fontWeight: 800, 
                margin: 0, 
                color: openIndex === idx ? '#AC58E9' : '#0f1015',
                textTransform: 'uppercase',
                maxWidth: '85%',
                transition: '0.3s ease',
                lineHeight: 1.4,
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
              }}>
                {faq.question}
              </h3>
              <span style={{ fontSize: isMobile ? '1.2rem' : '1.2rem', color: openIndex === idx ? '#AC58E9' : 'rgba(0,0,0,0.25)', fontWeight: 300, transition: '0.3s ease' }}>
                {openIndex === idx ? '−' : '+'}
              </span>
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: 'auto', opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }} 
                  style={{ overflow: 'hidden' }}
                >
                  <p style={{ 
                    color: '#555562', 
                    fontSize: isMobile ? '0.9rem' : '0.9rem', 
                    lineHeight: 1.6, 
                    paddingBottom: isMobile ? '2.2rem' : '2rem', 
                    margin: 0,
                    maxWidth: '100%'
                  }}>
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────────
   Related Services
   ────────────────────────────────────────────── */
const RelatedServices = ({ currentId, isMobile }) => {
  const related = servicesData.filter(s => s.id !== currentId);
  return (
    <section style={{ padding: isMobile ? '80px 5% 40px' : '120px 5% 60px', backgroundColor: '#ffffff', color: '#0f1015', textAlign: 'center', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 800, textTransform: 'uppercase', color: '#0f1015', marginBottom: '1rem', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>EXPLORE MORE SERVICES</h2>
        <p style={{ color: '#555562', fontSize: '1rem', marginBottom: '4rem', fontWeight: 500 }}>Discover more ways we can help you grow your brand.</p>
        <div className="services-grid-new" style={{ width: '100%' }}>
          {related.map(s => <ServiceCard key={s.id} s={s} />)}
        </div>
      </div>
    </section>
  );
};

/* ──────────────────────────────────────────────
   Pricing Card
   ────────────────────────────────────────────── */
const PricingCard = ({ plan, idx, isMobile, service }) => {
  const router = useRouter();
  const [isExpanded, setIsExpanded] = useState(false);
  const isPopular = plan.popular;
  
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.12, duration: 0.6 }}
      whileHover={isMobile ? {} : { y: -8 }}
      onClick={() => isMobile && setIsExpanded(!isExpanded)}
      style={{ 
        backgroundColor: isPopular ? '#faf5ff' : '#ffffff',
        borderRadius: '16px',
        border: isPopular ? '2px solid #AC58E9' : '1px solid rgba(0,0,0,0.08)',
        boxShadow: isPopular ? '0 10px 40px rgba(172, 88, 233, 0.15)' : '0 4px 20px rgba(0,0,0,0.03)',
        padding: isMobile ? '1.2rem 1rem' : '1.5rem 1.5rem',
        display: 'flex', 
        flexDirection: 'column',
        cursor: isMobile ? 'pointer' : 'default',
        position: 'relative',
        transition: 'all 0.3s ease',
        zIndex: isPopular ? 2 : 1,
      }}
    >
      {isPopular && (
        <div style={{
          position: 'absolute', top: '-0.8rem', left: '50%', transform: 'translateX(-50%)',
          padding: '0.3rem 1.2rem', borderRadius: '100px',
          background: '#AC58E9',
          color: '#fff', fontSize: '0.65rem', fontWeight: 900, letterSpacing: '0.15em',
          textTransform: 'uppercase', whiteSpace: 'nowrap',
          boxShadow: '0 4px 15px rgba(172, 88, 233, 0.4)'
        }}>
          Most Popular
        </div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: 900, margin: 0, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#0f1015', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{plan.name}</h3>
        <p style={{ color: '#7C3AED', fontSize: '0.65rem', fontWeight: 700, margin: '0.2rem 0 0', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{plan.subtitle}</p>
      </div>

      <div style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'baseline' }}>
        <span style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 900, letterSpacing: '-0.02em', color: '#0f1015' }}>{plan.price}</span>
        <span style={{ fontSize: '0.65rem', color: '#555562', fontWeight: 600, marginLeft: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{plan.billing}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: '#AC58E9', boxShadow: '0 0 8px #AC58E9' }} />
        <span style={{ fontSize: '0.7rem', color: '#555562', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Quick delivery</span>
      </div>

      <AnimatePresence>
        {(!isMobile || isExpanded) && (
          <motion.div
            initial={isMobile ? { height: 0, opacity: 0 } : {}}
            animate={isMobile ? { height: 'auto', opacity: 1 } : {}}
            exit={isMobile ? { height: 0, opacity: 0 } : {}}
            style={{ overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}
          >
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              {plan.features.map((f, i) => (
                <li key={i} style={{ fontSize: '0.75rem', color: '#555562', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <div style={{ width: 14, height: 14, borderRadius: '50%', backgroundColor: 'rgba(172, 88, 233, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Check size={10} color="#7C3AED" strokeWidth={3} />
                  </div>
                  <span style={{ fontWeight: 500 }}>{f}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: 'auto' }}>
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: isPopular ? '#7C3AED' : '#0f1015', color: '#fff' }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation();
                  const msg = `Hi TalentElla! I'm interested in starting a project. Service: ${service.title} — Plan: ${plan.name} (${plan.price}). Can you share more details?`;
                  const whatsappUrl = `https://wa.me/916200713833?text=${encodeURIComponent(msg)}`;
                  window.open(whatsappUrl, '_blank');
                }}
                style={{
                  width: '100%',
                  padding: '0.6rem 1rem',
                  borderRadius: '8px',
                  border: isPopular ? 'none' : '1px solid rgba(0,0,0,0.12)',
                  backgroundColor: isPopular ? '#AC58E9' : '#f8f9fc',
                  color: isPopular ? '#fff' : '#0f1015',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  fontSize: '0.7rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s ease',
                }}
              >
                Start Project <ArrowUpRight size={18} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isMobile && !isExpanded && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px dashed rgba(0,0,0,0.08)', textAlign: 'center', fontSize: '0.75rem', color: '#AC58E9', fontWeight: 600 }}>
          Tap to view details
        </div>
      )}
    </motion.div>
  );
};

/* ──────────────────────────────────────────────
   Main Service Page
   ────────────────────────────────────────────── */
const ServicePage = ({ customServiceId, customCityName }) => {
  const params = useParams();
  const id = customServiceId || params?.id;
  const service = servicesData.find(s => s.id === id);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleResize = () => setIsMobile(window.innerWidth <= 968);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [id]);

  if (!service) return null;
  const IconComponent = iconMap[service.icon] || Zap;

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#0f1015', minHeight: '100vh', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
      <SEO pageTitle={service.seo?.pageTitle || service.title} description={service.seo?.metaDescription || service.description} />
      
      <InteractiveHero 
        theme="light"
        bgText={service.title.replace(/^SMM\s*/i, '').split(' ')[0].toUpperCase()}
        tagline1="TALENTELLA"
        tagline2={customCityName ? `SERVICE DETAILS IN ${customCityName.toUpperCase()}` : "SERVICE DETAILS"}
        heading={`${service.title.replace(/^SMM\s*/i, '')}${customCityName ? ` in ${customCityName}` : ''}`}
        description={customCityName ? `Providing professional ${service.title} services for businesses in ${customCityName}. ${service.description}` : service.description}
        links={[
          { text: "FREE STRATEGY CALL", url: "/#contact" },
          { text: "BOOK CONSULTATION", url: "/#contact" }
        ]}
      />

      <TechMarquee  />

      <ExpertInsightSection service={service} isMobile={isMobile} />

      <section style={{ padding: isMobile ? '30px 5% 50px' : '60px 5% 70px', backgroundColor: '#ffffff', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          </div>
          <div style={{ 
            display: isMobile ? 'flex' : 'grid', 
            gridTemplateColumns: isMobile ? 'none' : 'repeat(3, 1fr)', 
            gap: isMobile ? '1rem' : '1.2rem', 
            maxWidth: '1100px', 
            margin: '0 auto',
            overflowX: isMobile ? 'auto' : 'visible',
            scrollSnapType: isMobile ? 'x mandatory' : 'none',
            WebkitOverflowScrolling: 'touch',
            padding: isMobile ? '0 5% 20px 5%' : '0'
          }} className="no-scrollbar">
            {service.subItems.map((item, idx) => {
              const lowerTitle = item.title.toLowerCase();
              let Icon = Zap;
              if (lowerTitle.includes('web') || lowerTitle.includes('app')) Icon = Code;
              if (lowerTitle.includes('e-com') || lowerTitle.includes('shop')) Icon = Rocket;
              if (lowerTitle.includes('design') || lowerTitle.includes('responsive')) Icon = Palette;
              if (lowerTitle.includes('seo') || lowerTitle.includes('search')) Icon = Shield;
              if (lowerTitle.includes('api') || lowerTitle.includes('database')) Icon = Database;
              if (lowerTitle.includes('perf') || lowerTitle.includes('speed')) Icon = Zap;
              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 15 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ delay: idx * 0.05 }} 
                  whileHover={isMobile ? {} : { y: -5, backgroundColor: 'rgba(172, 88, 233, 0.05)', borderColor: 'rgba(172, 88, 233, 0.3)' }} 
                  style={{ 
                    gridColumn: isMobile ? 'none' : (idx === 0 || idx === 3 || idx === 4) ? 'span 2' : 'span 1',
                    padding: isMobile ? '1.6rem 1.4rem' : '1.4rem 1.4rem', 
                    backgroundColor: '#f8f9fc', 
                    border: '1px solid rgba(0, 0, 0, 0.08)', 
                    borderRadius: '20px', 
                    position: 'relative', 
                    overflow: 'hidden', 
                    boxShadow: '0 2px 12px rgba(0,0,0,0.02)',
                    transition: 'all 0.3s ease',
                    minWidth: isMobile ? '88%' : 'auto',
                    scrollSnapAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.7rem'
                  }}
                >
                  <div style={{ position: 'absolute', top: '1rem', right: '1.2rem', fontSize: '1.5rem', fontWeight: 900, color: 'rgba(0, 0, 0, 0.06)', lineHeight: 1 }}>0{idx + 1}</div>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(172, 88, 233, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7C3AED', marginBottom: '0.5rem' }}><Icon size={14} /></div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f1015', marginBottom: '0.2rem', letterSpacing: '-0.01em', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{item.title}</h3>
                  <p style={{ color: '#555562', fontSize: '0.82rem', lineHeight: 1.5, margin: 0, maxWidth: (idx === 0 || idx === 3 || idx === 4) && !isMobile ? '70%' : '100%' }}>{item.description}</p>
                </motion.div>
              );
            })}
          </div>

          {isMobile && (
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
              {service.subItems.map((_, i) => (
                <div key={i} style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(172, 88, 233, 0.3)' }}></div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section style={{ padding: isMobile ? '60px 5%' : '80px 5%', backgroundColor: '#ffffff', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 850, marginTop: '0.4rem', color: '#0f1015', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Transparent Investment</h2>
          </div>
          <div className="te-svc-pricing-grid">{service.plans.map((p, i) => <PricingCard key={i} plan={p} idx={i} isMobile={isMobile} service={service} />)}</div>
        </div>
      </section>

      <section style={{ padding: isMobile ? '60px 5%' : '100px 5%', backgroundColor: '#ffffff', borderTop: '1px solid rgba(0,0,0,0.08)' }}>
        <ServiceFAQ faqs={service.faqs} isMobile={isMobile} />
      </section>
      
      <RelatedServices currentId={id} isMobile={isMobile} />
      

      <style>{`
        .te-svc-pricing-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; align-items: stretch; }
        @media (max-width: 1024px) { .te-svc-pricing-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 640px) { .te-svc-pricing-grid { grid-template-columns: 1fr; } }
        .te-svc-faq-layout { max-width: 1400px; margin: 0 auto; display: flex; flex-direction: row; gap: 6rem; align-items: flex-start; }
        .te-svc-faq-left { flex: 1.5; width: 100%; position: sticky; top: 100px; }
        @media (max-width: 900px) {
          .te-svc-faq-layout { flex-direction: column; gap: 2.5rem; }
          .te-svc-faq-left { flex: none; position: static; }
        }
        .services-grid-new { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
        @media (max-width: 1024px) { .services-grid-new { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 768px) { .services-grid-new { grid-template-columns: 1fr; } }
        .modern-service-card { background-color: #f8f9fc; border: 1px solid rgba(0,0,0,0.08); min-height: 400px; transition: all 0.4s ease; box-shadow: 0 4px 20px rgba(0,0,0,0.02); }
        @media (max-width: 768px) { .modern-service-card { min-height: 250px !important; } }
        .modern-service-card:hover { background-color: #AC58E9; border-color: #AC58E9; transform: translateY(-5px); box-shadow: 0 12px 30px rgba(172, 88, 233, 0.2); }
        .card-giant-text { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); font-size: clamp(1.2rem,3.5vw,2.8rem); font-weight: 900; color: #0f1015; line-height: 1; letter-spacing: -0.02em; pointer-events: none; transition: left 0.7s cubic-bezier(0.8,0,0.2,1), transform 0.7s cubic-bezier(0.8,0,0.2,1), opacity 0.5s ease; z-index: 1; width: 100%; text-align: center; font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .modern-service-card:hover .card-giant-text { left: 100%; transform: translate(0%,-50%); opacity: 0.05; }
        .card-hover-content { opacity: 0; transform: translateY(20px) scale(0.95); transition: opacity 0.4s ease, transform 0.4s ease; display: flex; flex-direction: column; align-items: center; gap: 1rem; z-index: 5; padding: 0 8%; text-align: center; }
        .modern-service-card:hover .card-hover-content { opacity: 1; transform: translateY(0) scale(1); transition: opacity 0.5s ease 0.2s, transform 0.5s ease 0.2s; }
        .blob-icon-wrapper { width: 90px; height: 90px; background-color: #ffffff; border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; display: flex; justify-content: center; align-items: center; animation: morph-blob 8s ease-in-out infinite alternate; box-shadow: 0 10px 30px rgba(0,0,0,0.15); }
        @keyframes morph-blob { 0% { border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%; } 33% { border-radius: 58% 42% 75% 25% / 76% 46% 54% 24%; } 66% { border-radius: 50% 50% 33% 67% / 55% 27% 73% 45%; } 100% { border-radius: 33% 67% 58% 42% / 63% 68% 32% 37%; } }
        .card-hover-desc { color: #ffffff; font-size: 0.9rem; font-weight: 600; line-height: 1.5; margin: 0; }
      `}</style>
    </div>
  );
};

export default ServicePage;
