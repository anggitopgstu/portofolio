"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Award, Calendar, Building2, ZoomIn } from "lucide-react";
import { certificates, CertificateItem } from "@/data/certificates";
import ImageModal from "./ImageModal";

export default function Certificates() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      className="py-24 bg-navy-900 border-t-2 border-b-2 border-navy-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12">
          <span className="font-pixel text-xs text-neon-yellow block mb-2">
            // LEVEL 05 — UNLOCKED TROPHIES
          </span>
          <h2 className="font-pixel text-xl sm:text-3xl text-white leading-snug">
            ACHIEVEMENTS &amp; CERTIFICATIONS
          </h2>
        </div>

        {/* 2x2 Desktop Grid, Responsive Single Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="pixel-card bg-navy-950 p-5 flex flex-col justify-between"
            >
              <div>
                {/* Clickable Certificate Screenshot */}
                <div
                  onClick={() => setActiveCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setActiveCert(cert);
                  }}
                  className="group relative aspect-[4/3] w-full mb-5 bg-white border-2 border-navy-700 overflow-hidden cursor-zoom-in"
                >
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-1 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-navy-950/65 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                    <ZoomIn className="w-7 h-7 text-neon-cyan" />
                    <span className="font-pixel text-[10px] text-white">
                      KLIK UNTUK MEMPERBESAR SERTIFIKAT
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neon-cyan">
                    <Award className="w-4 h-4" />
                    <span>ID: {cert.credentialId}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neon-yellow">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{cert.date}</span>
                  </span>
                </div>

                <h3 className="font-mono text-lg font-bold text-white mb-1">
                  {cert.title}
                </h3>

                <p className="font-mono text-xs text-neon-purple flex items-center gap-1.5 mb-3">
                  <Building2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{cert.issuer}</span>
                </p>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <ImageModal
        isOpen={Boolean(activeCert)}
        imageUrl={activeCert?.image || ""}
        title={activeCert?.title || ""}
        subtitle={
          activeCert
            ? `${activeCert.issuer} • Diterbitkan: ${activeCert.date}`
            : undefined
        }
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
}