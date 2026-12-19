import React from 'react';
import { ArrowUp, MapPin } from 'lucide-react';
import { navItems, personalInfo, contactInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/90 bg-white/70 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200/70">
          {/* Nama & Asal Lokasi */}
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-extrabold text-slate-900">
             Adhitya Rizky Ananda
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 mt-1">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>
                {contactInfo.location}, {contactInfo.country}
              </span>
            </p>
          </div>

          {/* Navigasi Cepat */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="font-heading text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Tombol Kembali ke Atas */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
          >
            <span>Ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="pt-6 text-center text-xs font-medium text-slate-500">
          © {currentYear}{' '}
          <span className="font-bold text-slate-700">adhitya</span>™. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}