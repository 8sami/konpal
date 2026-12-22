/**
 * Impact data for the landing page's stats band and volunteer memorial wall.
 *
 * PLACEHOLDER DATA — these values are made up so the layout can be reviewed.
 * They will be replaced by queries against Supabase (batches, volunteers,
 * donations tables); keep the shapes below stable so the swap is a data
 * change, not a component change.
 */

export interface ImpactStat {
  key: string;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}

/** The number of trees Konpal hopes to plant: one leaf each on the hero tree. */
export const TREE_GOAL = 10_000;

export const impactStats: ImpactStat[] = [
  { key: "trees", label: "Trees planted", value: 600 },
  { key: "volunteers", label: "Volunteers gathered", value: 26 },
  { key: "funds", label: "Funds raised", value: 100, suffix: "K" },
];

export interface Partner {
  name: string;
  /** Path to the logo under /public, or empty to render the name as a text chip. */
  logo?: string;
  href?: string;
}

/** Organizations Konpal plants with. Empty until real partners are added. */
export const partners: Partner[] = [];

export interface MemorialVolunteer {
  name: string;
  /** Avatar path under /public; empty renders the initial fallback. */
  avatar: string;
  href?: string;
  /** e.g. "2019 – 2024" or "Since 2021". */
  years?: string;
  /** One-line tribute shown in the hover card. */
  tribute?: string;
}

/**
 * The volunteer memorial wall ("graveyard of volunteers"). Entries below are
 * placeholders — replace with real names, photos and tributes.
 */
export const memorialVolunteers: MemorialVolunteer[] = [
  { name: "Ayesha Khan", avatar: "", years: "2019 – 2024", tribute: "Planted her first tree at 12 and never stopped." },
  { name: "Bilal Ahmed", avatar: "", years: "2020 – 2023", tribute: "Organized every spring planting in the north site." },
  { name: "Fatima Noor", avatar: "", years: "2018 – 2022", tribute: "Taught dozens of children how to plant." },
  { name: "Hassan Raza", avatar: "", years: "2021 – 2024", tribute: "Drove the saplings further than anyone else." },
  { name: "Imran Sheikh", avatar: "", years: "2019 – 2021", tribute: "Kept the tools sharp and the morale high." },
  { name: "Khadija Malik", avatar: "", years: "2022 – 2024", tribute: "Brought her whole street to planting day." },
  { name: "Omar Farooq", avatar: "", years: "2020 – 2023", tribute: "Watered trees through three droughts." },
  { name: "Sana Iqbal", avatar: "", years: "2019 – 2024", tribute: "The reason our records are so tidy." },
  { name: "Usman Tariq", avatar: "", years: "2021 – 2024", tribute: "Planted with us until the very end." },
];
