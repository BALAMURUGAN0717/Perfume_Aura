"use client";

import { useEffect, useState } from "react";
import type { FragranceItem } from "@/data/fragrances";

interface NavbarProps {
  activeFragrance: FragranceItem;
  onDiscoverClick: () => void;
}

export function Navbar({ activeFragrance, onDiscoverClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useLightText = scrolled || !activeFragrance.palette.isLightHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#080b12]/78 glass-panel border-b border-white/10 py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#hero"
          className={`group flex items-center gap-3 text-xs tracking-[0.34em] uppercase transition-colors duration-500 ${
            useLightText ? "text-[#f4f6fa]" : "text-[#0b1324]"
          }`}
        >
          <span
            className="inline-block h-2 w-2 rounded-full transition-colors duration-500"
            style={{ backgroundColor: activeFragrance.palette.accent }}
          />
          <span className="font-medium">MAISON AURA</span>
        </a>

        <div className="flex items-center gap-6 sm:gap-9">
          <a
            href="#collection"
            className={`text-[11px] font-medium tracking-[0.22em] uppercase transition-opacity hover:opacity-70 ${
              useLightText ? "text-[#f4f6fa]/90" : "text-[#0b1324]/85"
            }`}
          >
            Collection
          </a>
          <a
            href="#story"
            className={`text-[11px] font-medium tracking-[0.22em] uppercase transition-opacity hover:opacity-70 ${
              useLightText ? "text-[#f4f6fa]/90" : "text-[#0b1324]/85"
            }`}
          >
            Our Story
          </a>
          <button
            type="button"
            onClick={onDiscoverClick}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 ${
              useLightText
                ? "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[#080b12]"
                : "border border-[#0b1324]/20 bg-[#0b1324]/5 text-[#0b1324] hover:bg-[#0b1324] hover:text-white"
            }`}
          >
            Discover
          </button>
        </div>
      </nav>
    </header>
  );
}
