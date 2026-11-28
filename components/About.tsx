"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Cpu, Film, Lightbulb, Monitor } from "lucide-react";
import { profileData } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

const pillarIcons = [Code2, Cpu, Film, Lightbulb];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-card", {
        y: 35,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 bg-navy-900 border-t-2 border-b-2 border-navy-700"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <span className="font-pixel text-xs text-neon-purple block mb-2">
            // LEVEL 01 — CHARACTER LORE
          </span>
          <h2 className="font-pixel text-xl sm:text-3xl text-white leading-snug">
            {profileData.aboutTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Developer Workstation Pixel Illustration Card */}
          <div className="about-card lg:col-span-5 bg-navy-950 border-2 border-neon-cyan shadow-pixel p-5">
            <div className="flex items-center justify-between border-b-2 border-navy-700 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-neon-cyan" />
                <span className="font-pixel text-[10px] text-neon-cyan">
                  DEV_WORKSTATION.EXE
                </span>
              </div>
              <span className="font-mono text-xs text-neon-yellow">ONLINE</span>
            </div>

            {/* Custom SVG Pixel Art Developer Workstation */}
            <div className="bg-navy-900 border-2 border-navy-700 p-4 flex flex-col items-center">
              <svg
                viewBox="0 0 320 200"
                className="w-full h-auto max-w-[340px]"
                role="img"
                aria-label="Pixel Art Developer Workstation Illustration"
              >
                {/* Wall & Window */}
                <rect width="320" height="200" fill="#0a0f24" />
                <rect x="20" y="20" width="70" height="55" fill="#111936" stroke="#3b82f6" strokeWidth="3" />
                <rect x="30" y="30" width="6" height="6" fill="#fee440" />
                <rect x="65" y="42" width="4" height="4" fill="#00f5d4" />
                <rect x="48" y="55" width="4" height="4" fill="#ffffff" />

                {/* Floating Code Window */}
                <rect x="205" y="18" width="95" height="58" fill="#050814" stroke="#9b5de5" strokeWidth="2" />
                <rect x="213" y="28" width="45" height="4" fill="#00f5d4" />
                <rect x="213" y="38" width="70" height="4" fill="#f15bb5" />
                <rect x="221" y="48" width="55" height="4" fill="#3b82f6" />
                <rect x="213" y="58" width="35" height="4" fill="#fee440" />

                {/* Monitor Stand & Screen */}
                <rect x="115" y="52" width="90" height="64" fill="#1e293b" stroke="#00f5d4" strokeWidth="3" />
                <rect x="122" y="59" width="76" height="50" fill="#050814" />
                {/* Code lines inside monitor */}
                <rect x="128" y="66" width="32" height="4" fill="#00f5d4" />
                <rect x="128" y="75" width="56" height="4" fill="#9b5de5" />
                <rect x="134" y="84" width="44" height="4" fill="#3b82f6" />
                <rect x="128" y="93" width="28" height="4" fill="#fee440" />
                {/* Monitor Neck */}
                <rect x="152" y="116" width="16" height="16" fill="#475569" />
                <rect x="140" y="130" width="40" height="6" fill="#64748b" />

                {/* Laptop on Left */}
                <polygon points="48,108 92,108 98,134 42,134" fill="#334155" stroke="#9b5de5" strokeWidth="2" />
                <rect x="52" y="112" width="36" height="18" fill="#0f172a" />
                <rect x="56" y="116" width="20" height="3" fill="#00f5d4" />
                <rect x="56" y="122" width="26" height="3" fill="#f15bb5" />

                {/* Coffee Mug & Gamepad */}
                <rect x="232" y="118" width="16" height="18" fill="#f15bb5" />
                <rect x="248" y="122" width="5" height="10" fill="none" stroke="#f15bb5" strokeWidth="2" />
                <rect x="262" y="124" width="28" height="12" rx="2" fill="#3b82f6" />
                <rect x="266" y="128" width="6" height="2" fill="#fee440" />
                <rect x="280" y="127" width="3" height="3" fill="#00f5d4" />

                {/* Desk Surface */}
                <rect x="12" y="136" width="296" height="12" fill="#1b264f" stroke="#00f5d4" strokeWidth="2" />
                <rect x="24" y="148" width="14" height="52" fill="#111936" />
                <rect x="282" y="148" width="14" height="52" fill="#111936" />
              </svg>

              {/* Terminal Snippet */}
              <div className="w-full mt-4 bg-navy-950 p-3 border border-navy-700 font-mono text-xs text-slate-300 space-y-1">
                <p className="text-neon-cyan">$ whoami</p>
                <p>&gt; Anggito Pangestu</p>
                <p className="text-neon-purple">role --list</p>
                <p>&gt; Front-End Dev</p>
                <p>&gt; AI Creator</p>
                <p>&gt; Video Editor</p>
                <p className="text-neon-purple">$ status --mission</p>
                <p>&gt; Turning ideas into interactive digital reality.</p>
              </div>
            </div>
          </div>

          {/* Right Bio & Core Competencies */}
          <div className="lg:col-span-7 space-y-6">
            <div className="about-card bg-navy-950 border-2 border-navy-700 p-6 space-y-4">
              {profileData.aboutParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
                className="text-slate-300 text-sm sm:text-base leading-relaxed text-left sm:text-justify"
              >
                {paragraph}
              </p>
            ))}
          </div>

            {/* 4 Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {profileData.corePillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <div
                    key={pillar.title}
                    className="about-card pixel-card bg-navy-950 p-4 flex items-start gap-3.5"
                  >
                    <div className="p-2.5 bg-navy-800 border border-neon-cyan text-neon-cyan shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-mono font-bold text-sm text-white mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
