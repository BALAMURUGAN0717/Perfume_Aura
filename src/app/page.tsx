"use client";

import { useState } from "react";
import {
  ALL_HERO_EXPERIENCES,
  FRAGRANCES,
  type FragranceItem,
} from "@/data/fragrances";
import { Navbar } from "@/components/Navbar";
import { HeroBottleStage } from "@/components/HeroBottleStage";
import { CollectionShowcase } from "@/components/CollectionShowcase";
import { ScentNotesExplorer } from "@/components/ScentNotesExplorer";
import { BrandStory } from "@/components/BrandStory";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { DiscoveryDrawer } from "@/components/DiscoveryDrawer";

export default function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerFragrance, setDrawerFragrance] = useState<FragranceItem | null>(
    null
  );

  const activeExperience = ALL_HERO_EXPERIENCES[activeIndex];

  const handleSelectById = (fragranceId: string) => {
    const idx = ALL_HERO_EXPERIENCES.findIndex((f) => f.id === fragranceId);
    if (idx !== -1) {
      setActiveIndex(idx);
    }
  };

  const handleDrawerSelectById = (fragranceId: string) => {
    const found = ALL_HERO_EXPERIENCES.find((f) => f.id === fragranceId);
    if (found) {
      setDrawerFragrance(found);
      handleSelectById(fragranceId);
    }
  };

  return (
    <div className="min-h-screen bg-[#080b12] text-[#f4f6fa]">
      <Navbar
        activeFragrance={activeExperience}
        onDiscoverClick={() => setDrawerFragrance(activeExperience)}
      />

      <main id="main-content">
        <HeroBottleStage
          experiences={ALL_HERO_EXPERIENCES}
          activeIndex={activeIndex}
          onSelectIndex={setActiveIndex}
          onDiscover={(item) => setDrawerFragrance(item)}
        />

        <CollectionShowcase
          fragrances={FRAGRANCES}
          activeFragranceId={activeExperience.id}
          onSelectHero={handleSelectById}
          onDiscover={(item) => setDrawerFragrance(item)}
        />

        <ScentNotesExplorer
          fragrances={FRAGRANCES}
          onDiscover={(item) => setDrawerFragrance(item)}
        />

        <BrandStory />

        <FinalCTA
          activeFragrance={activeExperience}
          onDiscover={() => setDrawerFragrance(activeExperience)}
        />
      </main>

      <Footer />

      <DiscoveryDrawer
        fragrance={drawerFragrance}
        onClose={() => setDrawerFragrance(null)}
        onSelectFragrance={handleDrawerSelectById}
        allFragrances={ALL_HERO_EXPERIENCES}
      />
    </div>
  );
}
