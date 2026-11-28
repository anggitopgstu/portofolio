"use client";

import { useEffect, useState } from "react";

export default function WelcomeLoader() {
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 110);

    return () => clearInterval(interval);
  }, []);

  const handleStart = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 500);
  };

  // Mendukung tombol Enter pada keyboard saat sudah 100%
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isReady && e.key === "Enter") {
        handleStart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isReady]);

  if (!isVisible) return null;

  const displayProgress = Math.min(progress, 100);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090d16] text-white transition-opacity duration-500 ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-md px-6 text-center font-mono">
        <p className="mb-2 text-xs tracking-widest text-emerald-400">
          &gt; SYSTEM BOOTING // PLAYER 01
        </p>

        <h1 className="mb-3 text-2xl font-bold tracking-wider sm:text-3xl">
          SELAMAT DATANG
        </h1>

        <p className="mb-6 text-sm text-slate-400">
          Portofolio Interaktif Anggito Pangestu
        </p>

        {/* Progress Bar */}
        <div className="mb-2 h-3 w-full overflow-hidden rounded border border-emerald-400/50 bg-slate-900 p-0.5">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-150"
            style={{ width: `${displayProgress}%` }}
          />
        </div>

        <div className="mb-8 flex justify-between text-xs text-emerald-400">
          <span>{isReady ? "SYSTEM READY!" : "LOADING ASSETS..."}</span>
          <span>{displayProgress}%</span>
        </div>

        {/* Tombol PRESS START muncul saat 100% */}
        <div className="h-14 flex flex-col items-center justify-center">
          {isReady ? (
            <>
              <button
                onClick={handleStart}
                className="animate-pulse cursor-pointer rounded border-2 border-emerald-400 bg-emerald-400/10 px-6 py-2.5 text-sm font-bold tracking-widest text-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.4)] transition hover:bg-emerald-400 hover:text-slate-950"
              >
                ▶ PRESS START
              </button>
              <span className="mt-2 text-[11px] text-slate-500">
                atau tekan ENTER
              </span>
            </>
          ) : (
            <span className="text-xs text-slate-500">Mohon tunggu...</span>
          )}
        </div>
      </div>
    </div>
  );
}
