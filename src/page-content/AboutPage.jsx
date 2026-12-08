'use client';

import React from 'react';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';

const AboutPage = () => {
  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}>
      <div style={{ paddingTop: '80px' }}>
        <AboutSection />
      </div>
      <Footer />
    </div>
  );
};

export default AboutPage;
