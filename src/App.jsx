import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroParallax from './components/HeroParallax';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import SummaryFolders from './components/SummaryFolders';
import ParallaxBannerText from './components/ParallaxBannerText';
import PortfolioSection from './components/PortfolioSection';
import PhotoCollage from './components/PhotoCollage';
import ContactSection from './components/contactsection';
import Footer from './components/Footer';

export default function App() {
  const [activePortfolioTab, setActivePortfolioTab] = useState('projects');

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Navbar />

      {/* Zona Tema Gelap */}
      <div className="bg-topo-dark text-white">
        <HeroParallax />
        <AboutSection />
        <TimelineSection />
        <SummaryFolders onSelectFolder={(tab) => setActivePortfolioTab(tab)} />
      </div>

      {/* Zona Tema Terang */}
      <div className="bg-topo-light text-slate-900">
        <ParallaxBannerText />
        <PortfolioSection
          activeTab={activePortfolioTab}
          setActiveTab={setActivePortfolioTab}
        />
        <PhotoCollage />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}