"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement>(null);
  const lightSweepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const media = mediaRef.current;
    const lightSweep = lightSweepRef.current;
    if (!section || !frame || !media) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frame,
        { clipPath: "inset(4% 2% 4% 2% round 16px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: frame,
            start: "top 92%",
            end: "top 35%",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        media,
        { scale: 1.09, yPercent: -3 },
        {
          scale: 1,
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      if (lightSweep) {
        gsap.fromTo(
          lightSweep,
          { xPercent: -60, opacity: 0.1 },
          {
            xPercent: 80,
            opacity: 0.35,
            duration: 7,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative border-t border-white/10 bg-[#080b12] py-16 text-[#f4f6fa] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.24em] text-white/50 uppercase sm:tracking-[0.28em]">
              La Maison · Paris &amp; Grasse
            </p>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-[0.04em] sm:text-5xl lg:text-6xl">
              Sculpted Light,{" "}
              <span className="italic text-white/75">Bottled Silence</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Founded between the glassblowing studios of Normandy and the flower
              fields of Grasse, MAISON AURA removes every decorative label from
              the flacon—leaving only optical crystal, brushed steel, and the
              color of pure botanical extract.
            </p>
          </div>
        </div>

        {/* Cinematic 16:9 Atelier Motion Reveal */}
        <div
          ref={frameRef}
          className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl border border-white/12 bg-black sm:mt-12 sm:aspect-video"
        >
          <img
            ref={mediaRef}
            src="/assets/backgrounds/atelier-story.jpg"
            alt="MAISON AURA Parisian haute-parfumerie atelier with crystal flacons and amber resin"
            width={1376}
            height={768}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover will-change-transform"
          />
          <div
            ref={lightSweepRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-100/20 to-transparent mix-blend-screen"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b12]/85 via-transparent to-transparent"
          />

          <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3 sm:right-10 sm:bottom-8 sm:left-10 sm:gap-4">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-white/60 uppercase sm:tracking-[0.26em]">
                Atelier Film Still · 24 FPS Study
              </p>
              <p className="mt-1 font-serif text-lg font-light sm:text-2xl md:text-3xl">
                Cold-Macerated Botanicals &amp; Hand-Polished Crystal
              </p>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] tracking-[0.16em] text-white/70 uppercase sm:gap-6 sm:text-[11px] sm:tracking-[0.18em]">
              <span>90 Days Maceration</span>
              <span>·</span>
              <span>Zero Labels</span>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:mt-12 sm:pt-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#4e78ff] uppercase">
              01 · Optical Glass
            </p>
            <h3 className="mt-2 font-serif text-2xl font-light">
              Unlabelled Clarity
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Thick-walled square crystal engineered for soft edge refraction so
              nothing interrupts the dialogue between liquid and light.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#4e78ff] uppercase">
              02 · Cold Extraction
            </p>
            <h3 className="mt-2 font-serif text-2xl font-light">
              Living Botanicals
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              First-bloom petals, coastal cypress, and aged resins macerated at
              controlled cellar temperatures for crystalline sillage.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#4e78ff] uppercase">
              03 · Sensory Restraint
            </p>
            <h3 className="mt-2 font-serif text-2xl font-light">
              Six Editions Only
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/60">
              Rather than seasonal releases, the Maison maintains six permanent
              olfactory chapters anchored by our Cobalt Originelle prism.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
