import { flatten, getPath } from "./textmap";

export type TextSection = {
  id: string;
  page: [string, string];
  en: string;
  ro: string;
  keys: string[];
  skip?: string[];
  note?: [string, string];
  preview: string;
};

const home: [string, string] = ["Home page", "Pagina principală"];
const every: [string, string] = ["Every page", "Toate paginile"];
const pages: [string, string] = ["Other pages", "Alte pagini"];
const popups: [string, string] = ["Pop-ups", "Ferestre"];

const legalNote: [string, string] = [
  "Words in curly brackets, such as {legal}, {idno}, {address}, {phone}, {email} or {controller}, are replaced automatically on the website with the company name, IDNO, address, phone and e-mail. Keep them exactly as they are.",
  "Cuvintele din acolade, de exemplu {legal}, {idno}, {address}, {phone}, {email} sau {controller}, sunt înlocuite automat pe site cu denumirea companiei, IDNO, adresa, telefonul și e-mailul. Păstrați-le exact așa.",
];

export const textSections: TextSection[] = [
  { id: "header", page: every, en: "Header and menu", ro: "Antet și meniu", keys: ["meta", "nav", "ui"], preview: "" },
  { id: "footer", page: every, en: "Footer and social links", ro: "Subsol și rețele sociale", keys: ["footer", "company"], preview: "" },
  { id: "hero", page: home, en: "Top banner (video)", ro: "Banner principal (video)", keys: ["hero"], skip: ["hero.since", "hero.coords"], preview: "" },
  { id: "philosophy", page: home, en: "Philosophy", ro: "Filosofia", keys: ["philosophy"], preview: "#philosophy" },
  { id: "certifications", page: home, en: "Certifications", ro: "Certificări", keys: ["cert"], preview: "#certified" },
  { id: "wines", page: home, en: "Wines and wine pages", ro: "Vinuri și paginile vinurilor", keys: ["winesSection", "wine"], skip: ["wine.style", "wine.prev", "wine.edition", "winesSection.others"], preview: "#wines" },
  { id: "people", page: home, en: "Story and people", ro: "Povestea și oamenii", keys: ["people"], skip: ["people.timeline"], preview: "#people" },
  { id: "land", page: home, en: "Land", ro: "Pământul", keys: ["land"], preview: "#land" },
  { id: "process", page: home, en: "OFRANDA in pictures", ro: "OFRANDA în imagini", keys: ["process"], preview: "#process" },
  { id: "news", page: home, en: "News (home and news pages)", ro: "Noutăți (acasă și paginile de noutăți)", keys: ["news"], skip: ["news.posts"], preview: "/news" },
  { id: "story", page: pages, en: "Our story page", ro: "Pagina Povestea noastră", keys: ["story"], skip: ["story.timeline"], preview: "/our-story" },
  { id: "certPage", page: pages, en: "Certifications page", ro: "Pagina Certificări", keys: ["certPage"], preview: "/certifications" },
  { id: "collection", page: pages, en: "All wines page", ro: "Pagina Toate vinurile", keys: ["collectionPage"], preview: "/wines" },
  { id: "legal", page: pages, en: "Legal information page", ro: "Pagina Informații legale", keys: ["legal.docs.legal-information", "legal.updated"], note: legalNote, preview: "/legal-information" },
  { id: "privacy", page: pages, en: "Privacy policy page", ro: "Pagina Politica de confidențialitate", keys: ["legal.docs.privacy-policy"], note: legalNote, preview: "/privacy-policy" },
  { id: "cookiePolicy", page: pages, en: "Cookie policy page", ro: "Pagina Politica cookie", keys: ["legal.docs.cookie-policy"], note: legalNote, preview: "/cookie-policy" },
  { id: "elabel", page: pages, en: "E-label pages", ro: "Paginile etichetei electronice", keys: ["eLabel"], preview: "" },
  { id: "notFound", page: pages, en: "Page not found (404)", ro: "Pagina negăsită (404)", keys: ["notFound"], preview: "" },
  { id: "gate", page: popups, en: "Age check", ro: "Verificarea vârstei", keys: ["gate"], preview: "" },
  { id: "consent", page: popups, en: "Cookie banner", ro: "Bannerul cookie", keys: ["consent"], skip: ["consent.settings"], preview: "" },
];

export const sectionName = (s: TextSection, i: number) => `${String(i + 1).padStart(2, "0")} · ${s.page[0]} · ${s.en} / ${s.page[1]} · ${s.ro}`;

export const sectionRows = (dict: unknown, section: TextSection) =>
  section.keys.flatMap((key) =>
    flatten(getPath(dict, key), key).filter(([path]) => !(section.skip ?? []).some((s) => path === s || path.startsWith(`${s}.`))),
  );
