"use client";

import React, { useState, useEffect } from "react";
import {
  Mail,
  MessageCircle,
  Linkedin,
  Instagram,
  Gamepad2,
  Bug,
  RotateCcw,
  Trophy,
  Play,
} from "lucide-react";
import { contactConfig } from "@/data/social-links";

const contactCards = [
  {
    id: "email",
    label: "Email",
    value: contactConfig.email,
    href: `mailto:${contactConfig.email}`,
    icon: Mail,
    accent: "text-neon-cyan",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: contactConfig.whatsappDisplay,
    href: `https://wa.me/${contactConfig.whatsappNumber}`,
    icon: MessageCircle,
    accent: "text-green-400",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: contactConfig.linkedinDisplay,
    href: contactConfig.linkedinUrl,
    icon: Linkedin,
    accent: "text-neon-blue",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: contactConfig.instagramDisplay,
    href: contactConfig.instagramUrl,
    icon: Instagram,
    accent: "text-neon-pink",
  },
];

export default function Contact() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [gameOver, setGameOver] = useState(false);

  // Timer mundur 15 detik saat game berjalan
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsPlaying(false);
          setGameOver(true);
          setActiveSlot(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPlaying]);

  // Memindahkan bug secara acak setiap 750ms
  useEffect(() => {
    if (!isPlaying) return;

    const mover = setInterval(() => {
      const nextSlot = Math.floor(Math.random() * 9);
      setActiveSlot(nextSlot);
    }, 750);

    return () => clearInterval(mover);
  }, [isPlaying]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(15);
    setGameOver(false);
    setIsPlaying(true);
    setActiveSlot(Math.floor(Math.random() * 9));
  };

  const handleCatchBug = (index: number) => {
    if (!isPlaying || index !== activeSlot) return;

    const newScore = score + 10;
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
    // Langsung pindah ke kotak lain setelah diklik
    let next = Math.floor(Math.random() * 9);
    if (next === index) next = (index + 1) % 9;
    setActiveSlot(next);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-navy-950 bg-pixel-grid relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <span className="font-pixel text-xs text-neon-cyan block mb-2">
            // FINAL STAGE — MULTIPLAYER CO-OP
          </span>
          <h2 className="font-pixel text-xl sm:text-3xl text-white leading-snug mb-4">
            LET&apos;S BUILD SOMETHING GREAT TOGETHER
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Have an idea, project, or opportunity? Let&apos;s connect and create
            something meaningful.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 4 Direct Contact Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactCards.map((item) => {
              const Icon = item.icon;
              const isExternal = !item.href.startsWith("mailto:");
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="pixel-card bg-navy-900 p-5 flex flex-col justify-between group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`p-3 bg-navy-950 border border-navy-700 group-hover:border-neon-cyan ${item.accent}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-pixel text-[9px] text-slate-500 group-hover:text-neon-cyan">
                      CONNECT &gt;
                    </span>
                  </div>
                  <div>
                    <h3 className="font-pixel text-xs text-white mb-1.5">
                      {item.label}
                    </h3>
                    <p className="font-mono text-xs text-slate-300 break-all group-hover:text-neon-cyan transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>

          {/* Mini-Game Arcade: Catch The Bug */}
          <div className="lg:col-span-6 bg-navy-900 border-2 border-neon-purple shadow-pixel-purple p-6 sm:p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-pixel text-xs sm:text-sm text-white flex items-center gap-2">
                <Gamepad2 className="w-5 h-5 text-neon-purple" />
                BONUS MINI-GAME: DEBUGGER
              </h3>
              <span className="font-pixel text-[10px] text-neon-yellow flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" /> BEST: {highScore}
              </span>
            </div>

            {/* Status Bar Skor & Waktu */}
            <div className="grid grid-cols-2 gap-3 mb-5 p-3 bg-navy-950 border border-navy-700 font-pixel text-[11px]">
              <div className="text-neon-cyan">SCORE: {score}</div>
              <div className="text-right text-neon-pink">TIME: {timeLeft}s</div>
            </div>

            {/* Area Arena Grid 3x3 */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {Array.from({ length: 9 }).map((_, idx) => {
                const hasBug = isPlaying && activeSlot === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleCatchBug(idx)}
                    disabled={!isPlaying}
                    aria-label={`Slot ${idx + 1}`}
                    className={`h-20 sm:h-24 border-2 flex items-center justify-center transition-all ${
                      hasBug
                        ? "bg-neon-pink/20 border-neon-pink text-neon-pink scale-[1.02] cursor-pointer shadow-[0_0_15px_rgba(255,42,133,0.4)]"
                        : "bg-navy-950 border-navy-700 text-slate-700"
                    }`}
                  >
                    {hasBug ? (
                      <Bug className="w-9 h-9 animate-bounce" />
                    ) : (
                      <span className="font-mono text-[10px] text-slate-700">
                        0{idx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Kontrol Game */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="font-mono text-xs text-slate-300 text-center sm:text-left">
                {isPlaying
                  ? "Klik ikon bug secepat mungkin sebelum waktu habis!"
                  : gameOver
                  ? `Game Over! Skor akhir kamu: ${score} poin.`
                  : "Tangkap bug sebanyak mungkin dalam 15 detik!"}
              </p>

              <button
                type="button"
                onClick={startGame}
                className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-neon-cyan text-navy-950 font-pixel text-[11px] hover:bg-white transition-colors shadow-[4px_4px_0px_#9d4edd] active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
              >
                {gameOver ? (
                  <>
                    <RotateCcw className="w-4 h-4" /> PLAY AGAIN
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />{" "}
                    {isPlaying ? "RESTART" : "START GAME"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
