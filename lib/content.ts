export const locales = ["ro", "en", "fr", "de", "ru"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  ro: "Română",
  en: "English",
  fr: "Français",
  de: "Deutsch",
  ru: "Русский",
};

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ofranda-winery.vercel.app").replace(/\/$/, ""),
  name: "Ofranda Winery",
};

export const contact = {
  email: "ofranda@ofranda.com",
  phone: "+373 69 106 777",
  phoneHref: "+37369106777",
};

export const company = {
  legal: "GT STEFIRTA ROMAN",
  producer: "Crama OFRANDA, GT „Ștefirța Roman”",
  address: "Str. Dumbrăvii 46, Stăuceni, mun. Chișinău, MD-4839",
  idno: "IDNO: 1024600038923",
};

export type NavKey = "philosophy" | "certifications" | "wines" | "story" | "land" | "news";

export const nav: { left: { key: NavKey; href: string }[]; right: { key: NavKey; href: string }[] } = {
  left: [
    { key: "philosophy", href: "#philosophy" },
    { key: "certifications", href: "/certifications" },
    { key: "wines", href: "#wines" },
  ],
  right: [
    { key: "story", href: "/our-story" },
    { key: "land", href: "#land" },
    { key: "news", href: "/news" },
  ],
};

export const pillarArt = [
  { numeral: "I", art: "earth" },
  { numeral: "II", art: "cycles" },
  { numeral: "III", art: "terroir" },
] as const;


export const certificates = {
  ecocert: {
    code: "MD-BIO-154",
    link: "https://certificat.ecocert.com/company/18E60EAC-B05D-4F41-BD73-B86CE0BF7DB5",
  },
  biodyvin: {
    pdf: "/docs/biodyvin-attestation-2025.pdf",
  },
};

export type CertDoc =
  | { year: string; type: "bdv"; stage: 1 | 2 | 3; hectares: number; number: string; issued: string; file: string }
  | { year: string; type: "eco"; number: string; from: string; to: string; file: string };

export const certDocs: CertDoc[] = [
  { year: "2027", type: "eco", number: "MD-BIO-154.498-0007735.2026.002", from: "2025-12-29", to: "2027-03-31", file: "/docs/ecocert-certificate-2025-2027.pdf" },
  { year: "2025", type: "bdv", stage: 3, hectares: 9.8, number: "2025/253", issued: "2026-03-30", file: "/docs/biodyvin-attestation-2025.pdf" },
  { year: "2026", type: "eco", number: "MD-BIO-154.498-0007735.2025.002", from: "2024-12-05", to: "2026-03-31", file: "/docs/ecocert-certificate-2024-2026.pdf" },
  { year: "2024", type: "bdv", stage: 2, hectares: 9.8, number: "2024/253", issued: "2025-05-30", file: "/docs/biodyvin-attestation-2024.pdf" },
  { year: "2023", type: "bdv", stage: 1, hectares: 12.35, number: "2023/253", issued: "2024-03-01", file: "/docs/biodyvin-attestation-2023.pdf" },
];

export type WineFormat = { litres: number; bottles: number; lot: string; alcohol: number };

export type Wine = {
  slug: string;
  name: string;
  vintage: string;
  grapes: string;
  organic: boolean;
  biodynamic?: boolean;
  limited: boolean;
  formats: WineFormat[];
  image: string;
  tint: string;
  bottled?: string;
  body?: number;
  soon: boolean;
};

export const wines: Wine[] = [
  {
    slug: "humma",
    name: "Humma",
    vintage: "2024",
    grapes: "Fetească Neagră · Cabernet Sauvignon · Rară Neagră",
    organic: true,
    biodynamic: true,
    limited: false,
    formats: [{ litres: 0.75, bottles: 4415, lot: "L 007", alcohol: 15.5 }],
    image: "/media/bottles/humma.png",
    tint: "#2a1719",
    bottled: "2026-06-05",
    body: 3,
    soon: false,
  },
  {
    slug: "rupt",
    name: "Rupt",
    vintage: "2023",
    grapes: "Fetească Neagră · Cabernet Sauvignon",
    organic: true,
    limited: false,
    formats: [{ litres: 0.75, bottles: 2663, lot: "L006", alcohol: 15.2 }],
    image: "/media/bottles/rupt.png",
    tint: "#1c1614",
    soon: true,
  },
  {
    slug: "vinul-fara-nume",
    name: "Vinul fără nume",
    vintage: "2023",
    grapes: "Fetească Neagră · Cabernet Sauvignon · Rară Neagră",
    organic: false,
    limited: false,
    formats: [{ litres: 0.75, bottles: 13786, lot: "L 005", alcohol: 14.5 }],
    image: "/media/bottles/vinul-fara-nume.png",
    tint: "#211c19",
    bottled: "2025-05-06",
    body: 3,
    soon: false,
  },
  {
    slug: "cabernet-sauvignon",
    name: "Cabernet Sauvignon",
    vintage: "2022",
    grapes: "Cabernet Sauvignon",
    organic: false,
    limited: true,
    formats: [
      { litres: 0.75, bottles: 600, lot: "L004", alcohol: 15.5 },
      { litres: 1.5, bottles: 300, lot: "L003", alcohol: 15.5 },
    ],
    image: "/media/bottles/cabernet-sauvignon.png",
    tint: "#2a1a17",
    soon: true,
  },
  {
    slug: "feteasca-neagra",
    name: "Fetească Neagră",
    vintage: "2022",
    grapes: "Fetească Neagră",
    organic: false,
    limited: true,
    formats: [
      { litres: 0.75, bottles: 600, lot: "L002", alcohol: 15.5 },
      { litres: 1.5, bottles: 300, lot: "L001", alcohol: 15.8 },
    ],
    image: "/media/bottles/feteasca-neagra.png",
    tint: "#2b1a14",
    soon: true,
  },
];

export const lotKey = (lot: string) => lot.toLowerCase().replace(/[^a-z0-9]/g, "");

export const alcoholOf = (wine: Wine) => Array.from(new Set(wine.formats.map((f) => f.alcohol)));

export const mainAlcohol = (wine: Wine) => (wine.formats.find((f) => f.litres === 0.75) ?? wine.formats[0])?.alcohol;

export const peoplePhotos = ["/media/harvest.jpg", "/media/hands-grapes.jpg", "/media/basket.jpg", "/media/vineyard.jpg", "/media/clusters.jpg"];

export const landMedia = { video: "", poster: "/media/land-rows.jpg" };

export const processPhotos = ["/media/hands-grapes.jpg", "/media/basket.jpg", "/media/harvest.jpg", "/media/aerial.jpg", "/media/sunrise.jpg", "/media/clusters.jpg"];

export type NewsCategory = "winery" | "certification" | "events" | "press";

export type Post = { slug: string; category: NewsCategory; iso: string; image: string };

export const newsCategories: ("all" | NewsCategory)[] = ["all", "winery", "certification", "events", "press"];

export const news: Post[] = [
  { slug: "harvest-2026-picked-by-hand", category: "winery", iso: "2026-10-14", image: "/media/basket.jpg" },
  { slug: "third-year-towards-biodyvin", category: "certification", iso: "2026-09-02", image: "/media/clusters.jpg" },
  { slug: "evening-tasting-among-the-vines", category: "events", iso: "2026-08-21", image: "/media/grapes-dark.jpg" },
  { slug: "ofranda-in-the-press", category: "press", iso: "2026-07-09", image: "/media/hands-grapes.jpg" },
];

export const social = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "YouTube", href: "https://youtube.com" },
];
