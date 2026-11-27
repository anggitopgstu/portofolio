"use client";

import React, { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXP", href: "#experience" },
  { label: "PROJECTS", href: "#projects" },
  { label: "CERTS", href: "#certificates" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-navy-950/90 backdrop-blur-md border-b-2 border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 bg-neon-purple/20 border-2 border-neon-cyan flex items-center justify-center shadow-[2px_2px_0px_#00f5d4] group-hover:bg-neon-cyan group-hover:text-navy-950 transition-colors">
              <Terminal className="w-5 h-5 text-neon-cyan group-hover:text-navy-950" />
            </div>
            <span className="font-pixel text-xs sm:text-sm text-white tracking-wider">
              ANGGITO<span className="text-neon-cyan">.DEV</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 font-pixel text-[10px] text-slate-300 hover:text-neon-cyan hover:bg-navy-800/80 border border-transparent hover:border-neon-cyan/50 transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden pixel-btn bg-navy-800 text-neon-cyan p-2"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-navy-900 border-b-2 border-neon-cyan px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 font-pixel text-xs text-slate-200 hover:text-neon-cyan hover:bg-navy-800 border-l-2 border-transparent hover:border-neon-cyan"
            >
              &gt; {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}