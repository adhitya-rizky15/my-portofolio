import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
import { educationData, experienceData } from '../data/portfolioData';

export default function TimelineSection() {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
        {/* KOLOM KIRI: EDUCATION (Sticky di Layar Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="lg:sticky lg:top-28"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400">
              <GraduationCap className="w-6 h-6" />
            </div>
           <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">Education</h3>
          </div>

          <div className="space-y-4">
            {educationData.map((edu, index) => (
              <div
                key={edu.id}
                className="group relative p-5 rounded-2xl bg-slate-900/75 backdrop-blur-md border border-white/10 hover:border-blue-500/40 transition-all duration-300 shadow-lg"
              >
                <div className="flex items-start gap-4">
                  {/* Nomor Urut + Logo Institusi */}
                  <div className="relative shrink-0">
                    <img
                      src={edu.logo}
                      alt={edu.institution}
                      className="w-12 h-12 rounded-xl object-cover bg-slate-800 border border-white/10"
                    />
                    <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center shadow">
                      {index + 1}
                    </span>
                  </div>

                  {/* Detail Pendidikan */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                        {edu.institution}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/25">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm font-medium mb-2">{edu.major}</p>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-800 text-slate-400 border border-white/5">
                      {edu.level}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* KOLOM KANAN: EXPERIENCE (Scrollable dengan Efek Pudar Atas & Bawah) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400">
                <Briefcase className="w-6 h-6" />
              </div>
             <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">Experience</h3>
            </div>
            <span className="text-xs text-slate-400 hidden sm:inline">
              Scroll untuk melihat semua
            </span>
          </div>

          <div className="max-h-[430px] overflow-y-auto mask-fade-y custom-scrollbar pr-2 py-6 space-y-4">
            {experienceData.map((exp, index) => (
              <div
                key={exp.id}
                className="group relative p-5 rounded-2xl bg-slate-900/75 backdrop-blur-md border border-white/10 hover:border-blue-500/40 transition-all duration-300 shadow-lg"
              >
                <div className="flex items-start gap-4">
                  {/* Nomor Urut + Logo Organisasi */}
                  <div className="relative shrink-0">
                    <img
                      src={exp.logo}
                      alt={exp.organization}
                      className="w-12 h-12 rounded-xl object-cover bg-slate-800 border border-white/10"
                    />
                    <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-slate-800 border border-blue-400/50 text-blue-300 text-xs font-bold flex items-center justify-center shadow">
                      {index + 1}
                    </span>
                  </div>

                  {/* Detail Pengalaman */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                        {exp.role}
                      </h4>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-white/10">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-slate-300 text-sm font-medium mb-2">{exp.organization}</p>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-blue-500/15 text-blue-300 border border-blue-500/20">
                      {exp.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}