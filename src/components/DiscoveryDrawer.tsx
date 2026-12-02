"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { FragranceItem } from "@/data/fragrances";

interface DiscoveryDrawerProps {
  fragrance: FragranceItem | null;
  onClose: () => void;
  onSelectFragrance: (id: string) => void;
  allFragrances: FragranceItem[];
}

export function DiscoveryDrawer({
  fragrance,
  onClose,
  onSelectFragrance,
  allFragrances,
}: DiscoveryDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fragrance) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion && panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
      );
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [fragrance, onClose]);

  if (!fragrance) return null;

  const currentIdx = allFragrances.findIndex((item) => item.id === fragrance.id);
  const prevItem =
    allFragrances[(currentIdx - 1 + allFragrances.length) % allFragrances.length];
  const nextItem = allFragrances[(currentIdx + 1) % allFragrances.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${fragrance.name} Fragrance Dossier`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-8 glass-panel"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0b0f18]/95 text-[#f4f6fa] shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0b0f18]/90 px-4 py-3.5 glass-panel sm:px-10 sm:py-4">
          <div className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: fragrance.palette.accent }}
            />
            <span className="font-mono text-[11px] tracking-[0.22em] text-white/60 uppercase sm:text-xs sm:tracking-[0.26em]">
              MAISON AURA · {fragrance.number}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close fragrance dossier"
            className="min-h-[38px] cursor-pointer rounded-full border border-white/15 px-4 py-1.5 text-[11px] tracking-[0.2em] uppercase text-white/80 transition hover:bg-white hover:text-black"
          >
            Close
          </button>
        </div>

        <div className="grid gap-6 p-4 sm:gap-8 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-16/10 overflow-hidden rounded-xl border border-white/10 bg-black">
              <img
                src={fragrance.assets.bottle}
                alt={`${fragrance.name} luxury glass flacon`}
                width={1376}
                height={768}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover object-right"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle at 75% 50%, ${fragrance.palette.glow}, transparent 68%)`,
                  mixBlendMode: "screen",
                }}
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:mt-5 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
                <p className="text-[10px] tracking-[0.22em] text-white/45 uppercase">
                  Concentration
                </p>
                <p className="mt-1 font-medium text-white/90">
                  {fragrance.concentration}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
                <p className="text-[10px] tracking-[0.22em] text-white/45 uppercase">
                  Origin
                </p>
                <p className="mt-1 font-medium text-white/90">
                  {fragrance.origin}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3.5">
                <p className="text-[10px] tracking-[0.22em] text-white/45 uppercase">
                  Master Perfumer
                </p>
                <p className="mt-1 font-medium text-white/90">
                  {fragrance.perfumer}
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p
                className="text-xs font-medium tracking-[0.26em] uppercase"
                style={{ color: fragrance.palette.accent }}
              >
                {fragrance.subtitle}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-light tracking-[0.06em] sm:text-5xl">
                {fragrance.name}
              </h2>
              <p className="mt-3 font-serif text-lg italic text-white/75">
                &ldquo;{fragrance.tagline}&rdquo;
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/70">
                {fragrance.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                {fragrance.storyExcerpt}
              </p>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
                <p className="text-[11px] tracking-[0.25em] text-white/45 uppercase">
                  Olfactory Architecture
                </p>
                {fragrance.noteArchitecture.map((tier) => (
                  <div
                    key={tier.tier}
                    className="rounded-xl border border-white/10 bg-white/[0.025] p-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span
                        className="font-mono text-[11px] tracking-[0.22em] uppercase"
                        style={{ color: fragrance.palette.accent }}
                      >
                        {tier.tier} Notes
                      </span>
                      <span className="text-xs font-medium text-white/90">
                        {tier.notes.join(" · ")}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-white/55">
                      {tier.impression}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => onSelectFragrance(prevItem.id)}
                className="min-h-[40px] cursor-pointer py-1.5 text-left text-[11px] tracking-[0.16em] text-white/65 uppercase transition hover:text-white sm:text-xs sm:tracking-[0.2em]"
              >
                ← {prevItem.number} {prevItem.name}
              </button>
              <button
                type="button"
                onClick={() => onSelectFragrance(nextItem.id)}
                className="min-h-[40px] cursor-pointer py-1.5 text-right text-[11px] tracking-[0.16em] text-white/65 uppercase transition hover:text-white sm:text-xs sm:tracking-[0.2em]"
              >
                {nextItem.number} {nextItem.name} →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
