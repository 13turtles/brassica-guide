export interface Region {
  id: string;
  name: string;
  hemisphere: "northern" | "southern";
  /** Months to shift the base hemisphere season by (positive = later). */
  shift: number;
  blurb: string;
  /** Timezone prefixes used for a best-guess auto-detection. */
  timezonePrefixes: string[];
}

export const regions: Region[] = [
  {
    id: "northern-temperate",
    name: "Northern Temperate",
    hemisphere: "northern",
    shift: 0,
    blurb: "Northern & Central Europe, Canada, northern US, northern China, Japan.",
    timezonePrefixes: [
      "Europe/",
      "America/Toronto",
      "America/Vancouver",
      "America/Chicago",
      "America/New_York",
      "America/Denver",
      "Asia/Tokyo",
      "Asia/Seoul",
      "Asia/Harbin",
    ],
  },
  {
    id: "mediterranean",
    name: "Mediterranean & Mild Coastal",
    hemisphere: "northern",
    shift: -1,
    blurb: "Spain, Italy, Greece, Turkey, California, coastal Pacific Northwest.",
    timezonePrefixes: [
      "Europe/Athens",
      "Europe/Rome",
      "Europe/Madrid",
      "Europe/Lisbon",
      "Europe/Istanbul",
      "America/Los_Angeles",
      "Africa/Casablanca",
    ],
  },
  {
    id: "subtropical-asia",
    name: "Subtropical & South Asia",
    hemisphere: "northern",
    shift: 1,
    blurb:
      "India, Pakistan, southern China, Vietnam, Thailand — the cool dry season is peak Brassica time.",
    timezonePrefixes: [
      "Asia/Kolkata",
      "Asia/Karachi",
      "Asia/Dhaka",
      "Asia/Bangkok",
      "Asia/Ho_Chi_Minh",
      "Asia/Shanghai",
      "Asia/Hong_Kong",
    ],
  },
  {
    id: "southern-temperate",
    name: "Southern Temperate",
    hemisphere: "southern",
    shift: 0,
    blurb: "Southern Australia, New Zealand, Chile, Argentina, South Africa.",
    timezonePrefixes: [
      "Australia/",
      "Pacific/Auckland",
      "America/Santiago",
      "America/Argentina",
      "Africa/Johannesburg",
    ],
  },
  {
    id: "tropical-highland",
    name: "Tropical Highlands",
    hemisphere: "northern",
    shift: 0,
    blurb:
      "Kenya, Ethiopia, Andes, Indonesian highlands — cool elevation gives near year-round supply.",
    timezonePrefixes: [
      "Africa/Nairobi",
      "Africa/Addis_Ababa",
      "America/Bogota",
      "America/Lima",
      "Asia/Jakarta",
    ],
  },
];

export const defaultRegionId = "northern-temperate";

export function detectRegionId(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    const match = regions.find((r) =>
      r.timezonePrefixes.some((p) => (p.endsWith("/") ? tz.startsWith(p) : tz === p)),
    );
    return match?.id ?? defaultRegionId;
  } catch {
    return defaultRegionId;
  }
}

export function getRegion(id: string): Region {
  return regions.find((r) => r.id === id) ?? regions[0];
}

/** Peak months for a vegetable in a given region. */
export function peakMonths(
  seasonality: { northern: number[]; southern: number[] },
  region: Region,
): number[] {
  const base = seasonality[region.hemisphere];
  const shifted = base.map((m) => (((m + region.shift) % 12) + 12) % 12);
  // Tropical highlands keep a broader window: add the shoulder months too.
  if (region.id === "tropical-highland") {
    const extra = shifted.flatMap((m) => [(m + 11) % 12, (m + 1) % 12]);
    return Array.from(new Set([...shifted, ...extra])).sort((a, b) => a - b);
  }
  return Array.from(new Set(shifted)).sort((a, b) => a - b);
}
