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
        { label: l("Wine › Wine type", "Vin › Tipul vinului"), value: "type" },
        { label: l("Wine › Text above the wine name", "Vin › Textul de deasupra numelui vinului"), value: "badge" },
        { label: l("Home banner › Vinification points", "Banner acasă › Puncte de vinificație"), value: "vinification" },
        { label: l("Page: text › Profile words", "Pagina: text › Cuvinte de profil"), value: "profile" },
        { label: l("Page: serving and food › Food pairing", "Pagina: servire și mâncare › Asociere culinară"), value: "pairing" },
        { label: l("Page: vinification › Vinification › Attribute", "Pagina: vinificație › Vinificație › Atribut"), value: "vinAttr" },
        { label: l("Page: vinification › Vinification › Unit / text after the value", "Pagina: vinificație › Vinificație › Unitate / text după valoare"), value: "vinUnit" },
        { label: l("Page: vinification › Vinification › Or a value in words", "Pagina: vinificație › Vinificație › Sau valoare în cuvinte"), value: "vinValue" },
        { label: l("Page: vinification › Terroir › Attribute", "Pagina: vinificație › Terroir › Atribut"), value: "terroirAttr" },
        { label: l("Page: vinification › Terroir › Unit / text after the value", "Pagina: vinificație › Terroir › Unitate / text după valoare"), value: "terroirUnit" },
        { label: l("Page: vinification › Terroir › Or a value in words", "Pagina: vinificație › Terroir › Sau valoare în cuvinte"), value: "terroirValue" },
        { label: l("Page: serving and food › Serving › Attribute", "Pagina: servire și mâncare › Servire › Atribut"), value: "servingAttr" },
        { label: l("Page: serving and food › Serving › Unit / text after the value", "Pagina: servire și mâncare › Servire › Unitate / text după valoare"), value: "servingUnit" },
        { label: l("Page: serving and food › Serving › Or a value in words", "Pagina: servire și mâncare › Servire › Sau valoare în cuvinte"), value: "servingValue" },
        { label: l("Page: ingredients › Sulphur dioxide › Parameter", "Pagina: ingrediente › Dioxid de sulf › Parametru"), value: "so2Param" },
        { label: l("Page: ingredients › Sulphur dioxide › Unit", "Pagina: ingrediente › Dioxid de sulf › Unitate"), value: "so2Unit" },
        { label: l("Page: ingredients › Nutritional values per 100 ml › Parameter", "Pagina: ingrediente › Valori nutriționale per 100 ml › Parametru"), value: "nutritionParam" },
        { label: l("Page: ingredients › Nutritional values per 100 ml › Unit", "Pagina: ingrediente › Valori nutriționale per 100 ml › Unitate"), value: "nutritionUnit" },
        { label: l("Page: ingredients › Laboratory parameters › Parameter", "Pagina: ingrediente › Parametri de laborator › Parametru"), value: "labParam" },
        { label: l("Page: ingredients › Laboratory parameters › Unit", "Pagina: ingrediente › Parametri de laborator › Unitate"), value: "labUnit" },
      ],
      admin: {
        width: "50%",
        description: l(
          "The tab, section and field of the wine where this word appears. Each list in the wine shows only its own words. A word added with + from a wine is filled in automatically when you save the wine.",
          "Fila, secțiunea și câmpul din vin unde apare acest cuvânt. Fiecare listă din vin arată doar cuvintele ei. Un cuvânt adăugat cu + dintr-un vin se completează automat la salvarea vinului.",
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
