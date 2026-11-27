export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  techStack: string[];
  image: string;
  liveUrl: string;
  repoOrDetailUrl: string;
  isAiVideo?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: "project-1",
    code: "STAGE 01",
    title: "NABUNGIN",
    subtitle: "Personal & Group Savings Web Application",
    description:
      "Aplikasi web pengelolaan keuangan dan tabungan digital yang dirancang untuk memudahkan pencatatan tabungan pribadi, tabungan kelompok, serta laporan keuangan secara terstruktur dan ramah pengguna.",
    features: [
      "Dashboard Tabungan Pribadi & Kelompok",
      "Laporan Keuangan Terintegrasi",
      "Antarmuka Interaktif & Responsif",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Web Storage / Local Server"],
    image: "/images/projects/nabungin.jpeg",
    liveUrl: "https://example.com",
    repoOrDetailUrl: "https://github.com",
  },
  {
    id: "project-2",
    code: "STAGE 02",
    title: "PERSONAL WEB PORTFOLIO 01",
    subtitle: "Interactive Personal Profile & Showcase Website",
    description:
      "Website portofolio pribadi versi pertama dengan desain bersih dan elegan, dilengkapi navigasi multi-seksi untuk menampilkan profil akademik, pengalaman, keahlian, serta fitur interaktif suara.",
    features: [
      "Tata Letak Responsif Multi-Seksi",
      "Galeri Profil & Pencapaian",
      "Deploy Cepat via Netlify",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    image: "/images/projects/portfolio-1.jpeg",
    liveUrl: "https://netlify.app",
    repoOrDetailUrl: "https://netlify.app",
  },
  {
    id: "project-3",
    code: "STAGE 03",
    title: "PERSONAL WEB PORTFOLIO 02",
    subtitle: "Minimalist Editorial Portfolio Website",
    description:
      "Website portofolio pribadi versi kedua yang mengusung pendekatan tipografi editorial klasik dan struktur informasi ringkas untuk mempresentasikan pengalaman profesional dan sertifikasi.",
    features: [
      "Desain Tipografi Editorial Modern",
      "Preview Foto Interaktif",
      "Struktur Navigasi Cepat & Ringan",
    ],
    techStack: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    image: "/images/projects/portfolio-2.jpeg",
    liveUrl: "https://netlify.app",
    repoOrDetailUrl: "https://netlify.app",
  },
  {
    id: "project-4",
    code: "STAGE 04 • BONUS",
    title: "AI VIDEO CREATION",
    subtitle: "Generative AI Visual & Creative Video Production",
    description:
      "Eksplorasi pembuatan konten video kreatif berbasis Artificial Intelligence, menggabungkan penyusunan prompt terstruktur, generasi visual AI, dan penyuntingan ritme sinematik.",
    features: [
      "Prompt Engineering & Scene Generation",
      "AI Visual Synthesis dengan Google Flow & ChatGPT",
      "Color Grading & Audio Sync di CapCut",
    ],
    techStack: ["ChatGPT", "Google Flow", "AI Video Generation", "CapCut", "Canva"],
    image: "/images/projects/qr-code.png",
    liveUrl: "https://google.com",
    repoOrDetailUrl: "https://drive.google.com/file/d/1IC_QIxLvWbBDQ_4DEDpcs_-yhbA_Od5H/view?usp=sharing",
    isAiVideo: true,
  },
];
