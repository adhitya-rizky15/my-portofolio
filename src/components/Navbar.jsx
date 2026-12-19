import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { navItems } from '../data/portfolioData';

export default function Navbar() {
  const [activeTab, setActiveTab] = useState('home');

  // Deteksi otomatis section yang sedang dilihat saat user melakukan scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;

      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveTab(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setActiveTab(item.id);
    const target = document.getElementById(item.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[92vw]">
      <nav
        aria-label="Navigasi Utama"
        className="relative flex items-center gap-1 sm:gap-2 px-2 py-2 rounded-full bg-slate-900/75 backdrop-blur-md border border-white/15 shadow-[0_10px_30px_rgba(0,0,0,0.35)]"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item)}
              className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 select-none ${
                isActive ? 'text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {/* Kapsul Biru Aktif & Maskot yang Berpindah Halus */}
              {isActive && (
                <motion.div
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.6)] -z-10"
                >
                  {/* Karakter Maskot Mini di Atas Tab Aktif */}
                  <motion.div
                    initial={{ y: 4, scale: 0.8 }}
                    animate={{ y: [0, -3, 0], scale: 1 }}
                    transition={{
                      y: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' },
                      scale: { duration: 0.2 },
                    }}
                    className="absolute -top-6 left-1/2 -translate-x-1/2 pointer-events-none drop-shadow-md"
                  >
                    <svg
                      width="28"
                      height="24"
                      viewBox="0 0 36 30"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      {/* Antena / Tanduk Lucu */}
                      <path
                        d="M11 8L7 2M25 8L29 2"
                        stroke="#60A5FA"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <circle cx="7" cy="2" r="2" fill="#93C5FD" />
                      <circle cx="29" cy="2" r="2" fill="#93C5FD" />
                      {/* Kepala Maskot */}
                      <rect
                        x="5"
                        y="6"
                        width="26"
                        height="20"
                        rx="10"
                        fill="#1E293B"
                        stroke="#3B82F6"
                        strokeWidth="2"
                      />
                      {/* Visor / Mata */}
                      <rect x="9" y="11" width="18" height="9" rx="4.5" fill="#0F172A" />
                      <circle cx="14" cy="15.5" r="2" fill="#38BDF8" />
                      <circle cx="22" cy="15.5" r="2" fill="#38BDF8" />
                      {/* Tangan Mengintip di Tepi Kapsul */}
                      <circle cx="10" cy="26" r="2.5" fill="#60A5FA" />
                      <circle cx="26" cy="26" r="2.5" fill="#60A5FA" />
                    </svg>
                  </motion.div>
                </motion.div>
              )}

              <span className="relative z-10">{item.label}</span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}