export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
  skills: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "PT ASTRA INTERNATIONAL TBK",
    position: "MEKANIK BENGKEL (MAGANG)",
    period: "[JANUARI 2017 – FEBRUARI 2017]",
    description:
      "Melaksanakan praktik kerja lapangan sebagai teknisi pemeliharaan dan perbaikan kendaraan sesuai standar operasional perusahaan (SOP), dengan fokus pada ketelitian analisis kerusakan dan efisiensi kerja tim.",
    responsibilities: [
      "Melakukan inspeksi, diagnosa (troubleshooting), dan perawatan berkala pada komponen mekanikal kendaraan.",
      "Bekerja sama dengan tim mekanik senior dalam menangani perbaikan unit secara tepat waktu dan sesuai standar keselamatan kerja (K3).",
      "Mendokumentasikan laporan pemeriksaan teknis dan memastikan kualitas kendaraan sebelum diserahkan kembali kepada pelanggan.",
    ],
    skills: ["Troubleshooting", "Teamwork", "Problem Solving", "SOP & Safety"],
  },
  {
    id: "exp-2",
    company: "BENGKEL DUNIA SEPEDA MOTOR DEPOK",
    position: "SALES EXECUTIVE",
    period: "[APRIL 2018 – NOVEMBER 2018]",
    description:
      "Bertanggung jawab dalam konsultasi kebutuhan pelanggan, penawaran produk serta layanan bengkel, dan membangun hubungan jangka panjang untuk mencapai target penjualan perusahaan.",
    responsibilities: [
      "Menganalisis kebutuhan dan memberikan rekomendasi solusi produk atau servis yang paling tepat bagi setiap pelanggan.",
      "Membangun komunikasi yang efektif dan persuasif untuk meningkatkan kepuasan serta loyalitas pelanggan.",
      "Menyusun laporan pencapaian penjualan secara berkala dan berkoordinasi dengan tim teknis guna memastikan kelancaran layanan.",
    ],
    skills: ["Communication", "Negotiation", "Customer Service", "Target Oriented"],
  },
];
