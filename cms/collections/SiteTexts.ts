import type { CollectionConfig, Field, Payload } from "payload";
import en from "../../lib/dict/en";
import ro from "../../lib/dict/ro";
import fr from "../../lib/dict/fr";
import de from "../../lib/dict/de";
import ru from "../../lib/dict/ru";
import { getPath, langs, type TextContent } from "../../lib/textmap";
import { sectionName, sectionRows, textSections } from "../../lib/text-sections";
import { setTexts } from "../../lib/texts";
import { l, tx } from "../fields";
import { refreshSite } from "../revalidate";
import { slots } from "../slots";
import { queueMediaUsage } from "../media-usage";

const dicts = { ro, en, fr, de, ru };

const socialFields: Field[] = [
  ["instagramUrl", "Instagram"],
  ["facebookUrl", "Facebook"],
  ["youtubeUrl", "YouTube"],
  ["tiktokUrl", "TikTok"],
].map(([name, label]) => ({
  name,
  type: "text",
  label: `${label} link`,
  admin: {
    condition: (data) => data?.section === "footer",
    placeholder: "https://",
    description: l("Leave empty to hide this icon.", "Lăsați gol pentru a ascunde această pictogramă."),
  },
})) as Field[];

export const timelineSections = ["people", "story"];

const timelineField: Field = {
  name: "timelineItems",
  type: "array",
  label: l("Timeline (years)", "Cronologie (ani)"),
  labels: { singular: l("Year", "An"), plural: l("Years", "Ani") },
  admin: {
    condition: (data) => timelineSections.includes(String(data?.section)),
    initCollapsed: true,
    components: { RowLabel: "/cms/admin/TimelineRow#TimelineRow" },
    description: l(
      "The years of the timeline, in the order they appear on the website. Use Add Year to add one, drag a row to change its place, or open the ⋯ menu of a row to delete it or add a year right after it.",
      "Anii din cronologie, în ordinea în care apar pe site. Apăsați Adăugați An pentru unul nou, trageți un rând pentru a-i schimba locul sau deschideți meniul ⋯ al rândului pentru a-l șterge sau pentru a adăuga un an imediat după el.",
    ),
  },
  fields: [
    { name: "year", type: "text", required: true, label: l("Year", "Anul"), admin: { width: "30%" } },
    tx("text", l("Text", "Text"), true),
  ],
};

const mediaFields: Field[] = slots.map((s) => ({
  name: s.name,
  type: "upload",
  relationTo: "media",
  hasMany: Boolean(s.many),
  label: l(...s.label),
  filterOptions: { mimeType: { contains: s.video ? "video" : "image" } },
  admin: {
    condition: (data) => data?.section === s.section,
    description: s.video
      ? l(
          `${s.hint[0]} To put a different video, click ✕ and then Create New. To remove the video, click ✕ and press Save.`,
          `${s.hint[1]} Pentru alt video, apăsați ✕ și apoi Creați unul nou. Pentru a șterge video-ul, apăsați ✕ și apoi Salvează.`,
        )
      : l(
          `${s.hint[0]} To put a different photo only here, click ✕ and then Create New. The pencil replaces the photo in every place where it is used.`,
          `${s.hint[1]} Pentru o altă fotografie doar aici, apăsați ✕ și apoi Creați unul nou. Creionul înlocuiește fotografia peste tot unde este folosită.`,
        ),
  },
})) as Field[];


export const countMissing = (sectionId: string, content: TextContent) => {
  const section = textSections.find((s) => s.id === sectionId);
  if (!section) return 0;
  let missing = 0;
  for (const [path] of sectionRows(en, section)) {
    for (const lang of langs) {
      const saved = content?.[path]?.[lang];
      const value = typeof saved === "string" ? saved : getPath(dicts[lang], path);
      if (typeof value !== "string" || !value.trim()) missing++;
    }
  }
  return missing;
};

export const ensureTextSections = async (payload: Payload) => {
  try {
    const found = await payload.find({ collection: "site-texts", limit: 100, depth: 0, pagination: false });
    const have = new Set(found.docs.map((d) => (d as { section?: string }).section));
    for (const [i, s] of textSections.entries()) {
      if (have.has(s.id)) continue;
      await payload.create({ collection: "site-texts", data: { section: s.id, name: sectionName(s, i), order: i + 1, content: {} } });
    }
  } catch {}
};

export const SiteTexts: CollectionConfig = {
  slug: "site-texts",
  labels: { singular: l("Page section", "Secțiune pagină"), plural: l("Pages: texts and photos", "Pagini: texte și fotografii") },
  defaultSort: "order",
  admin: {
    group: l("Website pages", "Paginile site-ului"),
    useAsTitle: "name",
    defaultColumns: ["name", "missing", "updatedAt"],
    description: l(
      "Every part of every page, in the order you see it on the website. Open a section to change its texts (all five languages side by side) and its photos, then press Save. Empty cells are highlighted.",
      "Fiecare parte a fiecărei pagini, în ordinea în care apare pe site. Deschideți o secțiune pentru a schimba textele (toate cele cinci limbi una lângă alta) și fotografiile, apoi apăsați Salvează. Celulele goale sunt evidențiate.",
    ),
    pagination: { defaultLimit: 50 },
  },
  access: { create: () => false, delete: () => false },
  hooks: {
    beforeChange: [({ data, originalDoc }) => ({ ...data, missing: countMissing(String(data?.section ?? originalDoc?.section ?? ""), (data?.content ?? {}) as TextContent) })],
    afterChange: [
      async ({ req }) => {
        const all = await req.payload.find({ collection: "site-texts", limit: 100, depth: 0, pagination: false, req });
        setTexts(all.docs as { content?: unknown }[]);
        refreshSite();
        queueMediaUsage(req.payload);
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true, label: l("Section", "Secțiune"), admin: { readOnly: true, condition: () => false } },
    { name: "section", type: "text", required: true, unique: true, admin: { hidden: true } },
    { name: "order", type: "number", admin: { hidden: true } },
    { name: "missing", type: "number", defaultValue: 0, label: l("Missing translations", "Traduceri lipsă"), admin: { readOnly: true, condition: () => false } },
    ...socialFields,
    timelineField,
    ...mediaFields,
    {
      name: "content",
      type: "json",
      label: l("Texts", "Texte"),
      admin: { components: { Field: "/cms/admin/TextsTable#TextsTable" } },
    },
  ],
};
