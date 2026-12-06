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
    defaultColumns: ["ro", "en", "fr", "de", "ru", "group"],
    listSearchableFields: ["ro", "en", "fr", "de", "ru"],
    description: l(
      "Every wine type, vinification point, profile word, food pairing, attribute, unit and value word is translated here once and reused by all wines. Use Filters → Where it is used to see one kind only.",
      "Fiecare tip de vin, punct de vinificație, cuvânt de profil, asociere culinară, atribut, unitate și valoare în cuvinte se traduce aici o singură dată și este folosit de toate vinurile. Folosiți Filtre → Unde este folosit pentru a vedea un singur tip.",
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
      label: l("Where it is used", "Unde este folosit"),
      options: [
        { label: l("Wine type", "Tipul vinului"), value: "type" },
        { label: l("Vinification point (home page banner)", "Punct de vinificație (bannerul paginii principale)"), value: "vinification" },
        { label: l("Profile word (wine page)", "Cuvânt de profil (pagina vinului)"), value: "profile" },
        { label: l("Food pairing (wine page)", "Asociere culinară (pagina vinului)"), value: "pairing" },
        { label: l("Attribute or parameter name", "Denumire atribut sau parametru"), value: "label" },
        { label: l("Measurement unit", "Unitate de măsură"), value: "unit" },
        { label: l("Value in words (tables)", "Valoare în cuvinte (tabele)"), value: "value" },
      ],
      admin: {
        width: "50%",
        description: l(
          "Each list in the wine admin shows only the words of its own kind. When you add a word with + from a wine, this is filled in automatically when you save the wine.",
          "Fiecare listă din administrarea vinului arată doar cuvintele de tipul ei. Când adăugați un cuvânt cu + dintr-un vin, acesta se completează automat la salvarea vinului.",
        ),
      },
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
