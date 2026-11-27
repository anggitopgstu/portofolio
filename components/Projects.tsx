"use client";

import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  QrCode,
  X,
  ZoomIn,
} from "lucide-react";
import { projects, ProjectItem } from "@/data/projects";

export default function Projects() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const handleSlide = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const scrollAmount = 520;
    sliderRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <p className="font-mono text-xs text-neon-cyan tracking-widest mb-3">
            // LEVEL 04 - STAGE SELECT (USE ARROWS TO SLIDE)
          </p>
          <h2 className="font-pixel text-2xl md:text-3xl text-white leading-relaxed">
            SELECTED PROJECTS — BUILT WITH PASSION
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start md:self-end">
          <button
            onClick={() => handleSlide("left")}
            aria-label="Geser ke kiri"
            className="p-3 bg-navy-800 border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-navy-950 transition-colors shadow-[4px_4px_0px_#00f5d4] active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleSlide("right")}
            aria-label="Geser ke kanan"
            className="p-3 bg-navy-800 border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-navy-950 transition-colors shadow-[4px_4px_0px_#00f5d4] active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-8 overflow-x-auto scroll-smooth pb-6 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className={`min-w-[330px] md:min-w-[500px] max-w-[500px] snap-start bg-navy-900 border-2 ${
              project.isAiVideo
                ? "border-neon-purple/70 hover:border-neon-purple"
                : "border-navy-700 hover:border-neon-cyan"
            } transition-colors p-6 flex flex-col justify-between`}
          >
            <div>
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-navy-700">
                <span
                  className={`px-3 py-1 font-pixel text-[10px] border ${
                    project.isAiVideo
                      ? "bg-neon-purple/20 border-neon-purple text-neon-purple"
                      : "bg-neon-blue/20 border-neon-blue text-neon-cyan"
                  }`}
                >
                  {project.code}
                </span>
                <span className="font-mono text-xs text-gray-400 uppercase">
                  {project.isAiVideo ? "QR / VIDEO" : "WEB APP"}
                </span>
              </div>

              {project.isAiVideo ? (
                <div className="flex flex-col sm:flex-row items-center gap-5 mb-5 p-4 bg-navy-950 border-2 border-navy-700">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="w-36 h-36 shrink-0 bg-white p-2 border-2 border-neon-cyan hover:scale-105 transition-transform cursor-pointer"
                    title="Klik untuk memperbesar QR Code"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain"
                    />
                  </button>
                  <div className="space-y-2 text-left">
                    <p className="font-pixel text-[11px] text-neon-yellow flex items-center gap-1.5">
                      <QrCode className="w-4 h-4 shrink-0" /> SCAN OR CLICK QR
                    </p>
                    <p className="font-sans text-xs text-gray-300 leading-relaxed">
                      Klik gambar QR Code di samping atau tombol{" "}
                      <span className="text-white font-semibold">
                        Watch AI Video
                      </span>{" "}
                      untuk menonton hasil karya video AI secara langsung.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="font-mono text-xs text-neon-purple underline hover:text-neon-cyan"
                    >
                      Perbesar QR Code
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="group relative w-full h-56 mb-5 overflow-hidden border-2 border-navy-700 hover:border-neon-cyan bg-navy-950 block cursor-pointer"
                  title="Klik untuk memperbesar gambar"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-navy-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="flex items-center gap-2 px-3 py-1.5 bg-navy-900 border border-neon-cyan font-mono text-xs text-neon-cyan">
                      <ZoomIn className="w-4 h-4" /> Perbesar Gambar
                    </span>
                  </div>
                </button>
              )}

              <h3 className="font-pixel text-base md:text-lg text-white mb-1.5 leading-snug">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-neon-cyan mb-3">
                {project.subtitle}
              </p>
              <p className="font-sans text-sm text-gray-300 leading-relaxed mb-4">
                {project.description}
              </p>

              <ul className="space-y-1.5 mb-5">
                {project.features.map((feat, idx) => (
                  <li
                    key={idx}
                    className="font-mono text-xs text-gray-300 flex items-start gap-2"
                  >
                    <span className="text-neon-cyan">▸</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 bg-navy-800 border border-navy-700 font-mono text-xs text-neon-cyan"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.isAiVideo && (
                <div className="pt-4 mt-5 border-t border-navy-700 font-mono text-xs">
                  <a
                    href="https://drive.google.com/file/d/1IC_QIxLvWbBDQ_4DEDpcs_-yhbA_Od5H/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 border bg-neon-purple/20 border-neon-purple text-neon-purple hover:bg-neon-purple hover:text-navy-950 transition-colors"
                  >
                    <Play className="w-3.5 h-3.5" /> Watch AI Video
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`bg-navy-900 border-2 border-neon-cyan p-6 w-full relative text-center ${
              selectedProject.isAiVideo ? "max-w-sm" : "max-w-3xl"
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              aria-label="Tutup modal"
            >
              <X className="w-6 h-6" />
            </button>

            <p className="font-pixel text-xs text-neon-cyan mb-4">
              {selectedProject.isAiVideo ? "SCAN QR CODE" : selectedProject.title}
            </p>

            {selectedProject.isAiVideo ? (
              <>
                <div className="bg-white p-4 inline-block border-2 border-navy-700 mb-4">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-56 h-56 object-contain"
                  />
                </div>
                <p className="font-sans text-xs text-gray-300">
                  Arahkan kamera ponsel ke QR Code untuk memutar video AI.
                </p>
              </>
            ) : (
              <div className="border-2 border-navy-700 bg-navy-950 overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-[75vh] object-contain mx-auto"
                />
              </div>
            )}
          </div>
          </div>
      )}
    </section>
  );
}
