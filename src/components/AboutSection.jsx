import React from 'react';
import { motion } from 'framer-motion';
import { FileText, FolderKanban } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import InteractivePortrait from './InteractivePortrait';

export default function AboutSection() {
  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('portfolio');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Header Judul Section */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 sm:mb-20"
      >
      <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
  About <span className="text-blue-400">Me</span>
</h2>
        <div className="w-16 h-1 bg-blue-500 mx-auto mt-4 rounded-full" />
      </motion.div>

      {/* Grid 3 Kolom: Sapaan & Nama | Foto Interaktif | Bio & CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Kolom Kiri */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <span className="font-hand text-2xl sm:text-3xl font-bold text-blue-400 tracking-wide mb-1">
  {personalInfo.greeting}
</span>
<h3 className="font-accent text-2xl sm:text-3xl xl:text-[2.15rem] font-extrabold leading-tight tracking-tight text-white mb-6">
  {personalInfo.fullName}
</h3>
          <a
            href={personalInfo.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-[0_0_25px_rgba(37,99,235,0.45)] hover:shadow-[0_0_30px_rgba(59,130,246,0.65)] transition-all duration-200"
          >
            <FileText className="w-4 h-4" />
            <span>View CV</span>
          </a>
        </motion.div>

        {/* Kolom Tengah: Foto dengan Cursor Mask Reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-4 flex justify-center"
        >
          <InteractivePortrait />
        </motion.div>

        {/* Kolom Kanan */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            {personalInfo.bio}
          </p>
          <a
            href="#portfolio"
            onClick={handleScrollToProjects}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white border border-white/15 font-semibold text-sm transition-all duration-200"
          >
            <FolderKanban className="w-4 h-4 text-blue-400" />
            <span>View Projects</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}