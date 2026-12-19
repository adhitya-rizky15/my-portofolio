import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ParallaxBannerText() {
  const bannerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });

  // Teks bergerak menyamping secara horizontal saat halaman di-scroll
  const xTop = useTransform(scrollYProgress, [0, 1], ['18%', '-22%']);
  const xBottom = useTransform(scrollYProgress, [0, 1], ['-18%', '22%']);

  return (
    <div
      ref={bannerRef}
      className="relative w-full overflow-hidden pt-16 pb-10 sm:pt-24 sm:pb-14 select-none"
    >
      {/* Gradasi Jembatan Halus dari Zona Gelap (#0B0F19) ke Zona Terang (#F8FAFC) */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B0F19] via-[#0B0F19]/40 to-transparent pointer-events-none" />

      <div className="flex flex-col gap-1 sm:gap-2 pointer-events-none">
        {/* Baris Teks Solid */}
        <motion.div style={{ x: xTop }} className="whitespace-nowrap will-change-transform">
          <span className="font-hero text-[6rem] sm:text-[9.5rem] md:text-[12.5rem] lg:text-[15rem] tracking-[0.04em] leading-[0.88] text-slate-900/90">
            PORTFOLIO • SHOWCASE • PORTFOLIO •
          </span>
        </motion.div>

        {/* Baris Teks Outline (Garis Tepi) */}
        <motion.div style={{ x: xBottom }} className="whitespace-nowrap will-change-transform">
          <span
            className="font-hero text-[6rem] sm:text-[9.5rem] md:text-[12.5rem] lg:text-[15rem] tracking-[0.04em] leading-[0.88] text-transparent"
            style={{ WebkitTextStroke: '2px rgba(15, 23, 42, 0.25)' }}
          >
            PROJECTS • CERTIFICATES • PROJECTS • CERTIFICATES •
          </span>
        </motion.div>
      </div>
    </div>
  );
}