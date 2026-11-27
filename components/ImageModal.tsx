"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

interface ImageModalProps {
  isOpen: boolean;
  imageUrl: string;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

export default function ImageModal({
  isOpen,
  imageUrl,
  title,
  subtitle,
  onClose,
}: ImageModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 backdrop-blur-sm p-4 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="relative w-full max-w-4xl bg-navy-900 border-2 border-neon-cyan shadow-pixel p-3 sm:p-5 transition-transform duration-200 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Retro Window Bar */}
        <div className="flex items-center justify-between border-b-2 border-navy-700 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <ZoomIn className="w-4 h-4 text-neon-cyan" />
            <span className="font-pixel text-[10px] sm:text-xs text-neon-cyan truncate max-w-[200px] sm:max-w-md">
              {title}
            </span>
          </div>
          <button
            onClick={onClose}
            className="pixel-btn bg-neon-pink text-navy-950 p-1.5 hover:bg-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Image Container */}
        <div className="relative w-full h-[55vh] sm:h-[70vh] bg-navy-950 border border-navy-700 overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-contain p-2"
            sizes="(max-width: 1024px) 100vw, 900px"
            priority
          />
        </div>

        {subtitle && (
          <p className="mt-3 text-xs sm:text-sm font-mono text-slate-300 text-center">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}