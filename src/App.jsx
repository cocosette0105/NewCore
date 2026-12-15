import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandingSection from './components/BrandingSection';
import LookAndFeelSection from './components/LookAndFeelSection';
import MediaPlanSection from './components/MediaPlanSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <BrandingSection />
        <LookAndFeelSection />
        <MediaPlanSection />
      </main>
      <Footer />
    </div>
  );
}
