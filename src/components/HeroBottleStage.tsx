"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { FragranceItem } from "@/data/fragrances";
import { ParticleField } from "./ParticleField";

interface HeroBottleStageProps {
  experiences: FragranceItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onDiscover: (fragrance: FragranceItem) => void;
}

export function HeroBottleStage({
  experiences,
  activeIndex,
  onSelectIndex,
  onDiscover,
}: HeroBottleStageProps) {
  const active = experiences[activeIndex];
  const hasKeyframes = Boolean(active.assets.heroKeyframes);
  const keyframeExperience = experiences.find(
    (item) => item.assets.heroKeyframes
  );

  const stageRef = useRef<HTMLElement>(null);
  const textGroupRef = useRef<HTMLDivElement>(null);
  const productWrapRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const openingImgRef = useRef<HTMLImageElement>(null);
  const middleImgRef = useRef<HTMLImageElement>(null);
  const finalImgRef = useRef<HTMLImageElement>(null);
  const specularRef = useRef<HTMLDivElement>(null);

  const rotationTlRef = useRef<gsap.core.Timeline | null>(null);
  const transitionTlRef = useRef<gsap.core.Timeline | null>(null);

  const [choreoTime, setChoreoTime] = useState(0);
  const [isPlayingChoreo, setIsPlayingChoreo] = useState(true);

  const touchStartX = useRef<number | null>(null);
  const dragStartX = useRef<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  const goPrev = useCallback(() => {
    onSelectIndex((activeIndex - 1 + experiences.length) % experiences.length);
  }, [activeIndex, experiences.length, onSelectIndex]);

  const goNext = useCallback(() => {
    onSelectIndex((activeIndex + 1) % experiences.length);
  }, [activeIndex, experiences.length, onSelectIndex]);

  // Keyboard navigation (Left / Right arrows)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goPrev, goNext]);

  // 6-second bottle rotation choreography for the Signature Hero keyframe sequence
  const startRotationChoreography = useCallback(() => {
    rotationTlRef.current?.kill();

    const opening = openingImgRef.current;
    const middle = middleImgRef.current;
    const finalImg = finalImgRef.current;
    const specular = specularRef.current;

    if (!opening || !middle || !finalImg) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(opening, { opacity: 0 });
      gsap.set(middle, { opacity: 0 });
      gsap.set(finalImg, { opacity: 1 });
      setChoreoTime(4.5);
      setIsPlayingChoreo(false);
      return;
    }

    gsap.set(opening, { opacity: 1 });
    gsap.set(middle, { opacity: 0 });
    gsap.set(finalImg, { opacity: 0 });
    if (specular) {
      gsap.set(specular, { xPercent: -120, opacity: 0 });
    }

    const tl = gsap.timeline({
      onUpdate: () => {
        setChoreoTime(Number(tl.time().toFixed(2)));
      },
      onComplete: () => {
        setIsPlayingChoreo(false);
      },
    });

    // 0.00s -> 2.25s: Bottle rotates smoothly from 35 deg to 17.5 deg
    tl.to(
      opening,
      {
        opacity: 0,
        duration: 2.25,
        ease: "sine.inOut",
      },
      0
    ).to(
      middle,
      {
        opacity: 1,
        duration: 2.25,
        ease: "sine.inOut",
      },
      0
    );

    // Broad realistic studio reflection sweep across the glass surface (0.3s -> 4.3s)
    if (specular) {
      tl.to(
        specular,
        {
          xPercent: 180,
          opacity: 0.48,
          duration: 2.1,
          ease: "power1.inOut",
        },
        0.35
      ).to(
        specular,
        {
          opacity: 0,
          duration: 1.6,
          ease: "power2.out",
        },
        2.5
      );
    }

    // 2.25s -> 4.50s: Bottle rotates smoothly from 17.5 deg to 0 deg frontal
    tl.to(
      middle,
      {
        opacity: 0,
        duration: 2.25,
        ease: "power2.out",
      },
      2.25
    ).to(
      finalImg,
      {
        opacity: 1,
        duration: 2.25,
        ease: "power2.out",
      },
      2.25
    );

    // 4.50s -> 6.00s: Stationary hold at final frontal pose (no camera or object movement)
    tl.to({}, { duration: 1.5 }, 4.5);

    rotationTlRef.current = tl;
    setIsPlayingChoreo(true);
  }, []);

  // Trigger choreography & fragrance entrance transitions cleanly
  useEffect(() => {
    transitionTlRef.current?.kill();

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const tl = gsap.timeline();
    transitionTlRef.current = tl;

    if (!prefersReducedMotion) {
      if (textGroupRef.current) {
        const items = textGroupRef.current.querySelectorAll("[data-reveal]");
        tl.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: "power3.out",
            clearProps: "transform",
          },
          0
        );
      }

      if (bgLayerRef.current) {
        tl.fromTo(
          bgLayerRef.current,
          { scale: 1.015 },
          {
            scale: 1,
            duration: 0.75,
            ease: "power2.out",
          },
          0
        );
      }

      if (productWrapRef.current && !hasKeyframes) {
        tl.fromTo(
          productWrapRef.current,
          { scale: 1.015 },
          {
            scale: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform",
          },
          0
        );
      }
    }

    if (hasKeyframes) {
      startRotationChoreography();
    } else {
      rotationTlRef.current?.kill();
    }

    return () => {
      tl.kill();
      rotationTlRef.current?.kill();
    };
  }, [active.id, hasKeyframes, startRotationChoreography]);

  const handleScrub = (seconds: number) => {
    const tl = rotationTlRef.current;
    if (!tl) return;
    tl.pause(seconds);
    setChoreoTime(seconds);
    setIsPlayingChoreo(false);
  };

  const handleTogglePlay = () => {
    const tl = rotationTlRef.current;
    if (!tl) {
      startRotationChoreography();
      return;
    }
    if (tl.progress() >= 0.99) {
      startRotationChoreography();
      return;
    }
    if (tl.paused()) {
      tl.play();
      setIsPlayingChoreo(true);
    } else {
      tl.pause();
      setIsPlayingChoreo(false);
    }
  };

  // Pointer drag & mobile swipe handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    setDragOffset(Math.max(-42, Math.min(42, delta * 0.25)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current !== null) {
      const delta = e.clientX - dragStartX.current;
      if (delta < -85) goNext();
      else if (delta > 85) goPrev();
    }
    dragStartX.current = null;
    setDragOffset(0);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta < -50) goNext();
    else if (delta > 50) goPrev();
    touchStartX.current = null;
  };

  const poseLabel =
    choreoTime < 1.2
      ? "Opening · 35°"
      : choreoTime < 3.4
        ? "Middle · 17.5°"
        : choreoTime < 4.5
          ? "Approaching · 0°"
          : "Frontal Hold · 0°";

  const isLight = active.palette.isLightHero;

  return (
    <section
      id="hero"
      ref={stageRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[100svh] w-full overflow-hidden transition-colors duration-700"
      style={{
        backgroundColor: active.palette.surfaceTint,
        color: active.palette.textOnHero,
      }}
    >
      {/* Full-bleed atmospheric backdrop layer for depth on 01-06 (pre-mounted for instant transitions) */}
      <div
        ref={bgLayerRef}
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {experiences
          .filter((item) => !item.assets.heroKeyframes)
          .map((item) => (
            <img
              key={`bg-${item.id}`}
              src={item.assets.background}
              alt=""
              aria-hidden="true"
              width={1376}
              height={768}
              loading="eager"
              decoding="sync"
              className={`absolute inset-0 h-full w-full object-cover object-center mix-blend-soft-light transition-opacity duration-500 ${
                !hasKeyframes && item.id === active.id
                  ? "opacity-35"
                  : "opacity-0"
              }`}
            />
          ))}
      </div>

      {/* Desktop 16:9 Full Cinematic Bottle Canvas (full-bleed edge-to-edge on 1920px+, stacked cleanly on mobile/tablet) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative z-10 flex min-h-[100svh] w-full flex-col justify-between lg:block"
      >
        {/* Product Visual Frame */}
        <div
          ref={productWrapRef}
          className="relative mt-[68px] aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:h-full"
          style={{
            transform: `translate3d(${dragOffset}px, 0, 0)`,
            transition: dragOffset === 0 ? "transform 0.5s cubic-bezier(0.22,1,0.36,1)" : "none",
          }}
        >
          {keyframeExperience?.assets.heroKeyframes && (
            <div
              className={`relative h-full w-full cursor-grab active:cursor-grabbing ${
                hasKeyframes ? "block" : "hidden"
              }`}
            >
              <img
                ref={openingImgRef}
                src={keyframeExperience.assets.heroKeyframes.opening}
                alt="MAISON AURA clear square crystal bottle rotated 35 degrees with brushed silver cap and clear oval glass loop"
                width={1376}
                height={768}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="hero-stage-img absolute inset-0 h-full w-full"
              />
              <img
                ref={middleImgRef}
                src={keyframeExperience.assets.heroKeyframes.middle}
                alt="MAISON AURA crystal bottle at 17.5 degree mid-rotation"
                width={1376}
                height={768}
                loading="eager"
                decoding="sync"
                className="hero-stage-img absolute inset-0 h-full w-full opacity-0"
              />
              <img
                ref={finalImgRef}
                src={keyframeExperience.assets.heroKeyframes.final}
                alt="MAISON AURA crystal bottle in final 0 degree frontal pose"
                width={1376}
                height={768}
                loading="eager"
                decoding="sync"
                className="hero-stage-img absolute inset-0 h-full w-full opacity-0"
              />

              {/* Broad luminous reflection travelling across the glass surface */}
              <div
                ref={specularRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-[12%] w-[26%] skew-x-[-14deg] bg-gradient-to-r from-transparent via-white/35 to-transparent mix-blend-screen"
              />
            </div>
          )}

          {/* Pre-mounted bottle plates for 01-06 so switching fragrances renders instantaneously */}
          <div
            className={`relative h-full w-full cursor-grab active:cursor-grabbing ${
              hasKeyframes ? "hidden" : "block"
            }`}
          >
            {experiences
              .filter((item) => !item.assets.heroKeyframes)
              .map((item) => (
                <img
                  key={`hero-bottle-${item.id}`}
                  src={item.assets.bottle}
                  alt={`${item.name} luxury glass perfume bottle`}
                  width={1376}
                  height={768}
                  loading="eager"
                  decoding="sync"
                  className={`hero-stage-img absolute inset-0 h-full w-full transition-opacity duration-500 ${
                    item.id === active.id
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                />
              ))}
            {/* Broad ambient glass specular sweep */}
            <div
              aria-hidden="true"
              className="animate-specular-sweep pointer-events-none absolute inset-y-0 right-[18%] w-[22%] bg-gradient-to-r from-transparent via-white/25 to-transparent mix-blend-screen"
            />
          </div>

          {/* Left-40% subtle gradient scrim on desktop so typography stays razor-legible without dimming the bottle */}
          {!hasKeyframes && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] lg:block"
              style={{
                background: `linear-gradient(90deg, ${active.palette.surfaceTint}eb 0%, ${active.palette.surfaceTint}99 58%, transparent 100%)`,
              }}
            />
          )}
        </div>

        {/* Floating Transparent Botanical & Mineral Particle Overlay */}
        <ParticleField fragrance={active} />

        {/* Left 40% Editorial Copy & Controls */}
        <div className="relative z-30 mx-auto w-full max-w-[1600px] lg:min-h-[100svh]">
          <div className="flex flex-col justify-between px-4 pt-5 pb-8 sm:px-8 lg:min-h-[100svh] lg:w-[44%] lg:px-12 lg:pt-24 lg:pb-10 xl:w-[41%]">
            <div ref={textGroupRef} className="my-auto">
              <div data-reveal className="flex items-center gap-3">
                <span
                  className="inline-block h-[1px] w-7"
                  style={{ backgroundColor: active.palette.accent }}
                />
                <span className="font-mono text-[11px] tracking-[0.24em] uppercase opacity-75 sm:tracking-[0.28em]">
                  MAISON AURA · NO. {active.number}
                </span>
              </div>

              <h1
                data-reveal
                className="mt-3 font-serif text-[clamp(2rem,8.4vw,4.35rem)] leading-[0.95] font-light tracking-[0.03em] sm:mt-4 sm:tracking-[0.04em]"
              >
                {active.name}
              </h1>

              <p
                data-reveal
                className="mt-2.5 text-[11px] font-medium tracking-[0.2em] uppercase sm:text-xs sm:tracking-[0.24em]"
                style={{ color: active.palette.accent }}
              >
                {active.subtitle}
              </p>

              <p
                data-reveal
                className="mt-4 max-w-md text-sm leading-relaxed sm:mt-5 sm:text-[15px]"
                style={{ color: active.palette.mutedText }}
              >
                {active.description}
              </p>

              {/* Olfactory Triad: Top / Heart / Base */}
              <div
                data-reveal
                className="mt-5 grid max-w-md grid-cols-1 gap-3 border-y py-4 min-[370px]:grid-cols-3 sm:mt-6"
                style={{
                  borderColor: isLight
                    ? "rgba(11,19,36,0.12)"
                    : "rgba(255,255,255,0.14)",
                }}
              >
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-55">
                    Top
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug">
                    {active.notes.top.slice(0, 2).join(", ")}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-55">
                    Heart
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug">
                    {active.notes.heart.slice(0, 2).join(", ")}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] uppercase opacity-55">
                    Base
                  </p>
                  <p className="mt-1 text-xs font-medium leading-snug">
                    {active.notes.base.slice(0, 2).join(", ")}
                  </p>
                </div>
              </div>

              {/* Discover CTA + Prev / Next Controls */}
              <div data-reveal className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
                <button
                  type="button"
                  onClick={() => onDiscover(active)}
                  className="group min-h-[44px] cursor-pointer rounded-full px-6 py-3 text-[11px] font-medium tracking-[0.22em] text-white uppercase shadow-lg transition-all duration-300 hover:-translate-y-0.5 sm:tracking-[0.24em]"
                  style={{
                    backgroundColor: active.palette.accent,
                    boxShadow: `0 12px 28px -8px ${active.palette.glow}`,
                  }}
                >
                  Discover Fragrance
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous fragrance"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition hover:scale-105"
                    style={{
                      borderColor: isLight
                        ? "rgba(11,19,36,0.22)"
                        : "rgba(255,255,255,0.25)",
                    }}
                  >
                    <span aria-hidden="true" className="text-sm">
                      ←
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next fragrance"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition hover:scale-105"
                    style={{
                      borderColor: isLight
                        ? "rgba(11,19,36,0.22)"
                        : "rgba(255,255,255,0.25)",
                    }}
                  >
                    <span aria-hidden="true" className="text-sm">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Collection Index Rail (00 - 06) */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 pt-2 sm:mt-8 sm:gap-4 sm:pt-3">
              <div
                role="tablist"
                aria-label="Fragrance selector"
                className="flex flex-wrap items-center gap-1.5"
              >
                {experiences.map((item, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`Select ${item.number} ${item.name}`}
                      onClick={() => onSelectIndex(idx)}
                      className="min-h-[34px] min-w-[34px] cursor-pointer rounded-full px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] transition-all duration-300"
                      style={{
                        backgroundColor: isSelected
                          ? item.palette.accent
                          : "transparent",
                        color: isSelected
                          ? "#ffffff"
                          : isLight
                            ? "rgba(11,19,36,0.62)"
                            : "rgba(255,255,255,0.62)",
                        border: isSelected
                          ? `1px solid ${item.palette.accent}`
                          : isLight
                            ? "1px solid rgba(11,19,36,0.14)"
                            : "1px solid rgba(255,255,255,0.14)",
                      }}
                    >
                      {item.number}
                    </button>
                  );
                })}
              </div>

              <span className="hidden font-mono text-[10px] tracking-[0.22em] uppercase opacity-55 sm:inline">
                ← → Keys or Swipe
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-Right Subtle Choreography Readout (Visible on 00 Signature 6s Sequence) */}
        {hasKeyframes && (
          <div className="relative z-30 mx-4 mb-5 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#0b1324]/12 bg-white/70 px-4 py-2.5 text-[#0b1324] glass-panel sm:mx-8 sm:rounded-full sm:py-2 lg:absolute lg:right-10 lg:bottom-8 lg:mx-0 lg:mb-0">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="cursor-pointer font-mono text-[10px] font-medium tracking-[0.2em] uppercase hover:opacity-70"
            >
              {isPlayingChoreo ? "Pause 6s" : "Replay 6s"}
            </button>

            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] opacity-75">
              <span>{choreoTime.toFixed(2)}s / 6.00s</span>
              <span>·</span>
              <span>{poseLabel}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {[
                { label: "35°", t: 0 },
                { label: "17.5°", t: 2.25 },
                { label: "0°", t: 4.5 },
              ].map((kf) => (
                <button
                  key={kf.label}
                  type="button"
                  onClick={() => handleScrub(kf.t)}
                  className="cursor-pointer rounded-full border border-[#0b1324]/15 px-2 py-0.5 font-mono text-[10px] transition hover:bg-[#1f51ff] hover:text-white"
                >
                  {kf.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
