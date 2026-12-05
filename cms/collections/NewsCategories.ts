import type { CollectionConfig } from "payload";
import { l, tx } from "../fields";
import { refreshSite } from "../revalidate";

export const NewsCategories: CollectionConfig = {
  slug: "news-categories",
  labels: { singular: l("News category", "Categorie noutăți"), plural: l("News categories", "Categorii noutăți") },
  defaultSort: "order",
  admin: {
    group: l("News", "Noutăți"),
    useAsTitle: "listTitle",
    defaultColumns: ["listTitle", "order"],
    description: l(
      "Categories shown on news articles and as filters on the news pages. Lower numbers appear first.",
      "Categoriile afișate pe articole și ca filtre pe paginile de noutăți. Numerele mai mici apar primele.",
    ),
  },
  access: { read: () => true },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const t = (data?.nameText ?? {}) as Record<string, string | undefined>;
        return { ...data, listTitle: t.en || t.ro || data?.listTitle || "—" };
      },
    ],
    afterChange: [() => refreshSite()],
    afterDelete: [() => refreshSite()],
  },
  fields: [
    tx("nameText", l("Name", "Nume")),
    { name: "order", type: "number", defaultValue: 10, label: l("Order", "Ordine"), admin: { width: "50%" } },
    { name: "listTitle", type: "text", admin: { hidden: true } },
  ],
};
