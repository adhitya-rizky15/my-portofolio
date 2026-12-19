import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function HeroParallax() {
  const containerRef = useRef(null);

  // State fallback otomatis jika gambar PNG kustom belum dimasukkan ke public/assets/hero/
  const [imgError, setImgError] = useState({
    mountain: false,
    subject: false,
    foliageLeft: false,
    foliageRight: false,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Transformasi kecepatan berbeda untuk menciptakan efek kedalaman 3D (Parallax)
  const mountainY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const mountainScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const textY = useTransform(scrollYProgress, [0, 1], ['15%', '-55%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const subjectScale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  const leftFoliageX = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);
  const rightFoliageX = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const foliageScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[108vh] w-full overflow-hidden bg-gradient-to-b from-[#070B14] via-[#0F172A] to-[#0B0F19] select-none"
    >
      {/* LAYER 1: Langit & Gunung Bersalju (Paling Belakang) */}
      <motion.div
        style={{ y: mountainY, scale: mountainScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        {!imgError.mountain ? (
          <img
            src={personalInfo.heroLayers.skyMountain}
            alt="Pemandangan Gunung"
            onError={() => setImgError((prev) => ({ ...prev, mountain: true }))}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          /* Visual Cadangan Gunung & Langit Malam */
          <div className="w-full h-full relative bg-gradient-to-b from-[#091124] via-[#172554] to-[#0f172a]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(56,189,248,0.22),transparent_60%)]" />
            <svg
              viewBox="0 0 1440 800"
              preserveAspectRatio="none"
              className="absolute bottom-0 w-full h-[78%]"
            >
              {/* Gunung Belakang */}
              <polygon points="0,800 280,260 580,580 860,210 1180,560 1440,300 1440,800" fill="#1e293b" />
              {/* Puncak Salju */}
              <polygon points="280,260 215,380 265,360 285,395 325,355 350,375" fill="#e2e8f0" opacity="0.85" />
              <polygon points="860,210 785,355 835,335 865,375 910,330 945,355" fill="#f8fafc" opacity="0.9" />
              {/* Bukit Tengah */}
              <polygon points="0,800 0,480 420,380 760,620 1120,390 1440,500 1440,800" fill="#0f172a" />
            </svg>
          </div>
        )}
        {/* Overlay Gelap Tipis agar Teks Kontras */}
        <div className="absolute inset-0 bg-slate-950/30" />
      </motion.div>

      {/* LAYER 2: Teks Raksasa di Belakang Subjek Utama */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="absolute inset-x-0 top-[24%] sm:top-[22%] z-10 flex flex-col items-center text-center px-4 pointer-events-none will-change-transform"
      >
        <span className="font-heading text-xs sm:text-sm md:text-base font-bold tracking-[0.42em] text-blue-300 uppercase mb-1 drop-shadow">
          WELCOME TO MY
        </span>
        <h1 className="font-hero text-[5.5rem] sm:text-[8.5rem] md:text-[11rem] lg:text-[14rem] tracking-[0.04em] leading-[0.88] text-white/95 drop-shadow-[0_10px_35px_rgba(0,0,0,0.65)]">
          PORTFOLIO
        </h1>
      </motion.div>

     {/* LAYER 3: Subjek Utama di Tengah (Menutupi Sebagian Teks) */}
      <motion.div
        style={{ y: subjectY, scale: subjectScale }}
        className="absolute inset-x-0 bottom-0 z-20 flex justify-center items-end pointer-events-none will-change-transform"
      >
        {!imgError.subject ? (
          <img
            src={personalInfo.heroLayers.subjectCutout}
            alt={personalInfo.fullName}
            onError={() => setImgError((prev) => ({ ...prev, subject: true }))}
            className="h-[80vh] sm:h-[90vh] md:h-[98vh] w-auto object-contain object-bottom scale-110 origin-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
          />
        ) : (
          /* Visual Cadangan Siluet Subjek Berdiri Menghadap Gunung */
          <svg
            viewBox="0 0 320 460"
            className="h-[58vh] sm:h-[68vh] w-auto drop-shadow-[0_15px_35px_rgba(0,0,0,0.9)]"
          >
            {/* Kepala & Rambut */}
            <circle cx="160" cy="88" r="34" fill="#070B14" />
            {/* Bahu & Jaket/Hoodie */}
            <path
              d="M95 165 C95 135, 130 125, 160 125 C190 125, 225 135, 225 165 L242 310 L212 315 L205 460 L115 460 L108 315 L78 310 Z"
              fill="#070B14"
            />
            {/* Highlight Rim Light Biru Tipis di Bahu */}
            <path
              d="M97 165 C98 136, 130 126, 160 126 C190 126, 222 136, 223 165"
              stroke="#38BDF8"
              strokeWidth="2.5"
              fill="none"
              opacity="0.65"
            />
          </svg>
        )}
      </motion.div>

    {/* LAYER 4A: Pepohonan / Dedaunan Foreground Kiri */}
      <motion.div
        style={{ x: leftFoliageX, scale: foliageScale }}
        className="absolute -left-3 sm:-left-5 md:-left-7 bottom-0 top-0 w-[32%] sm:w-[26%] md:w-[24%] z-30 pointer-events-none origin-bottom-left will-change-transform"
      >
        {!imgError.foliageLeft ? (
          <img
            src={personalInfo.heroLayers.foliageLeft}
            alt=""
            onError={() => setImgError((prev) => ({ ...prev, foliageLeft: true }))}
            className="w-full h-full object-contain object-left-bottom brightness-75 contrast-110"
          />
        ) : (
          <svg viewBox="0 0 300 800" preserveAspectRatio="none" className="w-full h-full">
            <polygon points="0,0 130,240 45,240 185,490 60,490 230,800 0,800" fill="#050811" />
          </svg>
        )}
      </motion.div>

      {/* LAYER 4B: Pepohonan / Dedaunan Foreground Kanan (Otomatis Dicerminkan dari Kiri) */}
      <motion.div
        style={{ x: rightFoliageX, scale: foliageScale }}
        className="absolute -right-3 sm:-right-5 md:-right-7 bottom-0 top-0 w-[32%] sm:w-[26%] md:w-[24%] z-30 pointer-events-none origin-bottom-right will-change-transform"
      >
        {!imgError.foliageLeft ? (
          <div className="w-full h-full -scale-x-100">
            <img
              src={personalInfo.heroLayers.foliageLeft}
              alt=""
              className="w-full h-full object-contain object-left-bottom brightness-75 contrast-110"
            />
          </div>
        ) : (
          <svg viewBox="0 0 300 800" preserveAspectRatio="none" className="w-full h-full">
            <polygon points="300,0 170,240 255,240 115,490 240,490 70,800 300,800" fill="#050811" />
          </svg>
        )}
      </motion.div>
      {/* Gradasi Halus ke Section About Me (Dark Mode) */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/85 to-transparent z-30 pointer-events-none" />

      {/* Indikator Scroll Kecil di Bagian Bawah */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center text-slate-300/80 text-xs tracking-widest uppercase pointer-events-none"
      >
        <span>Scroll</span>
        <ChevronDown className="w-4 h-4 mt-0.5 text-blue-400" />
      </motion.div>
    </section>
  );
}