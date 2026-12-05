import type { CollectionConfig, Field } from "payload";
import { l, langCodes } from "../fields";
import { refreshSite } from "../revalidate";

export const Terms: CollectionConfig = {
  slug: "terms",
  labels: { singular: l("Term", "Termen"), plural: l("Dictionary", "Dicționar") },
  defaultSort: "title",
  admin: {
    group: l("Wines", "Vinuri"),
    useAsTitle: "title",
    defaultColumns: ["ro", "en", "fr", "de", "ru", "group", "missing"],
    listSearchableFields: ["ro", "en", "fr", "de", "ru"],
    description: l(
      "Every attribute, laboratory parameter, unit and value word is translated here once and reused by all wines. Filter by Missing translations greater than 0 to find gaps.",
      "Fiecare atribut, parametru de laborator, unitate de măsură și valoare în cuvinte se traduce aici o singură dată și este folosit de toate vinurile. Filtrați după Traduceri lipsă mai mare ca 0 pentru a găsi golurile.",
    ),
    pagination: { defaultLimit: 100 },
  },
  access: { read: () => true },
  hooks: {
    beforeChange: [
      ({ data }) => {
        const values = langCodes.map((code) => String(data?.[code] ?? "").trim());
        return {
          ...data,
          title: [data?.en, data?.ro].filter(Boolean).join(" · ") || "—",
          missing: values.filter((v) => !v).length,
        };
      },
    ],
    afterChange: [() => refreshSite()],
    afterDelete: [() => refreshSite()],
  },
  fields: [
    {
      name: "group",
      type: "select",
      required: true,
      defaultValue: "label",
      label: l("Type", "Tip"),
      options: [
        { label: l("Attribute or parameter name", "Denumire atribut sau parametru"), value: "label" },
        { label: l("Measurement unit", "Unitate de măsură"), value: "unit" },
        { label: l("Value in words", "Valoare în cuvinte"), value: "value" },
      ],
      admin: { width: "50%" },
    },
    {
      type: "row",
      admin: { className: "ms-group" },
      fields: langCodes.map((code) => ({
        name: code,
        type: "text",
        required: code === "en",
        label: code.toUpperCase(),
        admin: { width: "20%", placeholder: "—" },
      })) as Field[],
    },
    { name: "title", type: "text", admin: { hidden: true } },
    { name: "missing", type: "number", defaultValue: 0, label: l("Missing translations", "Traduceri lipsă"), admin: { readOnly: true, condition: () => false } },
  ],
};
