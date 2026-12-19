import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Award,
  X,
  Layers,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const tabs = [
  { id: 'projects', label: 'Projects' },
  { id: 'certificates', label: 'Certificates' },

];

export default function PortfolioSection({ activeTab, setActiveTab }) {
  const [startIndex, setStartIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [selectedItem, setSelectedItem] = useState(null);

  const currentItems = portfolioData[activeTab] || [];

  // Responsif jumlah kartu yang tampil sekaligus (1 HP, 2 Tablet, 3 Desktop)
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  // Reset posisi slider ke awal setiap kali ganti tab
  useEffect(() => {
    setStartIndex(0);
  }, [activeTab, itemsPerPage]);

  const maxIndex = Math.max(0, currentItems.length - itemsPerPage);
  const visibleItems = currentItems.slice(startIndex, startIndex + itemsPerPage);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section id="portfolio" className="relative py-12 sm:py-20 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Header & Tab Filter */}
      <div className="flex flex-col items-center text-center mb-12">
        <span className="font-heading text-blue-600 font-bold text-xs sm:text-sm tracking-widest uppercase mb-2">
  Selected Works & Achievements
</span>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-8">
  My <span className="text-blue-600">Portfolio</span>
</h2>

        {/* Tab Switcher Kapsul */}
        <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 sm:px-7 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activePortfolioTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-blue-600 shadow-md -z-10"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Area Carousel dengan Tombol Navigasi Kiri & Kanan */}
      <div className="relative flex items-center gap-3 sm:gap-5">
        {/* Tombol Panah Kiri */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={startIndex === 0}
          aria-label="Sebelumnya"
          className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Grid Kartu Aktif */}
        <div className="flex-1 overflow-hidden py-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTab}-${startIndex}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl bg-white border border-slate-200/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:shadow-[0_18px_40px_rgba(37,99,235,0.14)] hover:border-blue-300 overflow-hidden transition-all duration-300"
                >
                  <div>
                    {/* Thumbnail Gambar */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Konten Teks Kartu */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                        {item.title}
                      </h3>

                      {activeTab === 'projects' ? (
                        <>
                          <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-4">
                            {item.description}
                          </p>
                          {item.tech && (
                            <div className="flex flex-wrap gap-1.5 mb-2">
                              {item.tech.map((t) => (
                                <span
                                  key={t}
                                  className="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <p className="text-slate-500 text-sm font-medium flex items-center gap-1.5">
                          <Award className="w-4 h-4 text-blue-600 shrink-0" />
                          <span>{item.issuer}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Footer Tombol Aksi */}
                  <div className="px-5 pb-5 pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                    >
                      <span>
                        {activeTab === 'projects' ? 'Details' : 'View Certificate'}
                      </span>
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    {activeTab === 'projects' && item.demoUrl && (
                      <a
                        href={item.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Live Demo"
                        className="p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tombol Panah Kanan */}
        <button
          type="button"
          onClick={handleNext}
          disabled={startIndex >= maxIndex}
          aria-label="Berikutnya"
          className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 disabled:opacity-35 disabled:pointer-events-none transition-all duration-200 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Indikator Titik Halaman Carousel */}
      {maxIndex > 0 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                startIndex === idx ? 'w-7 bg-blue-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      )}

      {/* MODAL DETAIL PROJECT / CERTIFICATE / AWARD */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white shadow-2xl overflow-hidden border border-slate-200"
            >
              {/* Tombol Tutup Modal */}
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup Modal"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Gambar Besar */}
              <div className="w-full max-h-[360px] overflow-hidden bg-slate-100">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Informasi Lengkap */}
              <div className="p-6 sm:p-8">
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                  {selectedItem.title}
                </h3>

                {selectedItem.issuer && (
                  <p className="text-sm font-semibold text-blue-600 mb-4">
                    {selectedItem.issuer}
                  </p>
                )}

                {selectedItem.description && (
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-5">
                    {selectedItem.description}
                  </p>
                )}

                {selectedItem.tech && (
                  <div className="mb-6">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Tech Stack</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-100"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tautan Eksternal */}
                <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-100">
                  {(selectedItem.demoUrl || selectedItem.credentialUrl) && (
                    <a
                      href={selectedItem.demoUrl || selectedItem.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>
                        {activeTab === 'projects' ? 'Live Demo' : 'Lihat Kredensial'}
                      </span>
                    </a>
                  )}
                  {selectedItem.repoUrl && (
                    <a
                      href={selectedItem.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}