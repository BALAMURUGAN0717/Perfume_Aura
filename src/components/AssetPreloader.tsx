"use client";

import { useEffect } from "react";
import { ALL_HERO_EXPERIENCES } from "@/data/fragrances";

/**
 * Eagerly preloads and decodes all fragrance bottles, atmospheric backgrounds,
 * particle overlays, and story assets so section switches and modals open instantaneously.
 */
export function AssetPreloader() {
  useEffect(() => {
    const urls = new Set<string>(["/assets/backgrounds/atelier-story.jpg"]);

    for (const item of ALL_HERO_EXPERIENCES) {
      urls.add(item.assets.bottle);
      urls.add(item.assets.background);
      urls.add(item.assets.particle);
      if (item.assets.heroKeyframes) {
        urls.add(item.assets.heroKeyframes.opening);
        urls.add(item.assets.heroKeyframes.middle);
        urls.add(item.assets.heroKeyframes.final);
      }
    }

    const preloaded: HTMLImageElement[] = [];

    urls.forEach((src) => {
      const img = new window.Image();
      img.decoding = "async";
      img.src = src;
      if (typeof img.decode === "function") {
        img.decode().catch(() => {
          // Ignore abort/decode rejections; browser cache still retains fetched bytes.
        });
      }
      preloaded.push(img);
    });

    return () => {
      preloaded.length = 0;
    };
  }, []);

  return null;
}
