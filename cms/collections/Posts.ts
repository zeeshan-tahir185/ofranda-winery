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
    {
      type: "tabs",
      tabs: [
        {
          label: l("Article", "Articol"),
          fields: [
            tx("titleText", l("Title, the big heading of the article (H1)", "Titlu, titlul mare al articolului (H1)")),
            { name: "listTitle", type: "text", label: l("Title", "Titlu"), admin: { hidden: true } },
            tx("introText", l("Short text, shown under the title and in the news list", "Text scurt, apare sub titlu și în lista de noutăți"), true),
            tx(
              "bodyText",
              l(
                "Article text. Leave an empty line between paragraphs. A line starting with ## is a subheading (H2), with ### a smaller subheading (H3).",
                "Textul articolului. Lăsați un rând gol între paragrafe. Un rând care începe cu ## este un subtitlu (H2), cu ### un subtitlu mai mic (H3).",
              ),
              true,
            ),
            { name: "image", type: "upload", relationTo: "media", required: true, label: l("Main photo (banner and news list)", "Fotografia principală (banner și lista de noutăți)") },
            {
              name: "gallery",
              type: "upload",
              relationTo: "media",
              hasMany: true,
              label: l("More banner photos (with two or more, the banner becomes a slider)", "Alte fotografii pentru banner (cu două sau mai multe, bannerul devine o galerie)"),
            },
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
          ],
        },
        {
          label: l("SEO (Google and Facebook)", "SEO (Google și Facebook)"),
          fields: seoFields("post", {
            title: l("the article title", "titlul articolului"),
            description: l("the short text", "textul scurt"),
            image: l("the main photo", "fotografia principală"),
          }),
        },
      ],
    },
    hidden({ name: "title", type: "text", localized: true }),
    hidden({ name: "text", type: "textarea", localized: true }),
    hidden(lines("body", l("Paragraphs", "Paragrafe"))),
  ],
};
