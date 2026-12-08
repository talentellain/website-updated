'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

const DynamicShaderView = dynamic(
  () =>
    import('shaders/react').then((mod) => {
      const { Shader, Swirl, ChromaFlow, FlutedGlass, FilmGrain } = mod;
      return function ShaderView() {
        return (
          <Shader style={{ width: '100%', height: '100%' }} className="w-full h-full">
            <Swirl colorA="#ffffff" colorB="#f0f0f0" detail={1.7} />
            <ChromaFlow
              baseColor="#ffffff"
              downColor="#7c3aed"
              leftColor="#7c3aed"
              rightColor="#7c3aed"
              upColor="#7c3aed"
              momentum={13}
              radius={3.5}
            />
            <FlutedGlass
              aberration={0.61}
              angle={31}
              frequency={8}
              highlight={0.12}
              highlightSoftness={0}
              lightAngle={-90}
              refraction={4}
              shape="rounded"
              softness={1}
              speed={0.15}
            />
            <FilmGrain strength={0.05} />
          </Shader>
        );
      };
    }),
  { ssr: false }
);

const AMBIENT_FALLBACK_STYLE = {
  position: 'absolute',
  inset: 0,
  zIndex: 10,
  pointerEvents: 'none',
  width: '100%',
  height: '100%',
  overflow: 'hidden',
  background:
    'radial-gradient(circle at 75% 30%, rgba(124, 58, 237, 0.14), transparent 52%), radial-gradient(circle at 20% 75%, rgba(168, 85, 247, 0.10), transparent 50%), #EFEFEF',
};

export default function HeroShader() {
  const containerRef = useRef(null);
  const [eligible, setEligible] = useState(false);
  const [inViewport, setInViewport] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const checkEligibility = () => {
      const isDesktop = window.innerWidth > 768;
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      const saveData = Boolean(navigator.connection?.saveData);
      setEligible(isDesktop && !prefersReducedMotion && !saveData);
    };

    checkEligibility();
    window.addEventListener('resize', checkEligibility);
    return () => window.removeEventListener('resize', checkEligibility);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldRenderWebGL = eligible && inViewport;

  return (
    <div ref={containerRef} style={AMBIENT_FALLBACK_STYLE} aria-hidden="true">
      {shouldRenderWebGL && <DynamicShaderView />}
    </div>
  );
}
