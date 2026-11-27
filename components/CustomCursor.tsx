"use client";

import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isText, setIsText] = useState(false);

  useEffect(() => {
    setMounted(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      const tag = target.tagName;

      // Deteksi tombol/link
      const clickable =
        tag === "BUTTON" ||
        tag === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        window.getComputedStyle(target).cursor === "pointer";

      // Deteksi elemen teks (paragraf, judul, span)
      const textElement =
        tag === "P" ||
        tag === "H1" ||
        tag === "H2" ||
        tag === "H3" ||
        tag === "SPAN" ||
        tag === "LI";

      setIsPointer(Boolean(clickable));
      setIsText(Boolean(textElement) && !clickable);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Titik Inti Kursor (Tembus pandang + mix-blend-difference agar teks tetap terbaca) */}
      <div
        className={`hidden md:block fixed top-0 left-0 pointer-events-none z-50 transition-all duration-75 ease-out mix-blend-difference ${
          isText
            ? "w-0.5 h-5 bg-neon-cyan" // Berubah jadi garis tipis (I-beam) saat di atas teks
            : "w-2.5 h-2.5 bg-neon-cyan/80 shadow-[0_0_8px_#00f5d4]"
        }`}
        style={{
          transform: `translate3d(${position.x - (isText ? 1 : 5)}px, ${
            position.y - (isText ? 10 : 5)
          }px, 0) scale(${isPointer ? 1.5 : 1})`,
        }}
      />

      {/* Bingkai Kotak Pixel Luar (Otomatis menghilang saat membaca teks) */}
      <div
        className={`hidden md:block fixed top-0 left-0 w-7 h-7 border border-neon-purple/70 pointer-events-none z-50 transition-all duration-150 ease-out ${
          isText ? "opacity-0 scale-50" : "opacity-100"
        }`}
        style={{
          transform: `translate3d(${position.x - 14}px, ${position.y - 14}px, 0) scale(${
            isPointer ? 1.4 : 1
          })`,
        }}
      />
    </>
  );
}
