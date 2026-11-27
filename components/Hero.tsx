"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  Download,
  FolderGit2,
  Mail,
  Linkedin,
  Instagram,
  Sparkles,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { contactConfig } from "@/data/social-links";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const photoParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger entrance text
      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
      });

      // Floating pixel particles
      gsap.to(".pixel-float", {
        y: -14,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.4,
      });

      // ScrollTrigger Parallax for background & cover photo
      gsap.to(bgParallaxRef.current, {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(photoParallaxRef.current, {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-navy-950 bg-pixel-grid"
    >
      {/* Parallax Decorative Pixel Layer */}
      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="pixel-float absolute top-28 left-[8%] w-4 h-4 bg-neon-cyan/40 shadow-[0_0_12px_#00f5d4]" />
        <div className="pixel-float absolute top-44 right-[12%] w-6 h-6 border-2 border-neon-purple/60" />
        <div className="pixel-float absolute bottom-32 left-[18%] w-3 h-3 bg-neon-pink/50" />
        <div className="pixel-float absolute top-1/2 right-[28%] w-3 h-3 bg-neon-yellow/50" />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-neon-purple/15 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] bg-neon-blue/15 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Badge */}
            <div className="hero-reveal inline-flex items-center gap-2.5 px-3.5 py-2 bg-navy-900 border-2 border-neon-cyan/70 shadow-[3px_3px_0px_#00f5d4]">
              <span className="w-2.5 h-2.5 bg-neon-cyan animate-ping" />
              <span className="font-pixel text-[10px] sm:text-xs text-neon-cyan">
                {profileData.status}
              </span>
            </div>

            {/* Name & Profession */}
            <div className="space-y-3">
              <p className="hero-reveal font-mono text-sm sm:text-base text-neon-purple font-bold tracking-widest uppercase">
                &gt; PLAYER 01 READY // WELCOME TO MY PORTOFOLIO
              </p>
              <h1 className="hero-reveal font-pixel text-2xl sm:text-4xl lg:text-[40px] leading-snug text-white">
                {profileData.name}
              </h1>
              <div className="hero-reveal overflow-hidden whitespace-nowrap border-y border-neon-cyan/30 py-2 my-3 max-w-xl">
              <div className="animate-marquee font-mono text-base sm:text-xl font-bold text-neon-cyan">
                <span className="mx-6">{profileData.role}</span>
                <span className="mx-6 text-neon-purple">✦</span>
                <span className="mx-6">{profileData.role}</span>
                <span className="mx-6 text-neon-purple">✦</span>
              </div>
            </div>
            </div>

            {/* Tagline */}
            <div className="hero-reveal bg-navy-900/90 border-l-4 border-neon-purple px-4 py-3">
              <p className="font-mono text-sm sm:text-base text-neon-yellow flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>&ldquo;{profileData.tagline}&rdquo;</span>
              </p>
            </div>

            {/* Short Description */}
            <p className="hero-reveal text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              {profileData.shortDescription}
            </p>

            {/* CTA Buttons */}
            <div className="hero-reveal flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="pixel-btn inline-flex items-center gap-2.5 px-5 py-3.5 bg-neon-cyan text-navy-950 font-pixel text-xs hover:bg-white transition-colors"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Explore My Work</span>
              </a>

              <a
                href={profileData.cvUrl}
                download
                className="pixel-btn inline-flex items-center gap-2.5 px-5 py-3.5 bg-navy-900 text-white border-neon-purple hover:bg-neon-purple hover:text-white font-pixel text-xs transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Media Icons */}
            <div className="hero-reveal flex items-center gap-3 pt-2">
              <span className="font-pixel text-[10px] text-slate-400 mr-1">
                CONNECT:
              </span>
              <a
                href={`mailto:${contactConfig.email}`}
                aria-label="Email"
                className="pixel-btn p-2.5 bg-navy-900 text-slate-200 hover:text-neon-cyan"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={contactConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="pixel-btn p-2.5 bg-navy-900 text-slate-200 hover:text-neon-blue"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={contactConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="pixel-btn p-2.5 bg-navy-900 text-slate-200 hover:text-neon-pink"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Cover Photo with Pixel Art Frame */}
          <div
            ref={photoParallaxRef}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="hero-reveal relative w-full max-w-[340px] sm:max-w-[380px]">
              {/* Pixel Corner Accents */}
              <div className="absolute -top-3 -left-3 w-6 h-6 bg-neon-cyan z-20" />
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-neon-purple z-20" />
              <div className="absolute -bottom-3 -left-3 w-6 h-6 bg-neon-pink z-20" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 bg-neon-yellow z-20" />

              <div className="relative bg-navy-900 border-4 border-white p-3 shadow-[10px_10px_0px_#9b5de5]">
                {/* Retro Window Header */}
                <div className="flex items-center justify-between bg-navy-950 px-3 py-2 mb-3 border-b-2 border-navy-700">
                  <span className="font-pixel text-[9px] text-neon-cyan">
                    ANGGITO.IMG
                  </span>
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 bg-neon-pink inline-block" />
                    <span className="w-2.5 h-2.5 bg-neon-yellow inline-block" />
                    <span className="w-2.5 h-2.5 bg-neon-cyan inline-block" />
                  </div>
                </div>

                {/* Single Cover Photo */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-white border-2 border-navy-700">
                  <Image
                    src={profileData.coverImage}
                    alt={profileData.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 380px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Bottom Status Bar */}
                <div className="mt-3 flex items-center justify-between font-mono text-xs text-slate-300 bg-navy-950 px-3 py-2 border border-navy-700">
                  <span>Front-end developer + AI Creator</span>
                  <span className="text-neon-cyan font-bold">HP 100/100</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 flex flex-col items-center justify-center gap-2 text-slate-400">
          <span className="font-pixel text-[9px] tracking-widest uppercase">
            SCROLL TO START
          </span>
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="p-2 border border-neon-cyan/50 text-neon-cyan animate-bounce"
          >
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}