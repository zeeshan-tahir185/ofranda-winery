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

type Fallback = { title: { en: string; ro: string }; description: { en: string; ro: string }; image: { en: string; ro: string } };

export const seoFields = (kind: "post" | "wine", fallback: Fallback): Field[] => [
  { name: "seoOverview", type: "ui", admin: { components: { Field: { path: "/cms/admin/SeoOverview#SeoOverview", clientProps: { kind } } } } },
  tx("seoTitle", l(`Google title, up to 60 characters (leave empty to use ${fallback.title.en})`, `Titlu Google, până la 60 de caractere (lăsați gol pentru a folosi ${fallback.title.ro})`)),
  tx(
    "seoDescription",
    l(`Google description, 120–160 characters (leave empty to use ${fallback.description.en})`, `Descriere Google, 120–160 de caractere (lăsați gol pentru a folosi ${fallback.description.ro})`),
    true,
  ),
  {
    name: "shareImage",
    type: "upload",
    relationTo: "media",
    label: l(`Facebook share image, 1200 × 630 px (leave empty to use ${fallback.image.en})`, `Imagine pentru Facebook, 1200 × 630 px (lăsați gol pentru a folosi ${fallback.image.ro})`),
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
