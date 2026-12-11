import type { CollectionConfig } from "payload";
import { hidden, l, lines, seoFields, tx } from "../fields";
import { refreshSite } from "../revalidate";
import { queueMediaUsage } from "../media-usage";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: l("News article", "Articol"), plural: l("News & events", "Noutăți și evenimente") },
  defaultSort: "-date",
  admin: {
    group: l("News", "Noutăți"),
    useAsTitle: "listTitle",
    defaultColumns: ["listTitle", "tag", "date", "hidden"],
    description: l(
      "News articles, newest first. Tick Hidden from the website to keep an article as a draft or a test.",
      "Articolele de noutăți, cele mai noi primele. Bifați Ascuns de pe site pentru a păstra un articol ca ciornă sau test.",
    ),
  },
  access: { read: () => true },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const t = (data?.titleText ?? {}) as Record<string, string | undefined>;
        return { ...data, listTitle: t.en || t.ro || data?.listTitle || "—" };
      },
    ],
    afterChange: [
      ({ req }) => {
        refreshSite();
        queueMediaUsage(req.payload);
      },
    ],
    afterDelete: [
      ({ req }) => {
        refreshSite();
        queueMediaUsage(req.payload);
      },
    ],
  },
  fields: [
    tx("titleText", l("Title (main H1 heading, keep it short and clear)", "Titlu (titlul principal H1, scurt și clar)")),
    { name: "listTitle", type: "text", label: l("Title", "Titlu"), admin: { hidden: true } },
    {
      type: "row",
      fields: [
        { name: "slug", type: "text", required: true, unique: true, index: true, label: l("Link name", "Nume link") },
        {
          name: "tag",
          type: "relationship",
          relationTo: "news-categories",
          required: true,
          label: l("Category", "Categorie"),
          admin: { allowCreate: true },
        },
        {
          name: "category",
          type: "select",
          label: l("Category", "Categorie"),
          admin: { hidden: true },
          options: [
            { label: l("Winery", "Crama"), value: "winery" },
            { label: l("Certification", "Certificare"), value: "certification" },
            { label: l("Events", "Evenimente"), value: "events" },
            { label: l("Press", "Presă"), value: "press" },
          ],
        },
        { name: "date", type: "date", required: true, label: l("Date", "Data"), admin: { date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" } } },
      ],
    },
    { name: "hidden", type: "checkbox", defaultValue: false, label: l("Hidden from the website (draft or test)", "Ascuns de pe site (ciornă sau test)") },
    { name: "image", type: "upload", relationTo: "media", required: true, label: l("Photo", "Fotografie") },
    {
      name: "gallery",
      type: "upload",
      relationTo: "media",
      hasMany: true,
      label: l("More banner photos (with two or more photos the banner becomes a slider with arrows and a counter)", "Alte fotografii pentru banner (cu două sau mai multe fotografii bannerul devine o galerie cu săgeți și numărul fotografiilor)"),
    },
    tx("introText", l("Short text", "Text scurt"), true),
    tx(
      "bodyText",
      l(
        "Article text (leave an empty line between paragraphs; start a line with ## for a heading or ### for a subheading, the title above is the main H1 heading)",
        "Textul articolului (lăsați un rând gol între paragrafe; începeți un rând cu ## pentru un subtitlu sau ### pentru un subtitlu mai mic, titlul de sus este titlul principal H1)",
      ),
      true,
    ),
    {
      type: "collapsible",
      label: l("SEO (Google and Facebook)", "SEO (Google și Facebook)"),
      admin: {
        initCollapsed: true,
        description: l(
          "What Google and Facebook (Open Graph tags) show for this article. Title: up to 60 characters. Description: 120–160 characters. Leave empty to use the title and the short text.",
          "Ce afișează Google și Facebook (etichetele Open Graph) pentru acest articol. Titlu: până la 60 de caractere. Descriere: 120–160 de caractere. Lăsați gol pentru a folosi titlul și textul scurt.",
        ),
      },
      fields: seoFields({ en: "Leave empty to use the article photo.", ro: "Lăsați gol pentru a folosi fotografia articolului." }),
    },
    hidden({ name: "title", type: "text", localized: true }),
    hidden({ name: "text", type: "textarea", localized: true }),
    hidden(lines("body", l("Paragraphs", "Paragrafe"))),
  ],
};
