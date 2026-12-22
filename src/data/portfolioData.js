export const navItems = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const personalInfo = {
  greeting: "Hi, I'm",
  fullName: 'Adhitya Rizky Ananda',
  bio: 'Web Dev yang berfokus pada pengembangan antarmuka modern, interaktif, dan berorientasi pada pengalaman pengguna. Antusias mengeksplorasi teknologi web serta desain visual.',
  cvUrl: '/assets/portfolio/CV.pdf',
  heroLayers: {
    heroMain: '/assets/hero/hero-main.jpg',
    skyMountain: '/assets/hero/mountain-bg.png',
    subjectCutout: '/assets/hero/subject-cutout.png',
    foliageLeft: '/assets/hero/foliage-left.png',
    foliageRight: '/assets/hero/foliage-right.png',
  },
  portraits: {
    primary: '/assets/profile/portrait-normal.png',
    revealed: '/assets/profile/portrait-alter.png',
    casual: '/assets/profile/portrait-casual.jpg',
  },
  copyrightName: 'Nama Anda',
};

export const educationData = [
  {
    id: 1,
    institution: 'ITB Widyagama Lumajang',
    period: '2022 - 2026',
    major: 'S1 Teknik Informatika',
    level: 'Perguruan Tinggi',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgfrrVEBgkifxPsv5NlCWxeM5npPV9FrCiv2KrZCFZ2A&s',
  },
  {
    id: 2,
    institution: 'SMK NURUL JADID',
    period: '2019 - 2022',
    major: 'Rekayasa Perangkat Lunak (RPL)',
    level: 'Sekolah Menengah Atas',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaHilll-lC4U7ZoN-ICOwedH6qFL0Q01rNasKN32eRTKDWb1xdWrgDtj6D&s=10',
  },
];

export const experienceData = [
  {
    id: 1,
    role: 'Asisten Praktikum Pemrograman Web',
    organization: 'Laboratorium Rekayasa Perangkat Lunak SMK',
    period: 'Sep 2024 - Jan 2025',
    type: 'Akademik',
    logo: 'https://placehold.co/64x64/1e293b/60a5fa?text=LAB',
  },
  {
    id: 2,
    role: 'UI/UX Designer Freelance',
    organization: 'Klien UMKM & Startup Lokal',
    period: 'Jun 2024 - Agu 2024',
    type: 'Freelance',
    logo: 'https://placehold.co/64x64/1e293b/60a5fa?text=UI',
  },
];

export const summaryFolders = [
  {
    id: 'projects',
    count: 4,
    label: 'Projects',
    targetTab: 'projects',
    previews: [
      '/assets/portfolio/pmi.png',
      '/assets/portfolio/kkn.PNG',
      '/assets/portfolio/transaksi.png',
      '/assets/portfolio/umkm.png',
    ],
  },
  
  {
    id: 'certificates',
    count: 5,
    label: 'Certificates',
    targetTab: 'certificates',
    previews: [
      '/assets/portfolio/1.png',
      '/assets/portfolio/2.png',
      '/assets/portfolio/3.png',
      '/assets/portfolio/4.png',
      '/assets/portfolio/5.png',
    ],
  },
];

export const portfolioData = {
  projects: [
    {
      id: 'p1',
      title: 'Sistem Informasi PMI Kabupaten Lumajang',
      description:
        'Platform web untuk pendaftaran seminar, manajemen tiket QR code, dan rekap kehadiran peserta secara real-time.',
      image: '/assets/portfolio/pmi.png',
      tech: ['Laravel', 'Tailwind CSS', 'Mysql'],
      demoUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'p2',
      title: 'Dashboard Website UMKM',
      description:
        'Aplikasi E-commerce di pasar UMKM Desa Biting .',
      image: '/assets/portfolio/umkm.png',
      tech: ['PHP', 'Mysql', 'REST API'],
      demoUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'p3',
      title: 'Website KKN Desa Karangsari Kampus ITB WIGA 2026',
      description:
        'Website informasi Kuliah Kerja Nyata Kampus ITB WIGA Lumajang tahun 2026.',
      image: '/assets/portfolio/kkn.PNG',
      tech: ['Vite', 'Tailwind CSS', 'Framer Motion'],
      demoUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
    {
      id: 'p4',
      title: 'Aplikasi Kasir Restoran',
      description:
        'Aplikasi Kasir Penjualan Toko/Restoran .',
      image: '/assets/portfolio/transaksi.png',
      tech: ['Mysql', 'Tailwind CSS', 'PHP','RestAPI'],
      demoUrl: 'https://example.com',
      repoUrl: 'https://github.com',
    },
  ],
  certificates: [
    {
      id: 'c1',
      title: 'Course Fullstack Developer',
      issuer: 'CodePolitan Course ',
      image: '/assets/portfolio/1.png',
    },
    {
      id: 'c2',
      title: 'Building RAG Agents with LLMs',
      issuer: 'NVIDIA • 2026',
      image: '/assets/portfolio/5.png',
    },
  ],
  
};

export const photoMoments = [
  { id: 1, src: '/assets/moments/1.jpeg', rotate: -4, caption: 'meng ALAM' },
  { id: 2, src: '/assets/moments/2.jpeg', rotate: 0, caption: 'Wisuda' },
  { id: 3, src: '/assets/moments/3.jpeg', rotate: 4, caption: 'Seminar Artifical Integent' },
];

export const socialLinks = [
  { id: 'linkedin', name: 'LinkedIn', handle: '@adhitya rizky', url: 'https://www.linkedin.com/in/adhitya-rizky-09697a38a?utm_source=share_via&utm_content=profile&utm_medium=member_android', color: 'bg-[#0A66C2]' },
  { id: 'instagram', name: 'Instagram', handle: '@adtyark1', url: 'https://www.instagram.com/adtyark1?gwpx=YWc3b3FsdmVkN282', color: 'bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600' },
  { id: 'github', name: 'GitHub', handle: '@adhitya-rizky15', url: 'https://github.com/adhitya-rizky15', color: 'bg-[#181717]' },
  { id: 'tiktok', name: 'TikTok', handle: '@Adhitya rizky', url: 'https://www.tiktok.com/@adhitya0981?_r=1&_t=ZS-9C1Dd1tknXb', color: 'bg-black' },
];
export const contactInfo = {
  isAvailable: true,
  availability: 'Terbuka untuk Proyek & Kolaborasi',
  location: 'Lumajang, Jawa Timur',
  country: 'Indonesia',
  timezone: 'Asia/Jakarta',
  timezoneLabel: 'WIB',
  // Opsional: tempel URL "src" dari Google Maps -> Bagikan -> Sematkan peta
  // Jika dibiarkan kosong (''), akan tampil visual kartu lokasi dark radar bawaan
  mapsEmbedUrl: '',
  mapsUrl: 'https://maps.google.com/?q=Indonesia',
  email: 'adhityarizky513@gmail.com',
  whatsappNumber: '6281949221240', // Format internasional tanpa tanda + atau spasi
  whatsappDisplay: '+62 819-4922-1240',
  whatsappMessage: 'Halo, saya melihat website portofolio Anda dan tertarik untuk berdiskusi.',
  responseTime: 'Biasanya membalas dalam 24 jam',
};