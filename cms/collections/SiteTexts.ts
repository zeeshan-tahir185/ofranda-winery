import type { CollectionConfig, Field, Payload } from "payload";
import en from "../../lib/dict/en";
import ro from "../../lib/dict/ro";
import fr from "../../lib/dict/fr";
import de from "../../lib/dict/de";
import ru from "../../lib/dict/ru";
import { getPath, langs, type TextContent } from "../../lib/textmap";
import { sectionRows, textSections } from "../../lib/text-sections";
import { setTexts } from "../../lib/texts";
import { l } from "../fields";
import { refreshSite } from "../revalidate";

const dicts = { ro, en, fr, de, ru };

type Slot = { name: string; section: string; label: [string, string]; hint: [string, string]; video?: boolean; many?: boolean };

const slots: Slot[] = [
  { name: "heroVideo", section: "hero", video: true, label: ["Video (computer)", "Video (calculator)"], hint: ["MP4 video at the top of the home page.", "Video MP4 în partea de sus a paginii principale."] },
  { name: "heroMobileVideo", section: "hero", video: true, label: ["Video (phone)", "Video (telefon)"], hint: ["MP4 video for phones. If empty, the computer video is used.", "Video MP4 pentru telefoane. Dacă lipsește, se folosește video-ul pentru calculator."] },
  { name: "heroPhoto", section: "hero", label: ["Cover photo", "Fotografie de copertă"], hint: ["Shown while the video loads.", "Afișată cât se încarcă video-ul."] },
  { name: "philosophyPhoto", section: "philosophy", label: ["Background photo", "Fotografie de fundal"], hint: ["Shown on the right of the philosophy and certifications screen.", "Afișată în dreapta ecranului filosofie și certificări."] },
  { name: "slides", section: "people", many: true, label: ["Slideshow photos", "Fotografii slideshow"], hint: ["Photos that change behind this section. Add, remove or drag to reorder.", "Fotografiile care se schimbă în fundalul secțiunii. Adăugați, ștergeți sau trageți pentru a schimba ordinea."] },
  { name: "landVideo", section: "land", video: true, label: ["Video", "Video"], hint: ["If added, the video plays instead of the photo.", "Dacă este adăugat, video-ul rulează în locul fotografiei."] },
  { name: "landPhoto", section: "land", label: ["Background photo", "Fotografie de fundal"], hint: ["Background of the land section.", "Fundalul secțiunii pământ."] },
  { name: "mosaic", section: "process", many: true, label: ["Mosaic photos", "Fotografii mozaic"], hint: ["The first 6 photos are shown, in this order. Drag to reorder.", "Se afișează primele 6 fotografii, în această ordine. Trageți pentru a schimba ordinea."] },
  { name: "storyHero", section: "story", label: ["Top banner photo", "Fotografia din banner"], hint: ["Photo at the top of the Our story page.", "Fotografia din partea de sus a paginii Povestea noastră."] },
  { name: "founderPhoto", section: "story", label: ["Founder photo", "Fotografia fondatorului"], hint: ["Tall photo next to the founder's name and words.", "Fotografia înaltă de lângă numele și cuvintele fondatorului."] },
  { name: "founderPhotoSmall", section: "story", label: ["Photo behind the quote", "Fotografia din spatele citatului"], hint: ["Wide photo shown darkened behind the quote band.", "Fotografie lată, afișată întunecat în spatele citatului."] },
  { name: "certPageHero", section: "certPage", label: ["Top banner photo", "Fotografia din banner"], hint: ["Photo at the top of the certifications page.", "Fotografia din partea de sus a paginii certificări."] },
];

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

const mediaFields: Field[] = slots.map((s) => ({
  name: s.name,
  type: "upload",
  relationTo: "media",
  hasMany: Boolean(s.many),
  label: l(...s.label),
  filterOptions: { mimeType: { contains: s.video ? "video" : "image" } },
  admin: {
    condition: (data) => data?.section === s.section,
    description: l(
      `${s.hint[0]} To put a different photo only here, click ✕ and then Create New. The pencil replaces the photo in every place where it is used.`,
      `${s.hint[1]} Pentru o altă fotografie doar aici, apăsați ✕ și apoi Create New. Creionul înlocuiește fotografia peste tot unde este folosită.`,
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
      await payload.create({ collection: "site-texts", data: { section: s.id, name: `${String(i + 1).padStart(2, "0")} · ${s.en} / ${s.ro}`, order: i + 1, content: {} } });
    }
  } catch {}
};

export const SiteTexts: CollectionConfig = {
  slug: "site-texts",
  labels: { singular: l("Website section", "Secțiune site"), plural: l("Website texts", "Texte site") },
  defaultSort: "order",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "missing", "updatedAt"],
    description: l(
      "Every section of the website with all five languages side by side. Open a section, edit the texts and save. Empty cells are highlighted.",
      "Fiecare secțiune a site-ului cu toate cele cinci limbi una lângă alta. Deschideți o secțiune, editați textele și salvați. Celulele goale sunt evidențiate.",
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
      },
    ],
  },
  fields: [
    { name: "name", type: "text", required: true, label: l("Section", "Secțiune"), admin: { readOnly: true, condition: () => false } },
    { name: "section", type: "text", required: true, unique: true, admin: { hidden: true } },
    { name: "order", type: "number", admin: { hidden: true } },
    { name: "missing", type: "number", defaultValue: 0, label: l("Missing translations", "Traduceri lipsă"), admin: { readOnly: true, condition: () => false } },
    ...socialFields,
    ...mediaFields,
    {
      name: "content",
      type: "json",
      label: l("Texts", "Texte"),
      admin: { components: { Field: "/cms/admin/TextsTable#TextsTable" } },
    },
  ],
};
