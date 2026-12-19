import React from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { photoMoments } from '../data/portfolioData';

export default function PhotoCollage() {
  const moments = photoMoments.slice(0, 3);

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-5xl mx-auto overflow-hidden">
      {/* Header Galeri */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
          <Camera className="w-3.5 h-3.5" />
          <span>Captured Moments</span>
        </div>
        <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
          Highlights & <span className="text-blue-600">Activities</span>
        </h3>
      </motion.div>

      {/* Grid 3 Foto Momen Rata Tengah */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-xs sm:max-w-4xl mx-auto items-center justify-items-center">
        {moments.map((photo, index) => {
          const initialX = (1 - index) * 70;
          const initialY = index === 1 ? -12 : 12;

          return (
            <motion.div
              key={photo.id}
              initial={{
                opacity: 0,
                scale: 0.7,
                x: initialX,
                y: initialY,
                rotate: 0,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                rotate: photo.rotate,
              }}
              whileHover={{
                scale: 1.07,
                rotate: 0,
                zIndex: 30,
                transition: { type: 'spring', stiffness: 350, damping: 22 },
              }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 20,
                delay: index * 0.08,
              }}
              className="group relative w-full bg-white p-2.5 pb-9 rounded-2xl border border-slate-200/90 shadow-[0_12px_28px_rgba(15,23,42,0.1)] cursor-pointer select-none"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Caption Bergaya Polaroid */}
              <p className="font-hand absolute bottom-2 inset-x-3 text-center text-base sm:text-lg font-bold text-slate-700 leading-none truncate">
                {photo.caption}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}