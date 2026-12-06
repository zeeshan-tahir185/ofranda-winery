import type { CollectionConfig } from "payload";
import { l, tx } from "../fields";
import { refreshSite } from "../revalidate";
import { queueMediaUsage } from "../media-usage";

export const People: CollectionConfig = {
  slug: "people",
  labels: { singular: l("Person", "Persoană"), plural: l("Our people (story page)", "Oamenii noștri (pagina povestea)") },
  defaultSort: "order",
  admin: {
    group: l("Website pages", "Paginile site-ului"),
    useAsTitle: "name",
    defaultColumns: ["name", "order"],
    description: l(
      "People shown on the Our story page, under the founder's words. Lower numbers appear first.",
      "Persoanele afișate pe pagina Povestea noastră, sub cuvintele fondatorului. Numerele mai mici apar primele.",
    ),
  },
  access: { read: () => true },
  hooks: {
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
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, label: l("Name in the admin list", "Numele în lista din admin"), admin: { width: "60%" } },
        { name: "order", type: "number", defaultValue: 1, label: l("Order", "Ordine"), admin: { width: "40%" } },
      ],
    },
    tx("nameText", l("Name or title shown on the website", "Numele sau titlul afișat pe site")),
    {
      name: "showName",
      type: "checkbox",
      defaultValue: true,
      label: l("Show the name on the website", "Afișați numele pe site"),
    },
    { name: "photo", type: "upload", relationTo: "media", required: true, label: l("Photo", "Fotografie") },
    tx("roleText", l("Role", "Rol")),
    tx("quoteText", l("Quote", "Citat"), true),
  ],
};
