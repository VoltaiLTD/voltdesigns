// lib/materials/index.ts
export type MaterialCategory =
  | "reflector"
  | "diffuser"
  | "soundproof-door"
  | "cladding";

export type MaterialGroup = "acp" | "wpc" | "acoustic";

export type MaterialItem = {
  id: string;
  group: MaterialGroup;
  src: string;
  name: string;
};

export type Material = {
  slug: string;
  name: string;
  description: string;
  image?: string;
  specs: Record<string, string | number>;
  catalogueUrl?: string;
  category: MaterialCategory;
};

// ------------------------------------------------------------
// 1. Complete Gallery Library (ACP, WPC, Acoustic)
// ------------------------------------------------------------
const MATERIAL_NAMES: Record<MaterialGroup, Record<number, string>> = {
  acp: {
    1: "Wood grain oak",
    2: "Wood grain pine",
    4: "Dark Grey Slate",
    7: "Lush Green Slate",
    8: "Silver",
    9: "Dark Walnut Woodgrain",
    10: "Cherry Wood",
    11: "Light Oak",
    12: "Weathered Driftwood",
    14: "Brushed Charcoal Black",
    15: "Dark Grey Marble",
    16: "Midnight Blue Marble",
    17: "Copper Vein Marble",
    18: "Off-White Concrete",
    19: "Charcoal Stone Slate",
    20: "Honey Ash Woodgrain",
    21: "Sandstone Granite",
    22: "Mahogany Woodgrain",
    23: "Brushed Pearl White Woodgrain",
    24: "Espresso Walnut Woodgrain",
    25: "Teak Woodgrain",
  },
  wpc: {
    1: "Rose wood grain with recessed channels",
    2: "Dark Espresso Slat (deep umber-brown woodgrain with dark recessed channels)",
    3: "Golden Teak Slat (warm medium-brown teak gradient with dark grooves)",
    4: "Weathered Grey Ash (cool charcoal-to-ash mottled woodgrain gradient)",
    5: "Rich Cherry Woodgrain (warm reddish-brown smooth grain)",
    6: "Matte Charcoal Black (solid dark obsidian with subtle vertical grain)",
    7: "Forest Green Woodgrain (deep matte pine green with faint tonal grain)",
    8: "Terracotta Fluted (warm rust/reddish-oak fluted profile)",
    9: "Terracotta Fluted (warm rust/reddish-oak fluted profile)",
    10: "Smoked Ebony Grain (high-contrast charcoal and ash-grey woodgrain)",
    11: "Slate Grey Fluted (cool mid-to-dark metallic slate grey fluted profile)"
  },
  acoustic: {
    1: "3D Solid Oak Quadratic Diffuser (can come i n a variety of finishes and sizes, and can be used for both wall and ceiling applications.)",
    2: "White Grid Framed Absorber (can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    3: "Light Grey Grid Framed Absorber (can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    4: "Charcoal Diagonal Slat Absorber (can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    5: "Charcoal Cellular Egg-Crate Diffuser (can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    6: "Charcoal Micro-Grid Acoustic Panel (can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    7: "Charcoal Paneled Acoustic Panel (can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    8: "Glossy Cherry Slotted SERATO Acoustic Panel(can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    9: "Light Oak Slotted Perforated Panel (natural light oak grooved strips with recessed perforation holes)(can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)",
    10: "Light Oak Micro-Perforated Panel (can be used for wall or ceiling applications, and can be customized with different finishes and sizes.)"
  },
};

const EXCLUDED_NUMBERS: Record<MaterialGroup, number[]> = {
  acp: [3, 5, 6, 13],
  wpc: [],
  acoustic: [],
};

const COUNT_BY_GROUP: Record<MaterialGroup, number> = {
  acp: 25,
  wpc: 11,
  acoustic: 10,
};

export function getMaterialsByGroup(group: MaterialGroup): MaterialItem[] {
  const n = COUNT_BY_GROUP[group] ?? 0;
  const skip = EXCLUDED_NUMBERS[group] ?? [];

  return Array.from({ length: n }, (_, i) => i + 1)
    .filter((num) => !skip.includes(num))
    .map((num) => ({
      id: `${group}-${num}`,
      group,
      src: `/materials/${group}/${group}-${num}.jpg`,
      name: MATERIAL_NAMES[group]?.[num] ?? `${group.toUpperCase()} Finish ${num}`,
    }));
}

export function getAllMaterials(): MaterialItem[] {
  return [
    ...getMaterialsByGroup("acp"),
    ...getMaterialsByGroup("wpc"),
    ...getMaterialsByGroup("acoustic"),
  ];
}

// ------------------------------------------------------------
// 2. Existing Material & Sample Exports (Now Backed by Full Library)
// ------------------------------------------------------------
const GROUP_TO_CATEGORY: Record<MaterialGroup, MaterialCategory> = {
  acp: "cladding",
  wpc: "diffuser", 
  acoustic: "reflector",
};

const GROUP_SPECS: Record<MaterialGroup, Record<string, string | number>> = {
  acp: { Thickness: "4 mm", Finish: "PVDF" },
  wpc: { Material: "Wood fiber + HDPE" },
  acoustic: { Application: "Wall / Ceiling Acoustic Treatment" },
};

export const MATERIALS: Material[] = getAllMaterials().map((item) => ({
  slug: item.id,
  name: item.name,
  description:
    item.group === "acp"
      ? "Aluminium Composite Panel finish for exterior/interior cladding and trims."
      : item.group === "wpc"
      ? "Wood-plastic composite finish for wall and ceiling treatments."
      : "Acoustic panel treatment for echo control and speech clarity.",
  image: item.src,
  specs: GROUP_SPECS[item.group],
  category: GROUP_TO_CATEGORY[item.group],
}));


export function getMaterial(slug: string) {
  return MATERIALS.find((m) => m.slug === slug);
}

// Samples used by the AI Visualizer / Upload Your Space page
export type MaterialSample = {
  id: string;
  slug: string;
  name: string;
  sampleImage: string;
  category: MaterialCategory;
  notes?: string;
};

export const MATERIAL_SAMPLES: MaterialSample[] = MATERIALS.map((m) => ({
  id: m.slug,
  slug: m.slug,
  name: m.name,
  sampleImage: m.image || "/placeholder.png",
  category: m.category,
  notes: m.description,
}));

export function getSample(id: string) {
  return MATERIAL_SAMPLES.find((s) => s.id === id);
}