import type { Payload } from "payload";
import { textSections } from "../lib/text-sections";
import { slots } from "./slots";

export const mediaAreas = [
  { value: "home", en: "Home page", ro: "Pagina principală" },
  { value: "story", en: "Our story page", ro: "Pagina Povestea noastră" },
  { value: "certifications", en: "Certifications page", ro: "Pagina Certificări" },
  { value: "wines", en: "Wines", ro: "Vinuri" },
  { value: "news", en: "News", ro: "Noutăți" },
  { value: "unused", en: "Not used on the website", ro: "Nefolosită pe site" },
] as const;

const sectionArea: Record<string, string> = { story: "story", certPage: "certifications" };

type Use = { area: string; label: string };
type Doc = Record<string, unknown> & { id: number | string };

const idOf = (v: unknown) => (v && typeof v === "object" ? (v as { id?: unknown }).id : v);

export const refreshMediaUsage = async (payload: Payload) => {
  const all = async (collection: "site-texts" | "wines" | "posts" | "people" | "media") =>
    (await payload.find({ collection, limit: 0, pagination: false, depth: 0, overrideAccess: true })).docs as unknown as Doc[];
  const [texts, wines, posts, people, media] = await Promise.all([all("site-texts"), all("wines"), all("posts"), all("people"), all("media")]);
  const uses = new Map<string, Use[]>();
  const add = (id: unknown, use: Use) => {
    if (id === null || id === undefined || id === "") return;
    const key = String(id);
    uses.set(key, [...(uses.get(key) ?? []), use]);
  };

  for (const doc of texts) {
    const section = textSections.find((s) => s.id === doc.section);
    if (!section) continue;
    const area = sectionArea[section.id] ?? "home";
    const other = section.page[0] === "Other pages";
    const whereEn = other ? section.en.replace(/ page$/, "") : section.en;
    const whereRo = other ? section.ro.replace(/^Pagina /, "") : section.ro;
    for (const slot of slots.filter((s) => s.section === section.id)) {
      const value = doc[slot.name];
      const one = (lang: 0 | 1, n?: number) => `${slot.label[lang].replace(/photos$/, "photo").replace(/Fotografii (\S+)$/, "Fotografie $1")}${n ? ` ${n}` : ""}`;
      if (Array.isArray(value)) value.forEach((v, i) => add(idOf(v), { area, label: `${whereEn} · ${one(0, i + 1)} / ${whereRo} · ${one(1, i + 1)}` }));
      else add(idOf(value), { area, label: `${whereEn} · ${one(0)} / ${whereRo} · ${one(1)}` });
    }
  }
  for (const w of wines) add(idOf(w.image), { area: "wines", label: `${w.name} · bottle photo / ${w.name} · fotografia sticlei` });
  for (const w of wines) add(idOf(w.shareImage), { area: "wines", label: `${w.name} · share image / ${w.name} · imaginea la distribuire` });
  for (const p of posts) {
    const title = String(p.listTitle ?? p.slug ?? "");
    add(idOf(p.shareImage), { area: "news", label: `${title} · share image / imaginea la distribuire` });
    add(idOf(p.image), { area: "news", label: `${title} · main photo / fotografia principală` });
    for (const [i, g] of ((p.gallery as unknown[]) ?? []).entries()) add(idOf(g), { area: "news", label: `${title} · more photos ${i + 1} / alte fotografii ${i + 1}` });
  }
  for (const p of people) add(idOf(p.photo), { area: "story", label: `People · ${p.name} / Oamenii · ${p.name}` });

  for (const m of media) {
    const list = uses.get(String(m.id)) ?? [];
    const usedIn = list.length ? list.map((u) => u.label).join("\n") : "Not used on the website / Nefolosită pe site";
    const area = list[0]?.area ?? "unused";
    if (m.usedIn === usedIn && m.area === area) continue;
    await payload.update({ collection: "media", id: m.id, data: { usedIn, area }, overrideAccess: true, context: { usageOnly: true } });
  }
};

const g = globalThis as typeof globalThis & { __ofrandaUsage?: ReturnType<typeof setTimeout> };

export const queueMediaUsage = (payload: Payload) => {
  if (g.__ofrandaUsage) clearTimeout(g.__ofrandaUsage);
  g.__ofrandaUsage = setTimeout(() => {
    g.__ofrandaUsage = undefined;
    refreshMediaUsage(payload).catch(() => {});
  }, 1500);
};
