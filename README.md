# MAISON AURA — Haute Parfumerie & Sculpted Glass

An international luxury perfume campaign showcase built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **GSAP + ScrollTrigger**, and **Lenis** smooth scrolling.

---

## Collection Editions

- **00 · AURA ORIGINELLE (Cobalt Signature)** — 6-second 3-keyframe architectural bottle rotation (`35° → 17.5° → 0° Hold`) in icy silver-blue studio light with cobalt glass refraction.
- **01 · ROSE ÉTERNELLE** — Blush pink & burgundy · Blooming roses, floating petals, morning light.
- **02 · OCEAN MIST** — Aqua & deep blue · Flowing water, suspended droplets, luminous reflections.
- **03 · GOLDEN AMBER** — Warm gold & cognac · Golden smoke, amber resin, warm chiaroscuro.
- **04 · VELVET OUD** — Black & bronze · Dark woods, incense haze, dramatic lighting.
- **05 · CITRUS SOLEIL** — Lemon yellow & orange · Citrus slices, zest, sunlight, fresh leaves.
- **06 · JARDIN SECRET** — Emerald & ivory · Jasmine flowers, botanical leaves, drifting pollen, garden mist.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build production bundle
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Architecture

```text
src/
├── app/
│   ├── globals.css                 # Tailwind v4 tokens, typography & specular animations
│   ├── layout.tsx                  # Root shell, editorial fonts & Lenis provider
│   └── page.tsx                    # Main orchestrated campaign experience
├── components/
│   ├── BrandStory.tsx              # Scroll-triggered atelier reveal & chiaroscuro sweep
│   ├── CollectionShowcase.tsx      # Six-fragrance editorial gallery cards
│   ├── DiscoveryDrawer.tsx         # Full olfactory dossier modal per fragrance
│   ├── FinalCTA.tsx                # Private discovery closing section
│   ├── Footer.tsx                  # Minimal Maison Aura footer
│   ├── HeroBottleStage.tsx         # 6s choreography engine, swipe/drag/keyboard hero
│   ├── Navbar.tsx                  # Minimal editorial top navigation
│   ├── ParticleField.tsx           # GSAP transparent botanical & mineral particle overlays
│   ├── ScentNotesExplorer.tsx      # Interactive Top / Heart / Base pyramid explorer
│   └── SmoothScrollProvider.tsx    # Lenis + GSAP ScrollTrigger sync (reduced-motion safe)
└── data/
    └── fragrances.ts               # Complete fragrance copy, palettes, notes & asset paths

public/assets/
├── bottles/                        # Hero keyframes (opening, middle, final) & 6 bottle plates
├── backgrounds/                    # 6 cinematic 16:9 fragrance backdrops + atelier story plate
├── particles/                      # Transparent RGBA PNG botanical/mineral particle overlays
└── videos/                         # Optional external AI video loop drop-in directory
```

---

## Interactions & Accessibility

- **Keyboard**: Press `←` / `→` to transition between fragrances in the Hero stage; `Esc` closes the Fragrance Dossier modal.
- **Touch & Drag**: Swipe horizontally on mobile or drag across the hero glass stage on desktop.
- **Choreography Controls**: Replay, pause, or jump directly to `35°`, `17.5°`, and `0°` keyframes during the 6-second Signature rotation.
- **Reduced Motion**: Honors `prefers-reduced-motion: reduce` across Lenis, GSAP timelines, ScrollTrigger reveals, and particle motion.

---

## Media & Asset Notes

- All **16:9 product bottles**, **hero keyframes**, **cinematic backgrounds**, **brand story plate**, and **transparent RGBA particle overlays** are stored locally under `public/assets/`.
- Video generation via the connected Kling AI MCP was unavailable because the account balance reported `0.0` remaining credits; therefore, the Brand Story motion sequence uses GSAP ScrollTrigger masked parallax + specular light sweep over the generated 16:9 atelier photograph. Optional external `.mp4` / `.webm` campaign films can be placed inside `public/assets/videos/`.
