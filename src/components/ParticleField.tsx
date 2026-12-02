
"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import type { FragranceItem } from "@/data/fragrances";

interface ParticleFieldProps {
  fragrance: FragranceItem;
}

interface ParticleSeed {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  rotation: number;
  blur: number;
  cropX: number;
  cropY: number;
  duration: number;
  delay: number;
}

export function ParticleField({ fragrance }: ParticleFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const seeds = useMemo<ParticleSeed[]>(() => {
    const count = fragrance.particleStyle.count;
    // Deterministic pseudo-random layout per fragrance ID so SSR/CSR stay consistent
    let hash = 0;
    for (let i = 0; i < fragrance.id.length; i++) {
      hash = (hash * 31 + fragrance.id.charCodeAt(i)) >>> 0;
    }
    const nextRand = () => {
      hash = (hash * 1664525 + 1013904223) >>> 0;
      return hash / 4294967296;
    };

    return Array.from({ length: count }, (_, idx) => ({
      id: idx,
      x: 42 + nextRand() * 55,
      y: 8 + nextRand() * 82,
      size: 46 + nextRand() * 78,
      opacity: 0.28 + nextRand() * 0.45,
      rotation: nextRand() * 360,
      blur: idx % 4 === 0 ? 1.5 : 0,
      cropX: (idx % 3) * 50,
      cropY: Math.floor(idx / 3) % 2 === 0 ? 0 : 100,
      duration: fragrance.particleStyle.driftSpeed + nextRand() * 6,
      delay: nextRand() * 3,
    }));
  }, [fragrance]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isNarrowMobile = window.matchMedia("(max-width: 639px)").matches;

    const nodes = container.querySelectorAll<HTMLElement>("[data-particle]");
    if (!nodes.length) return;

    if (prefersReducedMotion) {
      gsap.set(nodes, { opacity: 0.35, clearProps: "transform" });
      return;
    }

    const ctx = gsap.context(() => {
      nodes.forEach((node, index) => {
        // Keep mobile GPU compositing lean while preserving full atmosphere on tablet/desktop
        if (isNarrowMobile && index >= 8) {
          gsap.set(node, { display: "none" });
          return;
        }
        const seed = seeds[index];
        if (!seed) return;

        const dir = fragrance.particleStyle.direction;
        const yTravel =
          dir === "float-up"
            ? -55 - (index % 3) * 18
            : dir === "drift-down"
              ? 55 + (index % 3) * 18
              : (index % 2 === 0 ? -1 : 1) * 28;
        const xTravel =
          dir === "swirl"
            ? (index % 2 === 0 ? 1 : -1) * 44
            : (index % 2 === 0 ? 1 : -1) * 24;

        gsap.fromTo(
          node,
          {
            opacity: 0,
            y: 0,
            x: 0,
            rotation: seed.rotation,
            scale: 0.85,
          },
          {
            opacity: seed.opacity,
            y: yTravel,
            x: xTravel,
            rotation: seed.rotation + (index % 2 === 0 ? 28 : -28),
            scale: 1.08,
            duration: seed.duration,
            delay: seed.delay * 0.35,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        );
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [fragrance, seeds]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {seeds.map((seed) => (
        <div
          key={`${fragrance.id}-${seed.id}`}
          data-particle
          className="absolute will-change-transform"
          style={{
            left: `${seed.x}%`,
            top: `${seed.y}%`,
            width: `${seed.size}px`,
            height: `${seed.size}px`,
            filter: seed.blur ? `blur(${seed.blur}px)` : undefined,
            mixBlendMode: fragrance.particleStyle.blendMode,
          }}
        >
          <div
            className="h-full w-full bg-no-repeat"
            style={{
              backgroundImage: `url('${fragrance.assets.particle}')`,
              backgroundSize: "300% 200%",
              backgroundPosition: `${seed.cropX}% ${seed.cropY}%`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
