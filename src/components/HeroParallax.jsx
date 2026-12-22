import React, { useEffect, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDown, ChevronDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Tekstur film grain statis (SVG inline ringan tanpa animasi/repaint)
const GRAIN_TEXTURE =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.75'/%3E%3C/svg%3E\")";

// Pola garis kontur topografi yang menyambung ke .bg-topo-dark di AboutSection
const TOPO_PATTERN =
  "url(\"data:image/svg+xml,%3Csvg width='400' height='400' viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 100 Q 100 50 200 100 T 400 100 M0 200 Q 120 140 220 200 T 400 200 M0 300 Q 80 250 180 300 T 400 300 M-50 50 Q 90 120 190 40 T 450 60 M-50 350 Q 110 280 230 360 T 450 340' fill='none' stroke='%2338bdf8' stroke-width='1.15' opacity='0.28'/%3E%3C/svg%3E\")";

// Debu cahaya matahari minimalis (hanya beberapa titik agar tetap tenang & elegan)
const SUN_DUST = [
  { id: 1, left: '14%', top: '28%', size: 3, driftX: 16, driftY: -34, duration: 13, delay: 0, opacity: 0.48 },
  { id: 2, left: '26%', top: '42%', size: 2.5, driftX: 20, driftY: -28, duration: 15, delay: 1.8, opacity: 0.38 },
  { id: 3, left: '38%', top: '24%', size: 3.5, driftX: -12, driftY: -36, duration: 16, delay: 3.2, opacity: 0.32 },
  { id: 4, left: '20%', top: '62%', size: 2.5, driftX: 14, driftY: -30, duration: 14, delay: 2.4, opacity: 0.4 },
  { id: 5, left: '48%', top: '50%', size: 3, driftX: -14, driftY: -26, duration: 17, delay: 4.5, opacity: 0.3 },
  { id: 6, left: '10%', top: '46%', size: 4, driftX: 12, driftY: -32, duration: 18, delay: 1, opacity: 0.25 },
];

const REVEAL_EASE = [0.22, 1, 0.36, 1];

export default function HeroParallax() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [imgFailed, setImgFailed] = useState(false);
  const [cutoutFailed, setCutoutFailed] = useState(false);
  const [timeWIB, setTimeWIB] = useState('');

  const heroSrc = personalInfo.heroLayers?.heroMain || '/assets/hero/hero-main.jpg';
  const cutoutSrc = personalInfo.heroLayers?.heroSubjectCutout || null;
  const hasCutout = Boolean(cutoutSrc && !cutoutFailed);

  // Jam live WIB (Asia/Jakarta)
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const updateClock = () => {
      setTimeWIB(formatter.format(new Date()).replace(/\./g, ':'));
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScrollScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.15]);

  const mistScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const textScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '-36%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.68], [1, 0]);

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  // Ken Burns tunggal berbasis MotionValue (agar foto utama & cutout PNG opsional selalu terkunci presisi)
  const kenBurnsScale = useMotionValue(1);

  useEffect(() => {
    if (shouldReduceMotion) {
      kenBurnsScale.set(1);
      return undefined;
    }

    const controls = animate(kenBurnsScale, [1, 1.05, 1], {
      duration: 24,
      repeat: Infinity,
      ease: 'easeInOut',
    });

    return () => controls.stop();
  }, [kenBurnsScale, shouldReduceMotion]);

  // Mouse parallax desktop (mengabaikan sentuhan mobile)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 65, damping: 24, mass: 0.6 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 65, damping: 24, mass: 0.6 });

  const bgMouseX = useTransform(smoothMouseX, [-0.5, 0.5], [11, -11]);
  const bgMouseY = useTransform(smoothMouseY, [-0.5, 0.5], [7, -7]);

  const mistMouseX = useTransform(smoothMouseX, [-0.5, 0.5], [18, -18]);
  const mistMouseY = useTransform(smoothMouseY, [-0.5, 0.5], [10, -10]);

  const textMouseX = useTransform(smoothMouseX, [-0.5, 0.5], [-12, 12]);
  const textMouseY = useTransform(smoothMouseY, [-0.5, 0.5], [-8, 8]);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === 'touch' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const handleScrollToPortfolio = (e) => {
    e.preventDefault();
    const target = document.getElementById('portfolio');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Helper framing identik agar cutout opsional tidak pernah meleset dari foto dasar
  const imageFramingClass =
    'w-full h-full object-cover object-[58%_52%] md:object-[50%_56%] brightness-[0.88] contrast-[1.06] saturate-[1.06]';

  return (
    <section
      id="home"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative h-[100svh] min-h-[620px] max-h-[1080px] w-full overflow-hidden bg-[#070B14] select-none"
    >
      {/* Mask tepi kiri halus khusus layar laptop/desktop agar foto menyatu ke latar gelap */}
      <style>{`
        @media (min-width: 768px) {
          .hero-portrait-mask {
            -webkit-mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 12%, black 26%, black 100%);
            mask-image: linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.45) 12%, black 26%, black 100%);
          }
        }
      `}</style>
      {/* LAYER 1: Foto Utama + Scroll Parallax + Mouse Parallax + Slow Ken Burns */}
      <motion.div
        style={{
          y: shouldReduceMotion ? '0%' : bgScrollY,
          scale: shouldReduceMotion ? 1.02 : bgScrollScale,
        }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { x: bgMouseX, y: bgMouseY }}
          className="w-full h-full will-change-transform"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { scale: kenBurnsScale }}
            className="w-full h-full origin-center will-change-transform"
          >
            {!imgFailed ? (
              <img
                src={heroSrc}
                alt={`${personalInfo.fullName} menatap pemandangan pegunungan`}
                onError={() => setImgFailed(true)}
                loading="eager"
                decoding="async"
                className={imageFramingClass}
              />
            ) : (
              <div
                className="w-full h-full"
                style={{
                  background:
                    'linear-gradient(180deg, #09152B 0%, #172A4F 48%, #0B0F19 100%)',
                }}
              />
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* LAYER 2: Color Grading (menyatukan warna siang ke tema gelap #0B0F19 & menonjolkan aksen kuning + biru) */}
      <div aria-hidden="true" className="absolute inset-0 z-[5] pointer-events-none">
        {/* Vignette atas agar Navbar glassmorphism kontras */}
        <div
          className="absolute inset-x-0 top-0 h-[34%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(7,11,20,0.78) 0%, rgba(7,11,20,0.34) 55%, rgba(7,11,20,0) 100%)',
          }}
        />
        {/* Gradasi sisi kiri agar teks editorial di ruang langit tajam */}
        <div
          className="absolute inset-y-0 left-0 w-full md:w-[68%]"
          style={{
            background:
              'linear-gradient(106deg, rgba(7,11,20,0.68) 0%, rgba(7,11,20,0.34) 44%, rgba(7,11,20,0) 80%)',
          }}
        />
        {/* Aksen hangat halus di area subjek + tint biru dingin lembut di sisi atmosfer */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 76% 68%, rgba(245,158,11,0.08) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(56,189,248,0.09) 0%, transparent 55%)',
          }}
        />
      </div>

      {/* LAYER 3: Kabut & Awan Organik Bergerak Pelan di Sekitar Gunung & Lembah */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: mistScrollY }}
        className="absolute inset-0 z-[10] pointer-events-none overflow-hidden"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { x: mistMouseX, y: mistMouseY }}
          className="relative w-full h-full will-change-transform"
        >
          {/* Bank kabut puncak gunung (kiri -> kanan -> kiri) */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { x: ['-9%', '9%', '-9%'], opacity: [0.42, 0.72, 0.42] }
            }
            transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[27%] -left-[22%] w-[144%] h-[34%] will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 36% 42% at 24% 58%, rgba(241,245,249,0.24) 0%, rgba(226,232,240,0.08) 50%, transparent 76%), radial-gradient(ellipse 30% 34% at 48% 46%, rgba(241,245,249,0.2) 0%, transparent 72%), radial-gradient(ellipse 38% 36% at 76% 56%, rgba(226,232,240,0.18) 0%, transparent 74%)',
            }}
          />

          {/* Bank kabut lembah hutan (kanan -> kiri -> kanan) */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { x: ['7%', '-11%', '7%'], opacity: [0.28, 0.52, 0.28] }
            }
            transition={{ duration: 38, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-[16%] -left-[18%] w-[138%] h-[36%] will-change-transform"
            style={{
              background:
                'radial-gradient(ellipse 40% 44% at 30% 60%, rgba(203,213,225,0.2) 0%, transparent 72%), radial-gradient(ellipse 34% 38% at 62% 52%, rgba(186,230,253,0.14) 0%, transparent 75%), radial-gradient(ellipse 32% 30% at 84% 70%, rgba(226,232,240,0.12) 0%, transparent 70%)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* LAYER 4: Sinar Matahari Hangat & Kilau Lensa Halus dari Kiri Atas */}
      <div aria-hidden="true" className="absolute inset-0 z-[12] pointer-events-none overflow-hidden">
        {/* Halo matahari pagi */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.35, 0.68, 0.35], scale: [1, 1.07, 1] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[20%] -left-[14%] w-[72vw] max-w-[780px] aspect-square will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(254,243,199,0.26) 0%, rgba(251,191,36,0.09) 34%, rgba(251,191,36,0) 68%)',
          }}
        />

        {/* Berkas cahaya diagonal */}
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: [0.2, 0.42, 0.2], x: ['0%', '2.5%', '0%'] }
          }
          transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[22%] -left-[10%] w-[95%] h-[115%] will-change-transform"
          style={{
            background:
              'linear-gradient(126deg, rgba(254,249,195,0.16) 0%, rgba(254,243,199,0.05) 24%, transparent 50%), linear-gradient(142deg, rgba(254,243,199,0.1) 0%, transparent 36%)',
          }}
        />

        {/* Subtle lens flare streak diagonal halus */}
        <motion.div
          animate={
            shouldReduceMotion ? undefined : { opacity: [0.08, 0.2, 0.08] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[10%] left-[6%] w-[36%] h-[2px] rotate-[28deg] origin-left will-change-transform"
          style={{
            background:
              'linear-gradient(90deg, rgba(254,243,199,0.55) 0%, rgba(56,189,248,0.22) 45%, transparent 100%)',
          }}
        />

        {/* Debu cahaya minimalis */}
        {!shouldReduceMotion &&
          SUN_DUST.map((mote) => (
            <motion.span
              key={mote.id}
              animate={{
                x: [0, mote.driftX, 0],
                y: [0, mote.driftY, 0],
                opacity: [0.08, mote.opacity, 0.08],
              }}
              transition={{
                duration: mote.duration,
                delay: mote.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                background:
                  'radial-gradient(circle, rgba(254,249,195,0.92) 0%, rgba(254,243,199,0.18) 65%, transparent 100%)',
              }}
              className="absolute rounded-full will-change-transform"
            />
          ))}
      </div>

      {/* LAYER 5 (OPSIONAL): Outline "PORTFOLIO" tipis di belakang subjek jika heroSubjectCutout aktif */}
      {hasCutout && (
        <motion.div
          aria-hidden="true"
          style={{
            y: shouldReduceMotion ? '0%' : textScrollY,
            opacity: shouldReduceMotion ? 0.2 : textOpacity,
          }}
          className="absolute inset-x-0 bottom-[22%] z-[14] flex justify-center pointer-events-none overflow-hidden"
        >
          <span
            className="font-hero text-[7rem] sm:text-[11rem] md:text-[14rem] tracking-[0.06em] leading-none text-transparent whitespace-nowrap"
            style={{ WebkitTextStroke: '1.5px rgba(248, 250, 252, 0.16)' }}
          >
            PORTFOLIO
          </span>
        </motion.div>
      )}

      {/* LAYER 6 (OPSIONAL): Cutout Tubuh PNG yang Terkunci Presisi ke Foto Utama */}
      {hasCutout && (
        <motion.div
          aria-hidden="true"
          style={{
            y: shouldReduceMotion ? '0%' : bgScrollY,
            scale: shouldReduceMotion ? 1.02 : bgScrollScale,
          }}
          className="absolute inset-0 z-[16] pointer-events-none will-change-transform"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { x: bgMouseX, y: bgMouseY }}
            className="w-full h-full will-change-transform"
          >
            <motion.div
              style={shouldReduceMotion ? undefined : { scale: kenBurnsScale }}
              className="w-full h-full origin-center will-change-transform"
            >
              <img
                src={cutoutSrc}
                alt=""
                onError={() => setCutoutFailed(true)}
                loading="eager"
                decoding="async"
                className={imageFramingClass}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}

      {/* LAYER 7: Film Grain Statis Tipis (menyatukan warna foto dengan teks digital) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[18] pointer-events-none opacity-[0.045]"
        style={{
          backgroundImage: GRAIN_TEXTURE,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
      />

      {/* LAYER 8: Teks Editorial dengan Masked Reveal + Aksen Kuning-Biru + Tombol CTA */}
      <motion.div
        style={{
          y: shouldReduceMotion ? '0%' : textScrollY,
          opacity: shouldReduceMotion ? 1 : textOpacity,
        }}
        className="relative z-20 h-full max-w-6xl mx-auto px-6 sm:px-10 flex flex-col justify-start pt-[20vh] sm:pt-[23vh] md:pt-[25vh] pointer-events-none"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { x: textMouseX, y: textMouseY }}
          className="flex flex-col items-start text-left max-w-xl will-change-transform"
        >
          {/* Badge status dengan aksen kuning mustard */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: REVEAL_EASE }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/50 border border-white/15 backdrop-blur-sm mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.75)] animate-pulse" />
            <span className="font-heading text-[10px] sm:text-xs font-semibold tracking-[0.22em] text-slate-200 uppercase">
              Web Dev • UI/UX Dev
            </span>
          </motion.div>

          {/* Subjudul (Masked Reveal) */}
          <div className="overflow-hidden py-1 -my-1 pr-2">
            <motion.span
              initial={shouldReduceMotion ? false : { y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.72, delay: 0.16, ease: REVEAL_EASE }}
              className="block font-heading text-xs sm:text-sm md:text-base font-bold tracking-[0.42em] text-sky-300 uppercase mb-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)]"
            >
              WELCOME TO MY
            </motion.span>
          </div>

          {/* Judul Utama (Masked Reveal) */}
          <div className="overflow-hidden py-1.5 -my-1.5 pr-3">
            <motion.h1
              initial={shouldReduceMotion ? false : { y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.88, delay: 0.24, ease: REVEAL_EASE }}
              className="font-hero text-[4.5rem] sm:text-[7rem] md:text-[8.8rem] lg:text-[10.5rem] tracking-[0.04em] leading-[0.86] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.68)]"
            >
              PORTFOLIO
            </motion.h1>
          </div>

          {/* Garis aksen penghubung: kuning mustard (foto) -> biru (tema web) */}
          <motion.div
            initial={shouldReduceMotion ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.42, ease: REVEAL_EASE }}
            className="w-24 h-[2.5px] mt-3 mb-2.5 rounded-full origin-left bg-gradient-to-r from-amber-400 via-amber-300 to-sky-400"
          />

          {/* Signature nama (Masked Reveal dengan padding aman untuk descender Caveat) */}
          <div className="overflow-hidden py-2 -my-2 pr-3">
            <motion.p
              initial={shouldReduceMotion ? false : { y: '115%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.72, delay: 0.48, ease: REVEAL_EASE }}
              className="font-hand text-2xl sm:text-3xl text-amber-200/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]"
            >
              — {personalInfo.fullName}
            </motion.p>
          </div>

          {/* 1 Tombol CTA Utama */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.62, ease: REVEAL_EASE }}
            className="mt-6 pointer-events-auto"
          >
            
          </motion.div>
        </motion.div>
      </motion.div>

      {/* LAYER 9: Jembatan Gradasi #0B0F19 + Garis Kontur Topografi ke Section About Me */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 sm:h-52 z-30 pointer-events-none"
        style={{
          background:
            'linear-gradient(0deg, #0B0F19 0%, rgba(11,15,25,0.92) 34%, rgba(11,15,25,0.42) 68%, rgba(11,15,25,0) 100%)',
        }}
      >
        {/* Garis kontur topografi memudar naik */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: TOPO_PATTERN,
            backgroundSize: '400px 400px',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 48%, transparent 100%)',
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 48%, transparent 100%)',
          }}
        />
      </div>

      {/* BAR BAWAH: Jam Live WIB (Kiri) & Indikator Scroll yang Memudar Saat Mulai Di-scroll (Tengah) */}
      <motion.div
        style={{ opacity: shouldReduceMotion ? 1 : scrollCueOpacity }}
        className="absolute inset-x-0 bottom-5 sm:bottom-6 z-40 max-w-6xl mx-auto px-6 sm:px-10 flex items-end justify-between pointer-events-none"
      >
        {/* Jam Live WIB */}
        <div className="flex flex-col items-start gap-0.5 font-heading text-[10px] sm:text-xs tracking-[0.2em] uppercase text-slate-300/85">
          <span className="inline-flex items-center gap-1.5 text-sky-300/90">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            WIB • ID
          </span>
          <span className="tabular-nums text-white/90 font-semibold">
            {timeWIB || '--:--:--'}
          </span>
        </div>

        {/* Indikator Scroll Tengah */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.9, ease: 'easeInOut' }}
          className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-300/85 text-[10px] sm:text-[11px] font-heading tracking-[0.25em] uppercase"
        >
          <span>Scroll</span>
          <ChevronDown className="w-4 h-4 mt-0.5 text-sky-400" />
        </motion.div>

        {/* Label tipis kanan (tersembunyi di layar kecil agar rapi) */}
        <span className="hidden sm:block font-heading text-[10px] sm:text-xs tracking-[0.2em] uppercase text-slate-400">
          Portfolio Edition
        </span>
      </motion.div>
    </section>
  );
}