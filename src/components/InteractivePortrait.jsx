import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function InteractivePortrait() {
  const containerRef = useRef(null);
  const [imgError, setImgError] = useState({ primary: false, revealed: false });

  // Koordinat kursor relatif terhadap kartu foto
  const mouseX = useMotionValue(150);
  const mouseY = useMotionValue(180);

  // Gerakan pegas halus untuk posisi kursor & bukaan lingkaran mask
  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28 });
  const maskRadius = useSpring(0, { stiffness: 280, damping: 24 });

  const maskImage = useMotionTemplate`radial-gradient(circle ${maskRadius}px at ${smoothX}px ${smoothY}px, black 72%, transparent 100%)`;

  const updateCursorPosition = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handlePointerEnter = (e) => {
    updateCursorPosition(e);
    maskRadius.set(125);
  };

  const handlePointerMove = (e) => {
    updateCursorPosition(e);
    if (maskRadius.get() === 0) {
      maskRadius.set(125);
    }
  };

  const handlePointerLeave = () => {
    maskRadius.set(0);
  };

  return (
    <div className="relative flex flex-col items-center">
      {/* Cahaya Ambient di Belakang Foto */}
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-blue-600/25 via-cyan-400/10 to-indigo-500/25 blur-2xl pointer-events-none" />

      <div
        ref={containerRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-64 sm:w-72 md:w-80 aspect-[4/5] rounded-3xl overflow-hidden bg-slate-900 border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.6)] cursor-crosshair select-none"
      >
        {/* LAPISAN 1: Foto Profil Utama (Normal) */}
        <div className="absolute inset-0 w-full h-full">
          {!imgError.primary ? (
            <img
              src={personalInfo.portraits.primary}
              alt={personalInfo.fullName}
              onError={() => setImgError((prev) => ({ ...prev, primary: true }))}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 flex items-end justify-center">
              <svg viewBox="0 0 240 300" className="w-full h-full">
                <circle cx="120" cy="95" r="42" fill="#E2E8F0" />
                <path
                  d="M78 90 C78 52, 162 52, 162 90 C155 72, 85 72, 78 90 Z"
                  fill="#0F172A"
                />
                <path
                  d="M45 300 L55 195 C58 165, 90 152, 120 152 C150 152, 182 165, 185 195 L195 300 Z"
                  fill="#2563EB"
                />
              </svg>
            </div>
          )}
        </div>

        {/* LAPISAN 2: Foto Alter-Ego / Spider-Man yang Tersingkap Mengikuti Kursor */}
        <motion.div
          style={{
            WebkitMaskImage: maskImage,
            maskImage: maskImage,
          }}
          className="absolute inset-0 w-full h-full bg-slate-900 pointer-events-none"
        >
          {!imgError.revealed ? (
            <img
              src={personalInfo.portraits.revealed}
              alt="Alter Ego"
              onError={() => setImgError((prev) => ({ ...prev, revealed: true }))}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-b from-red-950 via-slate-900 to-blue-950 flex items-end justify-center">
              <svg viewBox="0 0 240 300" className="w-full h-full">
                <circle cx="120" cy="95" r="42" fill="#DC2626" />
                <path d="M90 86 Q104 82 113 96 Q100 104 90 86 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
                <path d="M150 86 Q136 82 127 96 Q140 104 150 86 Z" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
                <path
                  d="M45 300 L55 195 C58 165, 90 152, 120 152 C150 152, 182 165, 185 195 L195 300 Z"
                  fill="#1D4ED8"
                />
              </svg>
            </div>
          )}
        </motion.div>

        {/* Badge Petunjuk Interaksi */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/10 text-[11px] text-slate-300 flex items-center gap-1.5 whitespace-nowrap pointer-events-none">
          <Sparkles className="w-3 h-3 text-blue-400" />
        </div>
      </div>
    </div>
  );
}