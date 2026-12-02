export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#06080d] py-12 text-[#f4f6fa]">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <p className="text-xs font-medium tracking-[0.34em] uppercase">
            MAISON AURA
          </p>
          <p className="mt-2 font-mono text-[11px] tracking-[0.18em] text-white/45 uppercase">
            Paris · Grasse · Architectural Haute Parfumerie
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[11px] tracking-[0.22em] text-white/60 uppercase">
          <a href="#hero" className="transition hover:text-white">
            Stage
          </a>
          <a href="#collection" className="transition hover:text-white">
            Collection
          </a>
          <a href="#notes" className="transition hover:text-white">
            Notes
          </a>
          <a href="#story" className="transition hover:text-white">
            Our Story
          </a>
        </div>

        <p className="font-mono text-[10px] tracking-[0.2em] text-white/40 uppercase">
          © 2026 MAISON AURA · Portfolio Showcase
        </p>
      </div>
    </footer>
  );
}
