export interface FragranceNoteTier {
  tier: "Top" | "Heart" | "Base";
  notes: string[];
  impression: string;
}

export interface FragranceItem {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  storyExcerpt: string;
  concentration: string;
  volume: string;
  origin: string;
  perfumer: string;
  mood: string;
  palette: {
    accent: string;
    accentSoft: string;
    surfaceTint: string;
    textOnHero: string;
    mutedText: string;
    glow: string;
    isLightHero: boolean;
  };
  assets: {
    bottle: string;
    background: string;
    particle: string;
    heroKeyframes?: {
      opening: string;
      middle: string;
      final: string;
    };
  };
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  noteArchitecture: FragranceNoteTier[];
  particleStyle: {
    count: number;
    driftSpeed: number;
    blendMode: "screen" | "normal" | "soft-light";
    direction: "float-up" | "drift-down" | "swirl" | "mist";
  };
}

export const SIGNATURE_HERO_EXPERIENCE: FragranceItem = {
  id: "cobalt-signature",
  number: "00",
  name: "AURA ORIGINELLE",
  subtitle: "Édition Sculptée — Silver-Blue Extrait",
  tagline: "Pure light refracted through suspended crystal.",
  description:
    "An architectural accord of frost-kissed iris, cold mineral aldehydes, and white cedarwood—suspended inside a thick square crystal flacon framed by cobalt refraction.",
  storyExcerpt:
    "Conceived as the pure prism of the Maison, Aura Originelle captures the silence of morning frost on blown glass.",
  concentration: "Extrait de Parfum · 32%",
  volume: "100 ml / 3.4 fl. oz.",
  origin: "Grasse & Paris Atelier",
  perfumer: "Céline Moreau",
  mood: "Crystalline · Architectural · Luminous",
  palette: {
    accent: "#1F51FF",
    accentSoft: "rgba(31, 81, 255, 0.14)",
    surfaceTint: "#C3D5E3",
    textOnHero: "#0B1324",
    mutedText: "#3C4B66",
    glow: "rgba(31, 81, 255, 0.28)",
    isLightHero: true,
  },
  assets: {
    bottle: "/assets/bottles/hero-final.jpg",
    background: "/assets/backgrounds/bg-02-ocean.jpg",
    particle: "/assets/particles/particle-ocean.png",
    heroKeyframes: {
      opening: "/assets/bottles/hero-opening.jpg",
      middle: "/assets/bottles/hero-middle.jpg",
      final: "/assets/bottles/hero-final.jpg",
    },
  },
  notes: {
    top: ["Mineral Aldehydes", "Frosted Bergamot", "Silver Pepper"],
    heart: ["Pallida Iris", "White Angelica", "Cold Ozone"],
    base: ["Transparent Ambroxan", "White Cedar", "Crystal Musk"],
  },
  noteArchitecture: [
    {
      tier: "Top",
      notes: ["Mineral Aldehydes", "Frosted Bergamot", "Silver Pepper"],
      impression: "Crisp arctic clarity with an electric metallic sparkle.",
    },
    {
      tier: "Heart",
      notes: ["Pallida Iris", "White Angelica", "Cold Ozone"],
      impression: "Powdery cool iris suspended in airy botanical dew.",
    },
    {
      tier: "Base",
      notes: ["Transparent Ambroxan", "White Cedar", "Crystal Musk"],
      impression: "A clean, skin-hugging mineral sillage lasting twelve hours.",
    },
  ],
  particleStyle: {
    count: 14,
    driftSpeed: 11,
    blendMode: "screen",
    direction: "mist",
  },
};

