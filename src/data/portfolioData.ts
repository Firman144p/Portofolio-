export type ProjectCategory = 'medical' | 'webapp' | 'business' | 'landing';

export interface ProjectItem {
  id: number;
  category: ProjectCategory;
  categoryLabel: string;
  name: string;
  description: string;
  techs: string[];
  liveUrl: string;
  domainHost: string;
  desktopImage?: string;
  mobileImage?: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  specialty: string;
}

export interface SkillItem {
  name: string;
  level: number;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TestimonialItem {
  initials: string;
  name: string;
  role: string;
  quote: string;
}

export interface TechItem {
  name: string;
  role: string;
}

export const SITE_IDENTITY = {
  brand: 'Firman Pratama',
  brandShort: 'FP',
  role: 'Web Developer',
  roles: ['Web Developer', 'UI Designer', 'Problem Solver', 'Freelancer'],
  heroDescription:
    'Menciptakan website yang tidak hanya indah, tapi juga fungsional dan berperforma tinggi. Solusi digital terbaik untuk bisnis kamu.',
  whatsappUrl: 'https://wa.me/6287811631739',
  whatsappNumber: '087811631739',
  email: 'firmanpratama144p@gmail.com',
  instagramHandle: '@f1rmnprtama',
  instagramUrl: 'https://www.instagram.com/f1rmnprtama/',
  githubUrl: 'https://github.com/Firman144p',
  linkedinUrl: 'https://www.linkedin.com/in/firman-pratama-b5b6843a5/',
  twitterUrl: 'https://x.com/intent/tweet?text=Firman%20Pratama%20%E2%80%94%20Web%20Developer',
  location: 'Indonesia',
  copyright: '© 2025 Firman Pratama. All rights reserved.',
};

export const HERO_STATS: StatItem[] = [
  { value: '2', label: 'Projects Completed' },
  { value: '2', label: 'Happy Clients' },
  { value: '1+', label: 'Years Experience' },
  { value: '24h', label: 'Avg. Response Time' },
];

export const ABOUT_CONTENT = {
  title: 'Saya Firman Pratama',
  subtitle: 'Web Developer yang passionate dalam menciptakan pengalaman digital yang bermakna.',
  quote:
    'Fokus pada kode bersih, desain yang memukau, dan hasil yang benar-benar mengkonversi — bukan sekadar tampil bagus.',
  paragraphs: [
    'Halo! Saya Firman Pratama, seorang Web Developer yang berfokus pada pembuatan website profesional, modern, dan responsif. Saya memiliki pengalaman membangun website untuk berbagai industri, mulai dari bisnis, klinik medis, hingga landing page yang mengkonversi.',
    'Salah satu project kebanggaan saya adalah website klinik gigi Madesenawadental yang sudah live. Saya berkomitmen memberikan hasil terbaik dengan kode bersih dan desain memukau.',
  ],
};

export const SKILLS: SkillItem[] = [
  { name: 'HTML & CSS', level: 95 },
  { name: 'JavaScript', level: 88 },
  { name: 'React.js', level: 80 },
  { name: 'UI/UX Design', level: 82 },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Web Development',
    description:
      'Pengembangan website profesional dengan teknologi modern, code bersih, dan performa optimal.',
    specialty: 'HTML · CSS · JavaScript',
  },
  {
    index: '02',
    title: 'UI/UX Design',
    description:
      'Desain antarmuka yang intuitif, menarik, dan meningkatkan konversi pengunjung menjadi pelanggan.',
    specialty: 'Figma · Design System',
  },
  {
    index: '03',
    title: 'Landing Page',
    description:
      'Landing page yang dioptimalkan untuk konversi tinggi, cepat, dan responsif di semua perangkat.',
    specialty: 'Conversion Focused',
  },
  {
    index: '04',
    title: 'Website Bisnis',
    description:
      'Solusi website komprehensif untuk usaha kamu — dari profil perusahaan hingga toko online.',
    specialty: 'Business · E-commerce',
  },
  {
    index: '05',
    title: 'Website Klinik/Medis',
    description:
      'Website profesional untuk klinik, dokter, dan layanan kesehatan dengan fitur booking dan profil lengkap.',
    specialty: 'Medical · Healthcare',
  },
  {
    index: '06',
    title: 'Responsive Design',
    description:
      'Semua website yang saya buat tampil sempurna di desktop, tablet, maupun smartphone.',
    specialty: 'Mobile First',
  },
];

