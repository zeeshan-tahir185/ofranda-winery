import type { CollectionConfig, Payload } from "payload";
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
    {
      name: "content",
      type: "json",
      label: l("Texts", "Texte"),
      admin: { components: { Field: "/cms/admin/TextsTable#TextsTable" } },
    },
  ],
};
