"use client";

import { useEffect, useState } from "react";
import type { FragranceItem } from "@/data/fragrances";

interface NavbarProps {
  activeFragrance: FragranceItem;
  onDiscoverClick: () => void;
}

export function Navbar({ activeFragrance, onDiscoverClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const useLightText =
    scrolled || menuOpen || !activeFragrance.palette.isLightHero;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-[#080b12]/88 glass-panel border-b border-white/10 py-3.5"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12"
      >
        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
          className={`group flex min-h-[40px] items-center gap-2.5 text-[11px] tracking-[0.28em] uppercase transition-colors duration-500 sm:gap-3 sm:text-xs sm:tracking-[0.34em] ${
            useLightText ? "text-[#f4f6fa]" : "text-[#0b1324]"
          }`}
        >
          <span
            className="inline-block h-2 w-2 shrink-0 rounded-full transition-colors duration-500"
            style={{ backgroundColor: activeFragrance.palette.accent }}
          />
          <span className="font-medium whitespace-nowrap">MAISON AURA</span>
        </a>

        {/* Desktop Navigation (preserved unchanged at md+) */}
        <div className="hidden items-center gap-6 md:flex lg:gap-9">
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

        {/* Mobile Hamburger Toggle (< md) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-full border transition-colors md:hidden ${
            useLightText
              ? "border-white/20 bg-white/10 text-[#f4f6fa]"
              : "border-[#0b1324]/20 bg-[#0b1324]/5 text-[#0b1324]"
          }`}
        >
          <span
            className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${
              menuOpen ? "translate-y-[4.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-4 bg-current transition-opacity duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-4 bg-current transition-transform duration-300 ${
              menuOpen ? "-translate-y-[4.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-white/10 bg-[#080b12]/95 px-5 pt-4 pb-6 text-[#f4f6fa] md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#hero"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between border-b border-white/10 text-xs font-medium tracking-[0.24em] uppercase text-white/85"
            >
              <span>Hero Stage</span>
              <span className="font-mono text-[10px] text-white/45">00</span>
            </a>
            <a
              href="#collection"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between border-b border-white/10 text-xs font-medium tracking-[0.24em] uppercase text-white/85"
            >
              <span>Collection</span>
              <span className="font-mono text-[10px] text-white/45">01–06</span>
            </a>
            <a
              href="#notes"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between border-b border-white/10 text-xs font-medium tracking-[0.24em] uppercase text-white/85"
            >
              <span>Scent Notes</span>
              <span className="font-mono text-[10px] text-white/45">Pyramid</span>
            </a>
            <a
              href="#story"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[44px] items-center justify-between border-b border-white/10 text-xs font-medium tracking-[0.24em] uppercase text-white/85"
            >
              <span>Our Story</span>
              <span className="font-mono text-[10px] text-white/45">Atelier</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onDiscoverClick();
              }}
              className="mt-4 min-h-[44px] w-full cursor-pointer rounded-full px-5 py-3 text-xs font-medium tracking-[0.22em] text-white uppercase transition"
              style={{ backgroundColor: activeFragrance.palette.accent }}
            >
              Discover {activeFragrance.name}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
