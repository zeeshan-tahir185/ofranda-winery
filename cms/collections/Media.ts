import type { CollectionConfig } from "payload";
import { l, tx } from "../fields";
import { refreshSite } from "../revalidate";
import { mediaAreas, queueMediaUsage } from "../media-usage";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: l("Image or video", "Imagine sau video"), plural: l("All images and videos", "Toate imaginile și video") },
  defaultSort: "area",
  admin: {
    group: l("Images and videos", "Imagini și video"),
    useAsTitle: "filename",
    defaultColumns: ["filename", "area", "usedIn", "updatedAt"],
    listSearchableFields: ["filename", "usedIn"],
    description: l(
      "Every image and video of the website. The columns show the page and the exact place where each one is used. Use Filters → Section to see one page only. To change a photo on the website, open that page section in Website pages and replace it there.",
      "Toate imaginile și video-urile site-ului. Coloanele arată pagina și locul exact unde este folosită fiecare. Folosiți Filtre → Secțiune pentru a vedea o singură pagină. Pentru a schimba o fotografie pe site, deschideți secțiunea paginii în Paginile site-ului și înlocuiți-o acolo.",
    ),
    pagination: { defaultLimit: 50 },
  },
  access: { read: () => true },
  hooks: {
    afterChange: [
      ({ context, req, operation }) => {
        if (context?.usageOnly) return;
        refreshSite();
        if (operation === "create") queueMediaUsage(req.payload);
      },
    ],
    afterDelete: [
      ({ req }) => {
        refreshSite();
        queueMediaUsage(req.payload);
      },
    ],
  },
  upload: {
    staticDir: "uploads",
    mimeTypes: ["image/*", "video/mp4"],
    resizeOptions: { width: 2560, height: 2560, fit: "inside", withoutEnlargement: true },
    adminThumbnail: ({ doc }) => {
      const d = doc as { url?: string; mimeType?: string };
      if (!d.url || !d.mimeType?.startsWith("image/")) return false;
      const path = d.url.replace(/^https?:\/\/[^/]+/, "");
      return `/_next/image?url=${encodeURIComponent(path)}&w=256&q=75`;
    },
  },
  fields: [
    {
      name: "area",
      type: "select",
      defaultValue: "unused",
      label: l("Section", "Secțiune"),
      options: mediaAreas.map((a) => ({ value: a.value, label: { en: a.en, ro: a.ro } })),
      admin: { readOnly: true, position: "sidebar", description: l("Filled in automatically.", "Completat automat.") },
    },
    {
      name: "usedIn",
      type: "textarea",
      defaultValue: "Not used on the website / Nefolosită pe site",
      label: l("Used on", "Folosită în"),
      admin: { readOnly: true, position: "sidebar", description: l("Where this file appears on the website. Updated automatically.", "Unde apare acest fișier pe site. Actualizat automat.") },
    },
    tx(
      "altText",
      l(
        "Alt text: a short description of what the photo shows, for Google and screen readers (leave empty to use the article title or wine name)",
        "Text alternativ (alt): o scurtă descriere a ceea ce arată fotografia, pentru Google și cititoarele de ecran (lăsați gol pentru a folosi titlul articolului sau numele vinului)",
      ),
    ),
    { name: "alt", type: "text", localized: true, label: l("Description", "Descriere"), admin: { hidden: true } },
  ],
};
