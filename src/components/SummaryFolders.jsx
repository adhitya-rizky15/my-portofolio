import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { summaryFolders, portfolioData } from '../data/portfolioData';

export default function SummaryFolders({ onSelectFolder }) {
  const handleFolderClick = (targetTab) => {
    if (onSelectFolder) {
      onSelectFolder(targetTab);
    }
    const target = document.getElementById('portfolio');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-12 pb-28 sm:pb-36 px-4 sm:px-8 max-w-3xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
        {summaryFolders.map((folder, idx) => {
          const itemCount = portfolioData[folder.targetTab]?.length ?? folder.count;

          return (
            <motion.button
              key={folder.id}
              type="button"
              onClick={() => handleFolderClick(folder.targetTab)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover="hover"
              className="group relative pt-6 text-left focus:outline-none cursor-pointer"
            >
              {/* Lidah Folder Bagian Atas Kiri */}
              <div className="w-28 h-6 rounded-t-2xl bg-slate-800/90 border-t border-x border-white/15 ml-3 transition-colors group-hover:bg-blue-900/50 group-hover:border-blue-400/40" />

              {/* Badan Utama Folder */}
              <div className="relative h-52 rounded-2xl rounded-tl-none bg-slate-900/80 backdrop-blur-md border border-white/15 group-hover:border-blue-400/50 shadow-[0_20px_40px_rgba(0,0,0,0.45)] p-6 flex flex-col justify-between overflow-visible transition-colors duration-300">
                {/* Tumpukan 3 Lembar Preview yang Mekar saat Hover */}
                <div className="relative h-24 w-full flex items-center justify-center">
                  {folder.previews.map((imgSrc, i) => {
                    const defaultRotate = (i - 1) * 4;
                    const hoverRotate = (i - 1) * 12;
                    const hoverX = (i - 1) * 26;

                    return (
                      <motion.img
                        key={i}
                        src={imgSrc}
                        alt=""
                        variants={{
                          hover: {
                            y: -26 - (i === 1 ? 6 : 0),
                            x: hoverX,
                            rotate: hoverRotate,
                            scale: 1.06,
                          },
                        }}
                        initial={{ y: 0, x: 0, rotate: defaultRotate, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        className="absolute w-32 h-20 object-cover rounded-lg border border-white/20 shadow-lg bg-slate-800"
                        style={{ zIndex: i === 1 ? 20 : 10 }}
                      />
                    );
                  })}
                </div>

                {/* Angka & Label Kategori di Bagian Bawah Folder */}
                <div className="relative z-30 flex items-end justify-between pt-3 border-t border-white/10">
                  <div>
                    <span className="font-accent block text-3xl sm:text-4xl font-extrabold text-white group-hover:text-blue-400 transition-colors">
                      {itemCount}
                    </span>
                    <span className="font-heading text-sm font-semibold text-slate-300">
                      {folder.label}
                    </span>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-white/5 group-hover:bg-blue-600 flex items-center justify-center text-slate-300 group-hover:text-white transition-all duration-200">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}