import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  MapPin,
  Clock,
  Send,
  Copy,
  Check,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import { personalInfo, socialLinks, contactInfo } from '../data/portfolioData';

const topicOptions = ['Proyek Web', 'Freelance', 'Kolaborasi', 'Sapaan'];

// Ikon brand SVG murni agar tajam dan aman di semua versi lucide-react
function BrandIcon({ id, className = 'w-5 h-5' }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.25.69-1.44 1.32-1.99 1.4-.51.08-1.16.11-1.87-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.2 1.04-2.5.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.41z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
        </svg>
      );
    case 'github':
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case 'tiktok':
      return (
        <svg className={`${className} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
        </svg>
      );
    default:
      return null;
  }
}

export default function ContactSection() {
  const [currentTime, setCurrentTime] = useState('');
  const [copiedField, setCopiedField] = useState(null);
  const [casualImgError, setCasualImgError] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: topicOptions[0],
    message: '',
  });
  const [contactStatus, setContactStatus] = useState({ type: 'idle', message: '' });

  // Jam lokal real-time (WIB / sesuai timezone di contactInfo)
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('id-ID', {
          timeZone: contactInfo.timezone || 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setCurrentTime(formatted.replace(/\./g, ':'));
      } catch {
        setCurrentTime('');
      }
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  // Salin teks ke clipboard dengan fallback aman
  const handleCopy = async (text, fieldName) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Kirim pesan form ke email via Web3Forms
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactStatus({ type: 'loading', message: '' });

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!accessKey || accessKey === 'your_web3forms_access_key') {
      setTimeout(() => {
        setContactStatus({
          type: 'success',
          message:
            'Mode Preview: Form siap digunakan. Tambahkan VITE_WEB3FORMS_KEY di file .env / Environment Variables Vercel agar pesan masuk ke email Anda.',
        });
        setContactForm({ name: '', email: '', topic: topicOptions[0], message: '' });
      }, 600);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[${contactForm.topic}] Pesan Baru dari ${contactForm.name}`,
          from_name: contactForm.name,
          email: contactForm.email,
          topic: contactForm.topic,
          message: contactForm.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setContactStatus({
          type: 'success',
          message: 'Terima kasih! Pesan Anda berhasil terkirim dan akan segera saya balas.',
        });
        setContactForm({ name: '', email: '', topic: topicOptions[0], message: '' });
      } else {
        throw new Error(result.message || 'Gagal mengirim pesan');
      }
    } catch {
      setContactStatus({
        type: 'error',
        message: 'Terjadi kendala saat mengirim pesan. Anda bisa menghubungi langsung lewat Email atau WhatsApp.',
      });
    }
  };

  const whatsappUrl = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(
    contactInfo.whatsappMessage
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28 px-4 sm:px-8 max-w-6xl mx-auto">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        {/* Badge Status Ketersediaan */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-slate-200/90 shadow-sm mb-5">
          <span className="relative flex h-2.5 w-2.5">
            {contactInfo.isAvailable && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            )}
            <span
              className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                contactInfo.isAvailable ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
          </span>
          <span className="font-heading text-xs font-bold tracking-wide text-slate-700">
            {contactInfo.availability}
          </span>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-3">
          Let's <span className="text-blue-600">Connect</span>
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          Punya ide proyek, ajakan kolaborasi, atau sekadar ingin menyapa? Temukan lokasi dan kanal komunikasi tercepat saya di bawah ini.
        </p>
      </motion.div>

      {/* Bento Grid 2 Kolom */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* ==================== KOLOM KIRI (5 Kolom): LOKASI & KONTAK LANGSUNG ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 flex flex-col gap-6"
        >
          {/* 1. Kartu Gelap Kontras: Asal Lokasi & Jam Lokal */}
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0B0F19] text-white p-6 sm:p-7 shadow-[0_20px_45px_rgba(15,23,42,0.18)] border border-slate-800">
            {/* Aksen grid & cahaya ambient halus */}
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(148,163,184,0.45) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />
            <div className="pointer-events-none absolute -top-20 -right-16 w-52 h-52 rounded-full bg-blue-600/25 blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-3 mb-5">
                <div>
                  <span className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-blue-400">
                    Based In
                  </span>
                  <h3 className="font-heading text-2xl sm:text-[1.7rem] font-bold text-white leading-tight mt-1">
                    {contactInfo.location}
                  </h3>
                  <p className="text-sm text-slate-400 mt-0.5">{contactInfo.country}</p>
                </div>

                {/* Pill Jam Lokal Real-Time */}
                {currentTime && (
                  <div className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold tabular-nums text-slate-200">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span>
                      {currentTime} {contactInfo.timezoneLabel}
                    </span>
                  </div>
                )}
              </div>

              {/* Area Peta: Embed Google Maps jika diisi, atau Visual Radar Estetik */}
              <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-white/10 bg-slate-900/90 group">
                {contactInfo.mapsEmbedUrl ? (
                  <iframe
                    src={contactInfo.mapsEmbedUrl}
                    title={`Peta lokasi ${contactInfo.location}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0 grayscale contrast-110 opacity-85 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center relative">
                    {/* Cincin radar konsentris */}
                    <div className="absolute w-24 h-24 rounded-full border border-blue-400/25 animate-ping [animation-duration:3s]" />
                    <div className="absolute w-36 h-36 rounded-full border border-slate-700/80" />
                    <div className="absolute w-52 h-52 rounded-full border border-slate-800/70" />
                    {/* Garis silang peta */}
                    <div className="absolute inset-x-0 top-1/2 h-px bg-slate-800/80" />
                    <div className="absolute inset-y-0 left-1/2 w-px bg-slate-800/80" />
                    {/* Pin lokasi */}
                    <div className="relative flex flex-col items-center">
                      <div className="w-11 h-11 rounded-2xl bg-blue-600 shadow-[0_0_25px_rgba(37,99,235,0.65)] flex items-center justify-center ring-4 ring-blue-500/25">
                        <MapPin className="w-5 h-5 text-white" />
                      </div>
                      <span className="mt-2.5 px-3 py-1 rounded-full bg-slate-950/85 border border-white/10 text-[11px] font-medium text-slate-300">
                        {contactInfo.location}
                      </span>
                    </div>
                  </div>
                )}

                {/* Tombol Buka di Google Maps */}
                <a
                  href={contactInfo.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-950/85 hover:bg-blue-600 backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-colors"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* 2. Kartu Kanal Kontak Langsung (Email & WhatsApp) */}
          <div className="p-6 rounded-[2rem] bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-[0_12px_35px_rgba(15,23,42,0.06)] space-y-3.5">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-heading text-lg font-bold text-slate-900">Kontak Langsung</h3>
              <span className="text-[11px] font-medium text-slate-500">
                {contactInfo.responseTime}
              </span>
            </div>

            {/* Baris Email + Tombol Salin */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </p>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="block text-sm font-bold text-slate-900 hover:text-blue-600 truncate transition-colors"
                >
                  {contactInfo.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(contactInfo.email, 'email')}
                aria-label="Salin alamat email"
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  copiedField === 'email'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-900 hover:text-white hover:border-slate-900'
                }`}
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Disalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            {/* Baris WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-emerald-50/70 hover:border-emerald-300 transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                <BrandIcon id="whatsapp" className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  WhatsApp
                </p>
                <p className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 truncate transition-colors">
                  {contactInfo.whatsappDisplay}
                </p>
              </div>
              <span className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 text-xs font-bold text-slate-700 transition-all">
                <span>Chat</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          {/* 3. Kartu Foto Profil Kasual */}
          <div className="p-2.5 rounded-[2rem] bg-white/95 border border-slate-200/90 shadow-[0_12px_35px_rgba(15,23,42,0.06)] flex-1 flex">
            <div className="relative w-full min-h-[190px] rounded-[1.5rem] overflow-hidden bg-slate-100">
              {!casualImgError ? (
                <img
                  src={personalInfo.portraits.casual}
                  alt={personalInfo.fullName}
                  onError={() => setCasualImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700" />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5 pt-12">
                <p className="font-hand text-xl font-bold text-blue-300 leading-none mb-1">
                  Mari ngobrol!
                </p>
                <p className="font-heading text-sm font-bold text-white">
                  {personalInfo.fullName}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ==================== KOLOM KANAN (7 Kolom): FORM PESAN & SOSIAL MEDIA ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          {/* 1. Kartu Form Kirim Pesan */}
          <div className="p-6 sm:p-8 rounded-[2rem] bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-[0_12px_35px_rgba(15,23,42,0.06)] flex-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                  Kirim Pesan Langsung
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  Pesan akan langsung diteruskan ke kotak masuk email saya
                </p>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-5">
              {/* Pilihan Topik Cepat */}
              <div>
                <span className="block text-xs font-bold text-slate-700 mb-2">
                  Topik Pembahasan
                </span>
                <div className="flex flex-wrap gap-2">
                  {topicOptions.map((topic) => {
                    const isSelected = contactForm.topic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setContactForm({ ...contactForm, topic })}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Masukkan nama Anda"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    Alamat Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="nama@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  Pesan Anda
                </label>
                <textarea
                  id="contact-message"
                  rows="5"
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Ceritakan singkat tentang proyek, jadwal, atau hal yang ingin didiskusikan..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all resize-none"
                />
              </div>

              {/* Umpan Balik Status Pengiriman */}
              <AnimatePresence mode="wait">
                {contactStatus.type !== 'idle' && contactStatus.type !== 'loading' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-start gap-2.5 ${
                      contactStatus.type === 'success'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {contactStatus.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{contactStatus.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <p className="text-xs text-slate-400">
                  Data Anda aman dan hanya digunakan untuk membalas pesan.
                </p>
                <button
                  type="submit"
                  disabled={contactStatus.type === 'loading'}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] disabled:opacity-60 text-white font-bold text-sm shadow-lg shadow-blue-600/20 transition-all cursor-pointer shrink-0"
                >
                  {contactStatus.type === 'loading' ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{contactStatus.type === 'loading' ? 'Mengirim...' : 'Kirim Pesan'}</span>
                </button>
              </div>
            </form>
          </div>

          {/* 2. Kartu Tautan Sosial Media ("Find Me On") */}
          <div className="p-6 sm:p-7 rounded-[2rem] bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading text-lg font-bold text-slate-900">Find Me On</h3>
              <span className="text-xs text-slate-400">Terhubung di media sosial</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {socialLinks.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200/80 hover:border-blue-300 hover:shadow-[0_10px_25px_rgba(37,99,235,0.08)] transition-all duration-200"
                >
                  <div
                    className={`w-11 h-11 rounded-xl ${soc.color} text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform`}
                  >
                    <BrandIcon id={soc.id} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-sm font-bold text-slate-900 group-hover:text-blue-600 truncate transition-colors">
                      {soc.name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{soc.handle}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}