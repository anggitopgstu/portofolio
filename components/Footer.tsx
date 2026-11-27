"use client";

import React from "react";
import { ArrowUp, Mail, Linkedin, Instagram, MessageCircle } from "lucide-react";
import { profileData } from "@/data/profile";
import { contactConfig } from "@/data/social-links";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy-950 border-t-2 border-navy-700 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Identity & Copyright */}
        <div className="text-center sm:text-left space-y-1.5">
          <p className="font-pixel text-xs sm:text-sm text-white">
            {profileData.name}
          </p>
          <p className="font-mono text-xs text-neon-cyan">
            Designed &amp; Developed with Passion.
          </p>
          <p className="font-mono text-xs text-slate-400">
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
        </div>

        {/* Social Icons & Back to Top */}
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${contactConfig.email}`}
            aria-label="Email"
            className="pixel-btn p-2.5 bg-navy-900 text-slate-300 hover:text-neon-cyan"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={`https://wa.me/${contactConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="pixel-btn p-2.5 bg-navy-900 text-slate-300 hover:text-green-400"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href={contactConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="pixel-btn p-2.5 bg-navy-900 text-slate-300 hover:text-neon-blue"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={contactConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="pixel-btn p-2.5 bg-navy-900 text-slate-300 hover:text-neon-pink"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="pixel-btn ml-2 px-3.5 py-2.5 bg-neon-purple text-white hover:bg-neon-cyan hover:text-navy-950 font-pixel text-[10px] inline-flex items-center gap-1.5 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>TOP</span>
          </button>
        </div>
      </div>
    </footer>
  );
}