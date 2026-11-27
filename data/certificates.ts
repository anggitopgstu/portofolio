export interface CertificateItem {
  id: string;
  credentialId: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
}

export const certificates: CertificateItem[] = [
  {
    id: "cert-1",
    credentialId: "2026/249/77820",
    title: "Dasar - Dasar Python",
    issuer: "LKP BISA AI Academy (PT. Bisa Artifisial Indonesia)",
    date: "22 November 2026",
    description:
      "Sertifikat penyelesaian pelatihan asinkronus mengenai fundamental pemrograman Python, struktur data dasar, dan logika komputasi.",
    image: "/images/certificates/certificate-1.jpg", // Sesuai sertif1.jpg
  },
  {
    id: "cert-2",
    credentialId: "2026/506/77820",
    title: "Artificial Intelligence",
    issuer: "LKP BISA AI Academy (PT. Bisa Artifisial Indonesia)",
    date: "22 November 2026",
    description:
      "Sertifikat penyelesaian pelatihan asinkronus yang mencakup konsep inti kecerdasan buatan, pemodelan AI, dan penerapannya di era digital.",
    image: "/images/certificates/certificate-2.jpg", // Sesuai sertif2.jpg
  },
  {
    id: "cert-3",
    credentialId: "2026/531/77820",
    title: "Cyber Security",
    issuer: "LKP BISA AI Academy (PT. Bisa Artifisial Indonesia)",
    date: "23 November 2026",
    description:
      "Sertifikat penyelesaian pelatihan asinkronus mengenai prinsip dasar keamanan siber, proteksi sistem, dan mitigasi risiko digital.",
    image: "/images/certificates/certificate-3.jpg", // Sesuai sertif3.jpg
  },
  {
    id: "cert-4",
    credentialId: "2026/598/77820",
    title: "Basic Tools Online Graphic Design Canva",
    issuer: "LKP BISA AI Academy (PT. Bisa Artifisial Indonesia)",
    date: "23 November 2026",
    description:
      "Sertifikat penyelesaian pelatihan asinkronus dalam perancangan aset grafis visual digital menggunakan perangkat desain Canva.",
    image: "/images/certificates/certificate-4.jpg", // Sesuai sertif4.jpg
  },
];