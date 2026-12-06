export type ProjectCategory = 'medical' | 'business' | 'landing';

export interface ProjectItem {
  id: number;
  category: ProjectCategory;
  categoryLabel: string;
  name: string;
  description: string;
  techs: string[];
  liveUrl: string;
  domainHost: string;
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
  whatsappNumber: '6287811631739',
  email: 'firmanpratama144p@gmail.com',
  instagramHandle: '@firmanpratama____',
  instagramUrl: 'https://instagram.com/firmanpratama____',
  githubUrl: 'https://github.com/Firman144p',
  linkedinUrl: 'https://www.linkedin.com/in/firman-pratama-b5b6843a5/',
  twitterUrl: 'https://x.com/intent/tweet?text=Firman%20Pratama%20%E2%80%94%20Web%20Developer',
  location: 'Indonesia',
  copyright: '© 2025 Firman Pratama. All rights reserved.',
};

export const HERO_STATS: StatItem[] = [
  { value: '5+', label: 'Projects Completed' },
  { value: '4+', label: 'Happy Clients' },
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
  },
  {
    id: 2,
    category: 'business',
    categoryLabel: 'Business',
    name: 'Toko Online Berkah',
    description:
      'Website toko online dengan katalog produk, keranjang belanja, dan halaman checkout yang mudah digunakan.',
    techs: ['React', 'Tailwind CSS', 'JavaScript'],
    liveUrl: 'https://tokoberkahh.netlify.app/',
    domainHost: 'tokoberkahh.netlify.app',
  },
  {
    id: 3,
    category: 'landing',
    categoryLabel: 'Landing Page',
    name: 'Landing Page Startup',
    description:
      'Landing page modern untuk startup teknologi dengan animasi interaktif dan call-to-action yang efektif.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://vertexaweb.netlify.app/',
    domainHost: 'vertexaweb.netlify.app',
  },
  {
    id: 4,
    category: 'business',
    categoryLabel: 'Business',
    name: 'Company Profile',
    description:
      'Website company profile elegan untuk perusahaan kontraktor dengan portofolio proyek dan profil tim.',
    techs: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://kirimkilatdemo.netlify.app/',
    domainHost: 'kirimkilatdemo.netlify.app',
  },
  {
    id: 5,
    category: 'landing',
    categoryLabel: 'Landing Page',
    name: 'Product Launch Page',
    description:
      'Landing page peluncuran produk dengan countdown timer, fitur unggulan, dan integrasi waitlist.',
    techs: ['React', 'Tailwind CSS'],
    liveUrl: 'https://aurummmm.netlify.app/',
    domainHost: 'aurummmm.netlify.app',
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
  {
    initials: 'AR',
    name: 'Andi Rahman',
    role: 'Pemilik Toko Online',
    quote:
      '"Landing page yang dibuat Firman benar-benar meningkatkan penjualan kami. Responsif, cepat, dan konversinya bagus. Sangat recommend!"',
  },
  {
    initials: 'SR',
    name: 'Siti Rahma',
    role: 'Owner CV Berkah Jaya',
    quote:
      '"Komunikasinya lancar, revisi responsif, dan hasil akhirnya sangat memuaskan. Website bisnis kami sekarang terlihat jauh lebih profesional."',
  },
  {
    initials: 'BK',
    name: 'Budi Kusuma',
    role: 'Founder StartupKu',
    quote:
      '"Firman sangat memahami kebutuhan klien. Website yang dibuatnya tidak hanya cantik tapi juga cepat dan mudah di-maintain. Worth every penny!"',
  },
];

export const SERVICE_OPTIONS: string[] = [
  'Web Development',
  'Landing Page',
  'Website Bisnis',
  'Website Klinik/Medis',
  'UI/UX Design',
  'Lainnya',
];
