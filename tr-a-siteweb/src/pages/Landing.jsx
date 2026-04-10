import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import PillarsSection from '../components/landing/PillarsSection';
import HowSection from '../components/landing/HowSection';
import ScoreSection from '../components/landing/ScoreSection';
import ScreenshotsSection from '../components/landing/ScreenshotsSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import PricingSection from '../components/landing/PricingSection';
import Footer from '../components/landing/Footer';

export default function Landing() {
  return (
    <div style={{ backgroundColor: '#0a0f1e' }} className="min-h-screen overflow-x-hidden font-inter">
      <Navbar />
      <HeroSection />
      <PillarsSection />
      <HowSection />
      <ScoreSection />
      <ScreenshotsSection />
      <FeaturesSection />
      <PricingSection />
      <Footer />
    </div>
  );
}