export const TECH_STACK: TechItem[] = [
  { name: 'HTML5', role: 'Semantic Markup' },
  { name: 'CSS3', role: 'Responsive Layout' },
  { name: 'JavaScript', role: 'Interactive Logic' },
  { name: 'React', role: 'Component Architecture' },
  { name: 'Figma', role: 'Interface Design' },
  { name: 'Git', role: 'Version Control' },
  { name: 'Netlify', role: 'Production Hosting' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    category: 'medical',
    categoryLabel: 'Medical',
    name: 'Madesenawadental Clinic',
    description:
      'Website klinik gigi profesional dengan informasi dokter dr. Made Senawa, layanan, galeri, dan form kontak. Desain clean dan responsif.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://madesenawadental.netlify.app',
    domainHost: 'madesenawadental.netlify.app',
    desktopImage: '/projects/madesenawa-desktop.png',
    mobileImage: '/projects/madesenawa-mobile.png',
  },
  {
    id: 2,
    category: 'webapp',
    categoryLabel: 'Web App',
    name: 'UNG Find',
    description:
      'Aplikasi web layanan barang hilang dan temuan untuk kampus Universitas Negeri Gorontalo tanpa login — dilengkapi laporan cepat, pantau klaim, dan chat pemilik.',
    techs: ['React', 'Vite', 'Supabase'],
    liveUrl: 'https://ungfind.netlify.app',
    domainHost: 'ungfind.netlify.app',
    desktopImage: '/projects/ungfind-desktop.png',
    mobileImage: '/projects/ungfind-mobile.png',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'MS',
    name: 'dr. Made Senawa',
    role: 'Madesenawadental Clinic',
    quote:
      '"Firman sangat profesional dan cepat dalam mengerjakan website klinik kami. Hasilnya melebihi ekspektasi, desainnya bersih dan mudah digunakan oleh pasien kami."',
  },
];

export const SERVICE_OPTIONS: string[] = [
  'Web Development',
  'Landing Page',
  'Website Bisnis',
  'Website Klinik/Medis',
  'UI/UX Design',
  'Responsive Design',
  'Lainnya',
];

export interface ServiceOption {
  value: string;
  label: string;
}

export interface LocalizedContent {
  heroDescription: string;
  roles: string[];
  stats: StatItem[];
  about: {
    title: string;
    subtitle: string;
    quote: string;
    paragraphs: string[];
  };
  skillNotes: Record<string, string>;
  services: ServiceItem[];
  techStack: TechItem[];
  projects: ProjectItem[];
  testimonials: TestimonialItem[];
  serviceOptions: ServiceOption[];
  nav: {
    home: string;
    about: string;
    services: string;
    techStack: string;
    portfolio: string;
    contact: string;
    hireMe: string;
    hireMeWhatsapp: string;
    openMenu: string;
    closeMenu: string;
    switchLang: string;
  };
  hero: {
    lightMode: string;
    darkMode: string;
    activateLight: string;
    activateDark: string;
    viewPortfolio: string;
    hireMe: string;
    selectFeatured: string;
    prevProject: string;
    nextProject: string;
    viewCaseStudy: string;
    liveDemo: string;
    watchIntro: string;
  };
  aboutSection: {
    eyebrow: string;
    competencies: string;
    competenciesHint: string;
    videoTitle: string;
    videoSubtitle: string;
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    consultCta: string;
  };
  techSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  portfolioSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filterLabel: string;
    filters: {
      all: string;
      medical: string;
      webapp: string;
      business: string;
      landing: string;
    };
    detail: string;
    liveDemo: string;
    close: string;
    closeModalAria: string;
    viewDetailAria: (name: string) => string;
  };
  testimonialsSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ratingAria: string;
    prevAria: string;
    nextAria: string;
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    locationLabel: string;
    locationValue: string;
    successTitle: string;
    successSubtitle: string;
    openWhatsapp: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    directWhatsappNote: string;
    errorRequired: string;
    errorEmail: string;
    waHeading: string;
    waName: string;
    waEmail: string;
    waService: string;
    waServiceNone: string;
    waMessage: string;
  };
  misc: {
    skipIntro: string;
    backToTopAria: string;
    backToTopTitle: string;
    socialSidebarAria: string;
    copyright: string;
    videoModalTitle: string;
    downloadVideo: string;
    closeVideoAria: string;
  };
}

