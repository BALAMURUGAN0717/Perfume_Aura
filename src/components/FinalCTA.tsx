"use client";

import type { FragranceItem } from "@/data/fragrances";

interface FinalCTAProps {
  activeFragrance: FragranceItem;
  onDiscover: () => void;
}

export function FinalCTA({ activeFragrance, onDiscover }: FinalCTAProps) {
  return (
    <section
      id="discover"
      className="relative overflow-hidden border-t border-white/10 bg-[#080b12] py-28 text-center text-[#f4f6fa] sm:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${activeFragrance.palette.glow}, transparent 62%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.3em] text-white/55 uppercase">
          Private Tasting &amp; Sensory Discovery
        </p>
        <h2 className="mt-4 font-serif text-4xl font-light tracking-[0.04em] sm:text-6xl">
          Experience the Six Editions
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
          Explore the complete olfactory dossier for{" "}
          <span className="text-white">{activeFragrance.name}</span> or return
          to the interactive stage to witness the cobalt crystal choreography.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onDiscover}
            className="cursor-pointer rounded-full px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-white uppercase shadow-xl transition-all duration-300 hover:-translate-y-0.5"
            style={{
              backgroundColor: activeFragrance.palette.accent,
              boxShadow: `0 16px 36px -10px ${activeFragrance.palette.glow}`,
            }}
          >
            Open Fragrance Dossier
          </button>

          <a
            href="#hero"
            className="rounded-full border border-white/20 px-8 py-3.5 text-[11px] font-medium tracking-[0.24em] text-white/85 uppercase transition hover:border-white hover:text-white"
          >
            Return to Hero Stage
          </a>
        </div>
      </div>
    </section>
  );
}
