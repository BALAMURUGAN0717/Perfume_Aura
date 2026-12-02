"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { FragranceItem } from "@/data/fragrances";

interface ScentNotesExplorerProps {
  fragrances: FragranceItem[];
  onDiscover: (fragrance: FragranceItem) => void;
}

export function ScentNotesExplorer({
  fragrances,
  onDiscover,
}: ScentNotesExplorerProps) {
  const [selectedId, setSelectedId] = useState(fragrances[0].id);
  const [activeTier, setActiveTier] = useState<"Top" | "Heart" | "Base">("Heart");
  const detailRef = useRef<HTMLDivElement>(null);

  const selected =
    fragrances.find((item) => item.id === selectedId) ?? fragrances[0];

  useEffect(() => {
    const el = detailRef.current;
    if (!el) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 8 },
        {
          y: 0,
          duration: 0.4,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [selectedId, activeTier]);

  const activeNoteData =
    selected.noteArchitecture.find((n) => n.tier === activeTier) ??
    selected.noteArchitecture[0];

  return (
    <section
      id="notes"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b0f18] py-16 text-[#f4f6fa] sm:py-24 lg:py-32"
    >
      {/* Dynamic Ambient Backdrop from selected fragrance (pre-mounted for 0ms transitions) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-22"
      >
        {fragrances.map((item) => (
          <img
            key={`notes-ambient-${item.id}`}
            src={item.assets.background}
            alt=""
            width={1376}
            height={768}
            loading="eager"
            decoding="sync"
            className={`absolute inset-0 h-full w-full object-cover object-center blur-xs transition-opacity duration-500 ${
              item.id === selected.id ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f18] via-[#0b0f18]/75 to-[#0b0f18]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left selector list */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase sm:tracking-[0.28em]">
              Olfactory Pyramid · Interactive Study
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-[0.04em] sm:text-5xl">
              Architecture of Notes
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60">
              Select a composition to inspect how its top evaporation, floral or
              resinous heart, and lingering mineral base unfold over hours.
            </p>

            <div className="mt-8 space-y-2">
              {fragrances.map((item) => {
                const isSelected = item.id === selected.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-300 ${
                      isSelected
                        ? "border-white/30 bg-white/[0.08]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="h-2.5 w-2.5 rounded-full transition-transform duration-300"
                        style={{
                          backgroundColor: item.palette.accent,
                          transform: isSelected ? "scale(1.25)" : "scale(1)",
                        }}
                      />
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                          {item.number}
                        </span>
                        <p className="font-serif text-xl tracking-[0.04em]">
                          {item.name}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] tracking-[0.18em] text-white/45 uppercase">
                      {item.mood.split("·")[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right interactive olfactory pyramid card */}
          <div className="lg:col-span-7">
            <div
              ref={detailRef}
              className="overflow-hidden rounded-2xl border border-white/12 bg-[#080b12]/80 glass-panel"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#080b12] sm:aspect-[16/9]">
                {fragrances.map((item) => (
                  <img
                    key={`notes-card-${item.id}`}
                    src={item.assets.background}
                    alt={
                      item.id === selected.id
                        ? `${item.name} atmospheric essence`
                        : ""
                    }
                    width={1376}
                    height={768}
                    loading="eager"
                    decoding="sync"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                      item.id === selected.id
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  />
                ))}
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8,11,18,0.12) 0%, rgba(8,11,18,0.92) 100%)",
                  }}
                />
                <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3 sm:right-6 sm:bottom-5 sm:left-6 sm:gap-4">
                  <div>
                    <p
                      className="text-[10px] font-medium tracking-[0.2em] uppercase sm:text-[11px] sm:tracking-[0.24em]"
                      style={{ color: selected.palette.accent }}
                    >
                      {selected.number} · {selected.origin}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-light sm:text-3xl lg:text-4xl">
                      {selected.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDiscover(selected)}
                    className="min-h-[38px] cursor-pointer rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] uppercase transition hover:bg-white hover:text-black sm:tracking-[0.22em]"
                  >
                    Full Dossier
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-8">
                {/* Tier tabs */}
                <div
                  role="tablist"
                  aria-label="Scent pyramid tier"
                  className="grid grid-cols-3 gap-1.5 rounded-full border border-white/10 bg-white/[0.03] p-1 sm:gap-2"
                >
                  {(["Top", "Heart", "Base"] as const).map((tier) => {
                    const isTier = tier === activeTier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        role="tab"
                        aria-selected={isTier}
                        onClick={() => setActiveTier(tier)}
                        className="min-h-[38px] cursor-pointer rounded-full px-1 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-all duration-300 sm:text-[11px] sm:tracking-[0.22em]"
                        style={{
                          backgroundColor: isTier
                            ? selected.palette.accent
                            : "transparent",
                          color: isTier ? "#ffffff" : "rgba(255,255,255,0.62)",
                        }}
                      >
                        {tier} Notes
                      </button>
                    );
                  })}
                </div>

                {/* Active tier detail */}
                <div className="mt-7 grid gap-4 sm:grid-cols-3">
                  {activeNoteData.notes.map((note, idx) => (
                    <div
                      key={note}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <span className="font-mono text-[10px] tracking-[0.22em] text-white/40">
                        0{idx + 1}
                      </span>
                      <p className="mt-2 font-serif text-xl font-light">
                        {note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm text-white/68">
                  <p className="italic">{activeNoteData.impression}</p>
                  <span className="font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
                    {selected.concentration}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
