import type { Field } from "payload";

export const l = (en: string, ro: string) => ({ en, ro });

export const pairs = (name: string, label: { en: string; ro: string }): Field => ({
  name,
  type: "array",
  label,
  localized: true,
  labels: { singular: l("Row", "Rând"), plural: l("Rows", "Rânduri") },
  admin: { initCollapsed: false },
  fields: [
    {
      type: "row",
      fields: [
        { name: "label", type: "text", required: true, label: l("Label", "Etichetă"), admin: { width: "45%" } },
        { name: "value", type: "text", label: l("Value", "Valoare"), admin: { width: "55%" } },
      ],
    },
  ],
});

export const lines = (name: string, label: { en: string; ro: string }): Field => ({
  name,
  type: "array",
  label,
  localized: true,
  labels: { singular: l("Line", "Linie"), plural: l("Lines", "Linii") },
  fields: [{ name: "text", type: "text", required: true, label: l("Text", "Text") }],
});

export const hidden = (field: Field): Field => ({ ...field, admin: { ...("admin" in field ? field.admin : {}), hidden: true } }) as Field;

export const langCodes = ["ro", "en", "fr", "de", "ru"] as const;

export const tx = (name: string, label: { en: string; ro: string }, textarea = false): Field => ({
  name,
  type: "group",
  label,
  admin: { className: "ms-group" },
  fields: [
    {
      type: "row",
      fields: langCodes.map((code) => ({
        name: code,
        type: textarea ? "textarea" : "text",
        label: code.toUpperCase(),
        admin: { width: "20%", placeholder: "—" },
      })) as Field[],
    },
  ],
});

export const seoFields = (auto: { en: string; ro: string }): Field[] => [
  tx("seoTitle", l("Google and Facebook title", "Titlu Google și Facebook")),
  tx("seoDescription", l("Google and Facebook description", "Descriere Google și Facebook"), true),
  {
    name: "shareImage",
    type: "upload",
    relationTo: "media",
    label: l("Share image (Facebook, social networks)", "Imaginea la distribuire (Facebook, rețele sociale)"),
    admin: { description: l(`1200 × 630 px. ${auto.en}`, `1200 × 630 px. ${auto.ro}`) },
  },
];

type TermOpts = { hasMany?: boolean; required?: boolean; width?: string };

export const term = (name: string, label: { en: string; ro: string }, group: string, opts: TermOpts = {}): Field =>
  ({
    name,
    type: "relationship",
    relationTo: "terms",
    hasMany: Boolean(opts.hasMany),
    required: Boolean(opts.required),
    label,
    filterOptions: { or: [{ group: { equals: group } }, { group: { exists: false } }] },
    admin: { allowCreate: true, ...(opts.width ? { width: opts.width } : {}) },
  }) as Field;

export const specRows = (name: string, label: { en: string; ro: string }, groups: string): Field => ({
  name,
  type: "array",
  label,
  labels: { singular: l("Row", "Rând"), plural: l("Rows", "Rânduri") },
  admin: { initCollapsed: false },
  fields: [
    {
      type: "row",
      fields: [
        term("attribute", l("Attribute", "Atribut"), `${groups}Attr`, { required: true, width: "30%" }),
        { name: "value", type: "text", label: l("Value (numbers)", "Valoare (cifre)"), admin: { width: "16%" } },
        term("unit", l("Unit / text after the value", "Unitate / text după valoare"), `${groups}Unit`, { width: "27%" }),
        term("word", l("Or a value in words", "Sau valoare în cuvinte"), `${groups}Value`, { width: "27%" }),
      ],
    },
  ],
});

export const measureRows = (name: string, label: { en: string; ro: string }, groups: string, second = false): Field => ({
  name,
  type: "array",
  label,
  labels: { singular: l("Row", "Rând"), plural: l("Rows", "Rânduri") },
  admin: { initCollapsed: false },
  fields: [
    {
      type: "row",
      fields: [
        term("parameter", l("Parameter", "Parametru"), `${groups}Param`, { required: true, width: second ? "28%" : "36%" }),
        { name: "value", type: "text", label: l("Value", "Valoare"), admin: { width: second ? "12%" : "18%" } },
        { name: "uncertainty", type: "text", label: l("± Uncertainty", "± Incertitudine"), admin: { width: second ? "12%" : "18%" } },
        term("unit", l("Unit", "Unitate"), `${groups}Unit`, { width: second ? "16%" : "28%" }),
        ...(second
          ? [
              { name: "value2", type: "text", label: l("Second value", "A doua valoare"), admin: { width: "14%" } } as Field,
              term("unit2", l("Second unit", "A doua unitate"), `${groups}Unit`, { width: "18%" }),
            ]
          : []),
      ],
    },
  ],
});
