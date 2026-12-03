import type { CollectionConfig } from "payload";
import { l } from "../fields";
import { refreshSite } from "../revalidate";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: l("Image", "Imagine"), plural: l("Images", "Imagini") },
  access: { read: () => true },
  hooks: {
    afterChange: [() => refreshSite()],
    afterDelete: [() => refreshSite()],
  },
  upload: {
    staticDir: "uploads",
    mimeTypes: ["image/*", "video/mp4"],
    resizeOptions: { width: 2560, height: 2560, fit: "inside", withoutEnlargement: true },
  },
  fields: [{ name: "alt", type: "text", localized: true, label: l("Description", "Descriere") }],
};