export const FRAGRANCES: FragranceItem[] = [
  {
    id: "rose-eternelle",
    number: "01",
    name: "ROSE ÉTERNELLE",
    subtitle: "Blush Damascena & Velvet Peony",
    tagline: "First light across dew-drenched crimson petals.",
    description:
      "Centifolia rose harvested at dawn in Grasse, layered over crushed pink peppercorn, crimson plum skin, and warm cashmere wood.",
    storyExcerpt:
      "Housed in a sculpted petal-ribbed crystal flacon crowned with brushed rose-gold—alive with cool morning dew and burgundy depth.",
    concentration: "Eau de Parfum Intense · 26%",
    volume: "100 ml / 3.4 fl. oz.",
    origin: "Grasse, France",
    perfumer: "Céline Moreau",
    mood: "Luminous · Velvety · Poetic",
    palette: {
      accent: "#7D1935",
      accentSoft: "rgba(125, 25, 53, 0.14)",
      surfaceTint: "#F5E9E5",
      textOnHero: "#2B0B14",
      mutedText: "#663745",
      glow: "rgba(181, 61, 94, 0.30)",
      isLightHero: true,
    },
    assets: {
      bottle: "/assets/bottles/bottle-01-rose.jpg",
      background: "/assets/backgrounds/bg-01-rose.jpg",
      particle: "/assets/particles/particle-rose.png",
    },
    notes: {
      top: ["Pink Peppercorn", "Lychee Dew", "Red Mandarin"],
      heart: ["Rose Centifolia", "Velvet Peony", "Damask Absolute"],
      base: ["Burgundy Patchouli", "Cashmere Wood", "White Suede"],
    },
    noteArchitecture: [
      {
        tier: "Top",
        notes: ["Pink Peppercorn", "Lychee Dew", "Red Mandarin"],
        impression: "Effervescent rosy spice lifting into cool morning air.",
      },
      {
        tier: "Heart",
        notes: ["Rose Centifolia", "Velvet Peony", "Damask Absolute"],
        impression: "Lush layered petals captured at peak sunrise bloom.",
      },
      {
        tier: "Base",
        notes: ["Burgundy Patchouli", "Cashmere Wood", "White Suede"],
        impression: "Deep wine-toned warmth resting softly on bare skin.",
      },
    ],
    particleStyle: {
      count: 16,
      driftSpeed: 12,
      blendMode: "normal",
      direction: "drift-down",
    },
  },
  {
    id: "ocean-mist",
    number: "02",
    name: "OCEAN MIST",
    subtitle: "Aqua Mineralis & Abyssal Salt",
    tagline: "Suspended sea spray caught in sunlit glass.",
    description:
      "Crystalline sea salt, crushed coastal cypress, and luminous aqua neroli meeting the cool mineral resonance of deep Atlantic driftwood.",
    storyExcerpt:
      "Sculpted into an undulating wave-carved aqua bottle with a frosted sea-glass crest cap—capturing the weightless second before a wave breaks.",
    concentration: "Eau de Parfum · 22%",
    volume: "100 ml / 3.4 fl. oz.",
    origin: "Côte d'Azur & Brittany",
    perfumer: "Julien Vasseur",
    mood: "Fluid · Radiant · Oceanic",
    palette: {
      accent: "#0D7FA3",
      accentSoft: "rgba(13, 127, 163, 0.16)",
      surfaceTint: "#E1F0F2",
      textOnHero: "#072130",
      mutedText: "#23536B",
      glow: "rgba(32, 178, 214, 0.34)",
      isLightHero: true,
    },
    assets: {
      bottle: "/assets/bottles/bottle-02-ocean.jpg",
      background: "/assets/backgrounds/bg-02-ocean.jpg",
      particle: "/assets/particles/particle-ocean.png",
    },
    notes: {
      top: ["Sea Spray Accord", "Yuzu Peel", "Crushed Mint"],
      heart: ["Aqua Neroli", "Blue Cypress", "Salted Waterlily"],
      base: ["Atlantic Driftwood", "Mineral Ambergris", "Vetiver Root"],
    },
    noteArchitecture: [
      {
        tier: "Top",
        notes: ["Sea Spray Accord", "Yuzu Peel", "Crushed Mint"],
        impression: "Brisk, shimmering mist sparkling with coastal citrus.",
      },
      {
        tier: "Heart",
        notes: ["Aqua Neroli", "Blue Cypress", "Salted Waterlily"],
        impression: "Translucent aquatic florals gliding over evergreen needles.",
      },
      {
        tier: "Base",
        notes: ["Atlantic Driftwood", "Mineral Ambergris", "Vetiver Root"],
        impression: "Sun-bleached timber grounded by clean oceanic salt.",
      },
    ],
    particleStyle: {
      count: 18,
      driftSpeed: 10,
      blendMode: "screen",
      direction: "float-up",
    },
  },
  {
    id: "golden-amber",
    number: "03",
    name: "GOLDEN AMBER",
    subtitle: "Cognac Resin & Molten Labdanum",
    tagline: "Liquid gold curling through warm twilight smoke.",
    description:
      "Aged French cognac barrel notes and glowing Spanish labdanum resin infused with toasted saffron, vanilla bean, and honeyed benzoin.",
    storyExcerpt:
      "Presented in a diamond-faceted octagonal lead crystal decanter with a champagne-brass prism cap—opulent, honeyed, and glowing in afternoon light.",
    concentration: "Extrait de Parfum · 30%",
    volume: "100 ml / 3.4 fl. oz.",
    origin: "Cognac & Andalusia",
    perfumer: "Céline Moreau",
    mood: "Opulent · Warm · Radiant",
    palette: {
      accent: "#D99126",
      accentSoft: "rgba(217, 145, 38, 0.18)",
      surfaceTint: "#160D06",
      textOnHero: "#FAF3E8",
      mutedText: "#D5BFA0",
      glow: "rgba(232, 168, 56, 0.36)",
      isLightHero: false,
    },
    assets: {
      bottle: "/assets/bottles/bottle-03-amber.jpg",
      background: "/assets/backgrounds/bg-03-amber.jpg",
      particle: "/assets/particles/particle-amber.png",
    },
    notes: {
      top: ["Saffron Thread", "Cognac Reserve", "Bitter Almond"],
      heart: ["Golden Labdanum", "Smoked Myrrh", "Cinnamon Bark"],
      base: ["Madagascar Vanilla", "Siam Benzoin", "Roasted Tonka"],
    },
    noteArchitecture: [
      {
        tier: "Top",
        notes: ["Saffron Thread", "Cognac Reserve", "Bitter Almond"],
        impression: "Velvety spiced warmth with an oak-aged glow.",
      },
      {
        tier: "Heart",
        notes: ["Golden Labdanum", "Smoked Myrrh", "Cinnamon Bark"],
        impression: "Glowing amber resin veined with delicate golden smoke.",
      },
      {
        tier: "Base",
        notes: ["Madagascar Vanilla", "Siam Benzoin", "Roasted Tonka"],
        impression: "Sumptuous balsamic trail lingering through the evening.",
      },
    ],
    particleStyle: {
      count: 16,
      driftSpeed: 13,
      blendMode: "screen",
      direction: "float-up",
    },
  },
  {
    id: "velvet-oud",
    number: "04",
    name: "VELVET OUD",
    subtitle: "Noir Agarwood & Smoked Bronze",
    tagline: "Sculpted shadow, charred wood, and sacred incense.",
    description:
      "Rare aged Assam agarwood wrapped in black cardamom, smoldering frankincense haze, and burnished bronze leather.",
    storyExcerpt:
      "Encased in a monolithic smoked-obsidian architectural tower inlaid with vertical burnished bronze ribs and a chamfered obsidian block cap.",
    concentration: "Extrait de Parfum · 35%",
    volume: "100 ml / 3.4 fl. oz.",
    origin: "Assam & Oman",
    perfumer: "Tariq Al-Mansoor",
    mood: "Dramatic · Nocturnal · Hypnotic",
    palette: {
      accent: "#C68B59",
      accentSoft: "rgba(198, 139, 89, 0.18)",
      surfaceTint: "#0B0D10",
      textOnHero: "#F6EFE8",
      mutedText: "#B9A99B",
      glow: "rgba(198, 139, 89, 0.34)",
      isLightHero: false,
    },
    assets: {
      bottle: "/assets/bottles/bottle-04-oud.jpg",
      background: "/assets/backgrounds/bg-04-oud.jpg",
      particle: "/assets/particles/particle-oud.png",
    },
    notes: {
      top: ["Black Cardamom", "Elemi Resin", "Clove Bud"],
      heart: ["Aged Assam Oud", "Omani Frankincense", "Dark Rose"],
      base: ["Smoked Guaiac", "Bronze Leather", "Black Amber"],
    },
    noteArchitecture: [
      {
        tier: "Top",
        notes: ["Black Cardamom", "Elemi Resin", "Clove Bud"],
        impression: "Dry aromatic spice cutting through cool obsidian air.",
      },
      {
        tier: "Heart",
        notes: ["Aged Assam Oud", "Omani Frankincense", "Dark Rose"],
        impression: "Resinous temple smoke intertwined with dark woods.",
      },
      {
        tier: "Base",
        notes: ["Smoked Guaiac", "Bronze Leather", "Black Amber"],
        impression: "Polished bronze warmth and enigmatic nocturnal depth.",
      },
    ],
    particleStyle: {
      count: 14,
      driftSpeed: 15,
      blendMode: "screen",
      direction: "mist",
    },
  },
  {
    id: "citrus-soleil",
    number: "05",
    name: "CITRUS SOLEIL",
    subtitle: "Amalfi Citron & Sunlit Neroli",
    tagline: "Golden Mediterranean sun bottled at high noon.",
    description:
      "Cold-pressed Amalfi lemon zest, blood orange blossom, and crushed petitgrain leaves brightened by radiant white ginger and warm solar musk.",
    storyExcerpt:
      "Blown into a sun-ribbed fluted spherical crystal orb topped with a carved travertine sphere and satin-gold collar—Mediterranean daylight bottled.",
    concentration: "Eau de Parfum · 20%",
    volume: "100 ml / 3.4 fl. oz.",
    origin: "Amalfi & Sicily",
    perfumer: "Julien Vasseur",
    mood: "Solar · Crisp · Effervescent",
    palette: {
      accent: "#E06A12",
      accentSoft: "rgba(224, 106, 18, 0.16)",
      surfaceTint: "#F7F0E0",
      textOnHero: "#2B1904",
      mutedText: "#6E4D1E",
      glow: "rgba(245, 184, 46, 0.38)",
      isLightHero: true,
    },
    assets: {
      bottle: "/assets/bottles/bottle-05-citrus.jpg",
      background: "/assets/backgrounds/bg-05-citrus.jpg",
      particle: "/assets/particles/particle-citrus.png",
    },
    notes: {
      top: ["Amalfi Lemon Zest", "Blood Orange", "Green Mandarin"],
      heart: ["Petitgrain Leaf", "White Ginger", "Solar Neroli"],
      base: ["Blonde Cypress", "Crisp Vetiver", "Sunlit Musk"],
    },
    noteArchitecture: [
      {
        tier: "Top",
        notes: ["Amalfi Lemon Zest", "Blood Orange", "Green Mandarin"],
        impression: "Immediate sun-drenched burst of cold-pressed citrus oils.",
      },
      {
        tier: "Heart",
        notes: ["Petitgrain Leaf", "White Ginger", "Solar Neroli"],
        impression: "Crisp green leaves warmed by radiant orange blossom.",
      },
      {
        tier: "Base",
        notes: ["Blonde Cypress", "Crisp Vetiver", "Sunlit Musk"],
        impression: "Clean Mediterranean wood holding the brightness all day.",
      },
    ],
    particleStyle: {
      count: 16,
      driftSpeed: 10,
      blendMode: "normal",
      direction: "swirl",
    },
  },
  {
    id: "jardin-secret",
    number: "06",
    name: "JARDIN SECRET",
    subtitle: "Ivory Jasmine & Emerald Moss",
    tagline: "Botanical mist drifting across a hidden conservatory.",
    description:
      "Night-blooming Sambac jasmine and crushed emerald fig leaf veiled in silver garden mist, white tea, and damp oakmoss.",
    storyExcerpt:
      "Framed in a slender waisted emerald crystal flacon with carved botanical leaf relief and a sculpted ivory bud cap.",
    concentration: "Eau de Parfum · 24%",
    volume: "100 ml / 3.4 fl. oz.",
    origin: "Provence & Kyoto",
    perfumer: "Céline Moreau",
    mood: "Botanical · Serene · Verdant",
    palette: {
      accent: "#16684A",
      accentSoft: "rgba(22, 104, 74, 0.16)",
      surfaceTint: "#E9EEE6",
      textOnHero: "#0B241A",
      mutedText: "#2F5947",
      glow: "rgba(38, 138, 99, 0.30)",
      isLightHero: true,
    },
    assets: {
      bottle: "/assets/bottles/bottle-06-jardin.jpg",
      background: "/assets/backgrounds/bg-06-jardin.jpg",
      particle: "/assets/particles/particle-jardin.png",
    },
    notes: {
      top: ["Emerald Fig Leaf", "White Tea", "Green Galbanum"],
      heart: ["Jasmine Sambac", "Dewy Tuberose", "Wild Honeysuckle"],
      base: ["Oakmoss", "Ivory Sandalwood", "Soft Orris"],
    },
    noteArchitecture: [
      {
        tier: "Top",
        notes: ["Emerald Fig Leaf", "White Tea", "Green Galbanum"],
        impression: "Cool conservatory air infused with snapped green stems.",
      },
      {
        tier: "Heart",
        notes: ["Jasmine Sambac", "Dewy Tuberose", "Wild Honeysuckle"],
        impression: "Creamy ivory petals glowing softly through garden mist.",
      },
      {
        tier: "Base",
        notes: ["Oakmoss", "Ivory Sandalwood", "Soft Orris"],
        impression: "Velvety earth and pale timber in serene equilibrium.",
      },
    ],
    particleStyle: {
      count: 16,
      driftSpeed: 12,
      blendMode: "normal",
      direction: "drift-down",
    },
  },
];

export const ALL_HERO_EXPERIENCES: FragranceItem[] = [
  SIGNATURE_HERO_EXPERIENCE,
  ...FRAGRANCES,
];
