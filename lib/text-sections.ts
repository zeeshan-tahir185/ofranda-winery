import { flatten } from "./textmap";

export type TextSection = {
  id: string;
  en: string;
  ro: string;
  keys: string[];
  skip?: string[];
  preview: string;
};

export const textSections: TextSection[] = [
  { id: "header", en: "Header, menu and buttons", ro: "Antet, meniu și butoane", keys: ["meta", "nav", "ui"], preview: "" },
  { id: "hero", en: "Hero", ro: "Banner principal", keys: ["hero"], preview: "" },
  { id: "philosophy", en: "Philosophy", ro: "Filosofia", keys: ["philosophy"], preview: "#philosophy" },
  { id: "certifications", en: "Certifications section", ro: "Secțiunea certificări", keys: ["cert"], preview: "#certifications" },
  { id: "wines", en: "Wines: banner and wine pages", ro: "Vinuri: banner și paginile vinurilor", keys: ["winesSection", "wine"], preview: "#wines" },
  { id: "collection", en: "All wines page", ro: "Pagina toate vinurile", keys: ["collectionPage"], preview: "/wines" },
  { id: "people", en: "History and people", ro: "Istoria și oamenii", keys: ["people"], preview: "#people" },
  { id: "land", en: "Land and terroir", ro: "Pământ și terroir", keys: ["land"], preview: "#land" },
  { id: "process", en: "Wine process", ro: "Procesul vinului", keys: ["process"], preview: "#process" },
  { id: "news", en: "News and events", ro: "Noutăți și evenimente", keys: ["news"], skip: ["news.posts"], preview: "/news" },
  { id: "footer", en: "Footer", ro: "Subsol", keys: ["footer", "company"], preview: "" },
  { id: "story", en: "Our story page", ro: "Pagina istoria noastră", keys: ["story"], preview: "/our-story" },
  { id: "certPage", en: "Certifications page", ro: "Pagina certificări", keys: ["certPage"], preview: "/certifications" },
  { id: "gate", en: "Age check", ro: "Verificarea vârstei", keys: ["gate"], preview: "" },
  { id: "consent", en: "Cookie banner", ro: "Bannerul cookie", keys: ["consent"], preview: "" },
  { id: "elabel", en: "E-label", ro: "Eticheta electronică", keys: ["eLabel"], preview: "" },
  { id: "legal", en: "Legal pages", ro: "Pagini legale", keys: ["legal"], preview: "/privacy-policy" },
];

export const sectionRows = (dict: unknown, section: TextSection) =>
  section.keys.flatMap((key) =>
    flatten((dict as Record<string, unknown>)[key], key).filter(([path]) => !(section.skip ?? []).some((s) => path === s || path.startsWith(`${s}.`))),
  );