const CONTENT_BY_LANG: Record<'id' | 'en', LocalizedContent> = {
  id: {
    heroDescription: SITE_IDENTITY.heroDescription,
    roles: SITE_IDENTITY.roles,
    stats: [
      { value: '2', label: 'Proyek Selesai' },
      { value: '2', label: 'Klien Puas' },
      { value: '1+', label: 'Tahun Pengalaman' },
      { value: '24 jam', label: 'Rata-rata Respons' },
    ],
    about: ABOUT_CONTENT,
    skillNotes: {
      'HTML & CSS':
        'Semantic markup, arsitektur Fluid Grid & Flexbox, aksesibilitas WCAG AA, dan animasi 60fps.',
      JavaScript:
        'Interaksi DOM responsif, state management modular, validasi formulir, dan performa tinggi.',
      'React.js':
        'Arsitektur komponen reusable, hooks terstruktur, dan antarmuka aplikasi web modern.',
      'UI/UX Design':
        'Hierarki visual yang jelas, user flow berorientasi konversi, dan design system konsisten.',
    },
    services: SERVICES,
    techStack: [
      { name: 'HTML5', role: 'Markup Semantik' },
      { name: 'CSS3', role: 'Layout Responsif' },
      { name: 'JavaScript', role: 'Logika Interaktif' },
      { name: 'React', role: 'Arsitektur Komponen' },
      { name: 'Figma', role: 'Desain Antarmuka' },
      { name: 'Git', role: 'Kontrol Versi' },
      { name: 'Netlify', role: 'Hosting Produksi' },
    ],
    projects: PROJECTS,
    testimonials: TESTIMONIALS,
    serviceOptions: [
      { value: 'Web Development', label: 'Web Development' },
      { value: 'Landing Page', label: 'Landing Page' },
      { value: 'Website Bisnis', label: 'Website Bisnis' },
      { value: 'Website Klinik/Medis', label: 'Website Klinik/Medis' },
      { value: 'UI/UX Design', label: 'UI/UX Design' },
      { value: 'Responsive Design', label: 'Responsive Design' },
      { value: 'Lainnya', label: 'Lainnya' },
    ],
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      services: 'Layanan',
      techStack: 'Teknologi',
      portfolio: 'Portofolio',
      contact: 'Kontak',
      hireMe: 'Hire Me',
      hireMeWhatsapp: 'Hire Me via WhatsApp',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
      switchLang: 'Ganti bahasa',
    },
    hero: {
      lightMode: 'Light',
      darkMode: 'Dark',
      activateLight: 'Aktifkan mode terang',
      activateDark: 'Aktifkan mode gelap',
      viewPortfolio: 'Lihat Portfolio',
      hireMe: 'Hire Me',
      selectFeatured: 'Pilih proyek unggulan',
      prevProject: 'Proyek sebelumnya',
      nextProject: 'Proyek berikutnya',
      viewCaseStudy: 'Lihat Studi Kasus',
      liveDemo: 'Live Demo',
      watchIntro: 'Video Intro',
    },
    aboutSection: {
      eyebrow: '01. Tentang Saya',
      competencies: 'Kompetensi Utama',
      competenciesHint: 'Pilih keahlian untuk melihat fokus implementasi',
      videoTitle: 'Video Perkenalan',
      videoSubtitle: 'Profil, layanan & karya nyata (00:31)',
    },
    servicesSection: {
      eyebrow: '02. Layanan',
      heading: 'Apa yang Saya Tawarkan',
      subtitle: 'Layanan lengkap untuk kebutuhan digital bisnis kamu.',
      consultCta: 'Konsultasi',
    },
    techSection: {
      eyebrow: '03. Teknologi',
      heading: 'Tools & Teknologi',
      subtitle: 'Teknologi yang saya gunakan untuk membangun produk digital berkualitas tinggi.',
    },
    portfolioSection: {
      eyebrow: '04. Portofolio',
      heading: 'Project Terbaru',
      subtitle: 'Beberapa project yang telah berhasil saya selesaikan.',
      filterLabel: 'Filter kategori portfolio',
      filters: {
        all: 'Semua',
        medical: 'Medis',
        webapp: 'Web App',
        business: 'Bisnis',
        landing: 'Landing Page',
      },
      detail: 'Detail',
      liveDemo: 'Live Demo',
      close: 'Tutup',
      closeModalAria: 'Tutup detail project',
      viewDetailAria: (name: string) => `Lihat detail ${name}`,
    },
    testimonialsSection: {
      eyebrow: '05. Testimoni',
      heading: 'Kata Mereka',
      subtitle: 'Kepercayaan klien adalah prioritas utama saya.',
      ratingAria: 'Rating 5 dari 5',
      prevAria: 'Testimoni sebelumnya',
      nextAria: 'Testimoni berikutnya',
    },
    contactSection: {
      eyebrow: '06. Kontak',
      heading: 'Ayo Berkolaborasi!',
      subtitle: 'Punya project menarik? Hubungi saya dan wujudkan ide kamu.',
      locationLabel: 'Lokasi',
      locationValue: 'Indonesia',
      successTitle: 'Pesan berhasil terkirim!',
      successSubtitle: 'Saya akan menghubungi kamu segera.',
      openWhatsapp: 'Buka WhatsApp',
      sendAnother: 'Kirim Pesan Lain',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'John Doe',
      emailLabel: 'Email',
      emailPlaceholder: 'john@email.com',
      serviceLabel: 'Jenis Layanan',
      servicePlaceholder: 'Pilih layanan...',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Ceritakan project atau kebutuhan kamu...',
      submitBtn: 'Kirim Pesan',
      directWhatsappNote: 'Terhubung langsung ke WhatsApp · 087811631739',
      errorRequired: 'Mohon isi nama lengkap, email, dan pesan terlebih dahulu.',
      errorEmail: 'Mohon masukkan alamat email yang valid.',
      waHeading: 'Pesan dari Portfolio Website',
      waName: 'Nama',
      waEmail: 'Email',
      waService: 'Layanan',
      waServiceNone: 'Belum dipilih',
      waMessage: 'Pesan',
    },
    misc: {
      skipIntro: 'Skip Intro',
      backToTopAria: 'Kembali ke atas',
      backToTopTitle: 'Kembali ke Atas',
      socialSidebarAria: 'Sidebar Media Sosial',
      copyright: '© 2025 Firman Pratama. Hak cipta dilindungi.',
      videoModalTitle: 'Video Perkenalan — Firman Pratama',
      downloadVideo: 'Unduh MP4',
      closeVideoAria: 'Tutup video perkenalan',
    },
  },
  en: {
    heroDescription:
      'Crafting websites that are not only visually compelling, but also functional and high-performing. The right digital solution for your business.',
    roles: ['Web Developer', 'UI Designer', 'Problem Solver', 'Freelancer'],
    stats: HERO_STATS,
    about: {
      title: "I'm Firman Pratama",
      subtitle: 'A Web Developer passionate about crafting meaningful digital experiences.',
      quote:
        'Focused on clean code, striking design, and results that actually convert — not just looking good.',
      paragraphs: [
        "Hello! I'm Firman Pratama, a Web Developer focused on building professional, modern, and responsive websites. I have experience building websites across industries — from business sites and medical clinics to high-converting landing pages.",
        'One of the projects I am proudest of is the live dental clinic website for Madesenawadental. I am committed to delivering the best results with clean code and standout design.',
      ],
    },
    skillNotes: {
      'HTML & CSS':
        'Semantic markup, Fluid Grid & Flexbox architecture, WCAG AA accessibility, and smooth 60fps animations.',
      JavaScript:
        'Responsive DOM interactions, modular state management, form validation, and fast runtime performance.',
      'React.js':
        'Reusable component architecture, well-structured hooks, and modern web application interfaces.',
      'UI/UX Design':
        'Clear visual hierarchy, conversion-focused user flows, and consistent design systems.',
    },
    services: [
      {
        index: '01',
        title: 'Web Development',
        description:
          'Professional website development with modern technologies, clean code, and optimal performance.',
        specialty: 'HTML · CSS · JavaScript',
      },
      {
        index: '02',
        title: 'UI/UX Design',
        description:
          'Intuitive and engaging interfaces designed to turn visitors into loyal customers.',
        specialty: 'Figma · Design System',
      },
      {
        index: '03',
        title: 'Landing Page',
        description:
          'High-converting landing pages that load fast and stay responsive across every device.',
        specialty: 'Conversion Focused',
      },
      {
        index: '04',
        title: 'Business Website',
        description:
          'Comprehensive website solutions for your business — from company profiles to online stores.',
        specialty: 'Business · E-commerce',
      },
      {
        index: '05',
        title: 'Clinic & Medical Website',
        description:
          'Professional websites for clinics, doctors, and healthcare providers with booking flows and full profiles.',
        specialty: 'Medical · Healthcare',
      },
      {
        index: '06',
        title: 'Responsive Design',
        description:
          'Every website I build looks sharp and works seamlessly across desktop, tablet, and mobile.',
        specialty: 'Mobile First',
      },
    ],
    techStack: TECH_STACK,
    projects: [
      {
        id: 1,
        category: 'medical',
        categoryLabel: 'Medical',
        name: 'Madesenawadental Clinic',
        description:
          'Professional dental clinic website featuring dr. Made Senawa, services, gallery, and contact form with a clean responsive layout.',
        techs: ['HTML', 'CSS', 'JavaScript'],
        liveUrl: 'https://madesenawadental.netlify.app',
        domainHost: 'madesenawadental.netlify.app',
        desktopImage: '/projects/madesenawa-desktop.png',
        mobileImage: '/projects/madesenawa-mobile.png',
      },
      {
        id: 2,
        category: 'webapp',
        categoryLabel: 'Web App',
        name: 'UNG Find',
        description:
          'A no-login campus lost-and-found web application for Universitas Negeri Gorontalo featuring instant reporting, claim tracking, and owner chat.',
        techs: ['React', 'Vite', 'Supabase'],
        liveUrl: 'https://ungfind.netlify.app',
        domainHost: 'ungfind.netlify.app',
        desktopImage: '/projects/ungfind-desktop.png',
        mobileImage: '/projects/ungfind-mobile.png',
      },
    ],
    testimonials: [
      {
        initials: 'MS',
        name: 'dr. Made Senawa',
        role: 'Madesenawadental Clinic',
        quote:
          '"Firman was very professional and fast in building our clinic website. The result exceeded expectations — clean design and easy for our patients to use."',
      },
    ],
    serviceOptions: [
      { value: 'Web Development', label: 'Web Development' },
      { value: 'Landing Page', label: 'Landing Page' },
      { value: 'Website Bisnis', label: 'Business Website' },
      { value: 'Website Klinik/Medis', label: 'Clinic & Medical Website' },
      { value: 'UI/UX Design', label: 'UI/UX Design' },
      { value: 'Responsive Design', label: 'Responsive Design' },
      { value: 'Lainnya', label: 'Other' },
    ],
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      techStack: 'Tech Stack',
      portfolio: 'Portfolio',
      contact: 'Contact',
      hireMe: 'Hire Me',
      hireMeWhatsapp: 'Hire Me via WhatsApp',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLang: 'Switch language',
    },
    hero: {
      lightMode: 'Light',
      darkMode: 'Dark',
      activateLight: 'Switch to light mode',
      activateDark: 'Switch to dark mode',
      viewPortfolio: 'View Portfolio',
      hireMe: 'Hire Me',
      selectFeatured: 'Select featured project',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      viewCaseStudy: 'View Case Study',
      liveDemo: 'Live Demo',
      watchIntro: 'Watch Intro',
    },
    aboutSection: {
      eyebrow: '01. About Me',
      competencies: 'Core Competencies',
      competenciesHint: 'Select a skill to see implementation focus',
      videoTitle: 'Intro Showreel',
      videoSubtitle: 'Profile, services & live projects (00:31)',
    },
    servicesSection: {
      eyebrow: '02. Services',
      heading: 'What I Offer',
      subtitle: 'Complete services tailored for your digital business needs.',
      consultCta: 'Discuss',
    },
    techSection: {
      eyebrow: '03. Tech Stack',
      heading: 'Tools & Technologies',
      subtitle: 'Technologies I use to build high-quality digital products.',
    },
    portfolioSection: {
      eyebrow: '04. Portfolio',
      heading: 'Latest Projects',
      subtitle: 'A selection of projects I have successfully delivered.',
      filterLabel: 'Filter portfolio category',
      filters: {
        all: 'All',
        medical: 'Medical',
        webapp: 'Web App',
        business: 'Business',
        landing: 'Landing Page',
      },
      detail: 'Details',
      liveDemo: 'Live Demo',
      close: 'Close',
      closeModalAria: 'Close project details',
      viewDetailAria: (name: string) => `View details for ${name}`,
    },
    testimonialsSection: {
      eyebrow: '05. Testimonials',
      heading: 'Client Words',
      subtitle: 'Client trust is always my top priority.',
      ratingAria: '5 out of 5 rating',
      prevAria: 'Previous testimonial',
      nextAria: 'Next testimonial',
    },
    contactSection: {
      eyebrow: '06. Contact',
      heading: "Let's Collaborate!",
      subtitle: 'Have an exciting project? Reach out and let us bring your idea to life.',
      locationLabel: 'Location',
      locationValue: 'Indonesia',
      successTitle: 'Message sent successfully!',
      successSubtitle: 'I will get back to you shortly.',
      openWhatsapp: 'Open WhatsApp',
      sendAnother: 'Send Another Message',
      nameLabel: 'Full Name',
      namePlaceholder: 'John Doe',
      emailLabel: 'Email',
      emailPlaceholder: 'john@email.com',
      serviceLabel: 'Service Type',
      servicePlaceholder: 'Select a service...',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project or needs...',
      submitBtn: 'Send Message',
      directWhatsappNote: 'Connects directly to WhatsApp · 087811631739',
      errorRequired: 'Please enter your full name, email, and message first.',
      errorEmail: 'Please enter a valid email address.',
      waHeading: 'Message from Portfolio Website',
      waName: 'Name',
      waEmail: 'Email',
      waService: 'Service',
      waServiceNone: 'Not selected',
      waMessage: 'Message',
    },
    misc: {
      skipIntro: 'Skip Intro',
      backToTopAria: 'Back to top',
      backToTopTitle: 'Back to Top',
      socialSidebarAria: 'Social Media Sidebar',
      copyright: '© 2025 Firman Pratama. All rights reserved.',
      videoModalTitle: 'Introduction Video — Firman Pratama',
      downloadVideo: 'Download MP4',
      closeVideoAria: 'Close intro video',
    },
  },
};

export function getPortfolioContent(lang: 'id' | 'en'): LocalizedContent {
  return CONTENT_BY_LANG[lang];
}
