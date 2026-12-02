"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { FragranceItem } from "@/data/fragrances";

gsap.registerPlugin(ScrollTrigger);

interface CollectionShowcaseProps {
  fragrances: FragranceItem[];
  activeFragranceId: string;
  onSelectHero: (fragranceId: string) => void;
  onDiscover: (fragrance: FragranceItem) => void;
}

export function CollectionShowcase({
  fragrances,
  activeFragranceId,
  onSelectHero,
  onDiscover,
}: CollectionShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll("[data-collection-card]");
      cards.forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 16 },
          {
            y: 0,
            duration: 0.65,
            delay: (idx % 3) * 0.06,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 98%",
              once: true,
            },
          }
        );
      });
    }, section);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#080b12] py-16 text-[#f4f6fa] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:gap-6 sm:pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase sm:tracking-[0.28em]">
              La Collection Complète · 01 — 06
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-[0.04em] sm:text-5xl lg:text-6xl">
              Six Olfactory Worlds
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            Each fragrance inhabits its own crystalline architecture—balancing raw
            botanical absolutes with refracted studio light.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {fragrances.map((item) => {
            const isActive = item.id === activeFragranceId;
            return (
              <article
                key={item.id}
                data-collection-card
                className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-500 ${
                  isActive
                    ? "border-white/35 bg-white/[0.06]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <img
                    src={item.assets.bottle}
                    alt={`${item.name} sculpted glass bottle`}
                    width={1376}
                    height={768}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover object-right transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-65 transition-opacity duration-500 group-hover:opacity-90"
                    style={{
                      background: `linear-gradient(180deg, transparent 42%, rgba(8,11,18,0.88) 100%)`,
                    }}
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-3 py-1 glass-panel">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.palette.accent }}
                    />
                    <span className="font-mono text-[10px] tracking-[0.22em] text-white/85 uppercase">
                      {item.number}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p
                      className="text-[11px] font-medium tracking-[0.22em] uppercase"
                      style={{ color: item.palette.accent }}
                    >
                      {item.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-light tracking-[0.04em] sm:text-3xl">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/62">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-[11px] text-white/55 sm:gap-x-3">
                      <span>{item.notes.top[0]}</span>
                      <span>·</span>
                      <span>{item.notes.heart[0]}</span>
                      <span>·</span>
                      <span>{item.notes.base[0]}</span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectHero(item.id);
                          document
                            .getElementById("hero")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="min-h-[40px] cursor-pointer py-2 text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase transition hover:text-white sm:tracking-[0.22em]"
                      >
                        Experience in Hero
                      </button>

                      <button
                        type="button"
                        onClick={() => onDiscover(item)}
                        className="min-h-[40px] cursor-pointer rounded-full border border-white/20 px-5 py-2 text-[10px] font-medium tracking-[0.22em] uppercase transition hover:bg-white hover:text-black"
                      >
                        Dossier
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
