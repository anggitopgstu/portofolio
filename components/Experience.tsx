"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { experiences } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-timeline-card", {
        x: -30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.25,
        ease: "power3.out",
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
      id="experience"
      ref={sectionRef}
      className="py-24 bg-navy-900 border-t-2 border-b-2 border-navy-700"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-14">
          <span className="font-pixel text-xs text-neon-pink block mb-2">
            // LEVEL 03 — QUEST LOG
          </span>
          <h2 className="font-pixel text-xl sm:text-3xl text-white">
            WORK EXPERIENCE
          </h2>
        </div>

        {/* Pixel Art Vertical Timeline (Tepat 2 Kartu Pengalaman) */}
        <div className="relative border-l-4 border-neon-purple ml-3 sm:ml-6 space-y-10">
          {experiences.map((exp, idx) => (
            <div
              key={exp.id}
              className="exp-timeline-card relative pl-7 sm:pl-10"
            >
              {/* Pixel Timeline Node */}
              <div className="absolute -left-[14px] top-1 w-6 h-6 bg-navy-950 border-4 border-neon-cyan shadow-[0_0_10px_#00f5d4]" />

              <div className="pixel-card bg-navy-950 p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-navy-700 pb-4 mb-5">
                  <div>
                    <span className="font-pixel text-[10px] text-neon-cyan block mb-1.5">
                      QUEST 0{idx + 1}
                    </span>
                    <h3 className="font-mono text-lg sm:text-xl font-bold text-white">
                      {exp.position}
                    </h3>
                    <p className="font-mono text-sm text-neon-purple font-semibold flex items-center gap-2 mt-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{exp.company}</span>
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-navy-900 border border-neon-yellow/60 font-mono text-xs text-neon-yellow">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                <div className="mb-6">
                  <h4 className="font-pixel text-[10px] text-slate-400 mb-3">
                    KEY RESPONSIBILITIES:
                  </h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-neon-cyan shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Used */}
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-navy-900 border border-neon-blue/60 font-mono text-xs text-neon-cyan"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}