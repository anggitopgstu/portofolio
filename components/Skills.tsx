"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code, Wrench, Sparkles, CheckSquare } from "lucide-react";
import { skillCategories } from "@/data/skills";

gsap.registerPlugin(ScrollTrigger);

const categoryIcons = [Code, Wrench, Sparkles];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>(".skill-inventory-card");

      gsap.from(cards, {
        y: 40,
        opacity: 0,
        stagger: 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=110%",
          pin: true,
          scrub: 0.8,
        },
      });
    });

    mm.add("(max-width: 1023px)", () => {
      gsap.from(".skill-inventory-card", {
        y: 25,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center py-20 bg-navy-950 bg-pixel-grid overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-pixel text-xs text-neon-cyan block mb-2">
              // LEVEL 02 — RPG INVENTORY &amp; SKILL TREE
            </span>
            <h2 className="font-pixel text-xl sm:text-3xl text-white">
              SKILLS &amp; TECHNOLOGIES
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-slate-400 max-w-md">
            Daftar teknologi, perangkat pengembangan, dan kapabilitas produksi konten kreatif AI.
          </p>
        </div>

        {/* 3 RPG Inventory Boxes */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {skillCategories.map((group, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];
            return (
              <div
                key={group.id}
                className="skill-inventory-card pixel-card bg-navy-900 p-6 flex flex-col justify-between"
              >
                <div>
                  {/* Header Slot */}
                  <div className="flex items-center justify-between border-b-2 border-navy-700 pb-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-navy-950 border-2 border-neon-purple text-neon-purple">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-pixel text-[9px] text-neon-yellow block mb-1">
                          {group.badge}
                        </span>
                        <h3 className="font-pixel text-xs sm:text-sm text-white leading-snug">
                          {group.category}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Skill Items Grid */}
                  <ul className="space-y-2.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="group flex items-center justify-between bg-navy-950/90 hover:bg-navy-800 border border-navy-700 hover:border-neon-cyan px-3.5 py-2.5 transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckSquare className="w-4 h-4 text-neon-cyan shrink-0 group-hover:scale-110 transition-transform" />
                          <span className="font-mono text-xs sm:text-sm text-slate-200 group-hover:text-white">
                            {skill}
                          </span>
                        </div>
                        <span className="font-pixel text-[8px] text-neon-purple opacity-70 group-hover:opacity-100">
                          EQUIPPED
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Bar */}
                <div className="mt-6 pt-3 border-t border-navy-700 flex items-center justify-between font-mono text-xs text-slate-400">
                  <span>SLOTS ACTIVE</span>
                  <span className="text-neon-cyan font-bold">
                    {group.items.length} ITEMS
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}