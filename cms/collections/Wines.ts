import type { CollectionConfig, Field } from "payload";
import { hidden, l, lines, measureRows, pairs, specRows, term, tx } from "../fields";
import { refreshSite } from "../revalidate";
import { queueMediaUsage } from "../media-usage";

export const Wines: CollectionConfig = {
  slug: "wines",
  labels: { singular: l("Wine", "Vin"), plural: l("Wines", "Vinuri") },
  defaultSort: "order",
  admin: {
    group: l("Wines", "Vinuri"),
    useAsTitle: "name",
    defaultColumns: ["name", "vintage", "pageLive", "order"],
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
      type: "tabs",
      tabs: [
        {
          label: l("Wine", "Vin"),
          fields: [
            { name: "preview", type: "ui", admin: { components: { Field: "/cms/admin/WinePreview#WinePreview" } } },
            {
              type: "row",
              fields: [
                { name: "name", type: "text", required: true, label: l("Name", "Denumire"), admin: { width: "40%" } },
                {
                  name: "slug",
                  type: "text",
                  required: true,
                  unique: true,
                  index: true,
                  label: l("Link name (used in the QR code)", "Nume link (folosit în codul QR)"),
                  admin: { width: "35%" },
                },
                { name: "vintage", type: "text", required: true, label: l("Vintage", "Anul recoltei"), admin: { width: "25%" } },
              ],
            },
            { name: "grapes", type: "text", required: true, label: l("Grape varieties", "Soiuri de struguri") },
            {
              type: "row",
              fields: [
                { name: "image", type: "upload", relationTo: "media", required: true, label: l("Bottle photo (transparent PNG)", "Fotografia sticlei (PNG transparent)"), admin: { width: "50%" } },
                { name: "tint", type: "text", defaultValue: "#2a1719", label: l("Background colour", "Culoarea fundalului"), admin: { width: "25%" } },
                { name: "order", type: "number", defaultValue: 1, label: l("Order", "Ordine"), admin: { width: "25%" } },
              ],
            },
            {
              type: "row",
              fields: [
                { name: "organic", type: "checkbox", label: l("Organic (green leaf)", "Ecologic (frunza verde)") },
                { name: "biodynamic", type: "checkbox", label: l("Biodynamic (BIODYVIN logo)", "Biodinamic (logo BIODYVIN)") },
                { name: "limited", type: "checkbox", label: l("First bottling · Limited edition", "Prima îmbuteliere · Colecție limitată") },
                { name: "pageLive", type: "checkbox", label: l("Dedicated wine page is live", "Pagina dedicată este publicată") },
              ],
            },
            {
              name: "formats",
              type: "array",
              required: true,
              minRows: 1,
              label: l("Bottle formats", "Formate de sticlă"),
              labels: { singular: l("Format", "Format"), plural: l("Formats", "Formate") },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "litres", type: "number", required: true, label: l("Litres", "Litri") },
                    { name: "alcohol", type: "number", required: true, label: l("Alcohol % vol.", "Alcool % vol.") },
                    { name: "bottles", type: "number", required: true, label: l("Bottles produced", "Sticle produse") },
                    { name: "lot", type: "text", required: true, label: l("Lot", "Lot") },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: l("Main page banner", "Banner pagina principală"),
          fields: [
            tx("bannerText", l("Text", "Text"), true),
            term("noteTerms", l("Vinification points (from the dictionary)", "Puncte vinificație (din dicționar)"), "value", { hasMany: true }),
            hidden({ name: "summary", type: "textarea", localized: true }),
            hidden(lines("notes", l("Vinification points", "Puncte vinificație"))),
          ],
        },
        {
          label: l("Wine page", "Pagina vinului"),
          fields: [
            tx("introText", l("Intro text", "Text introductiv"), true),
            tx("vintageText", l("Vintage note", "Despre recoltă"), true),
            {
              type: "collapsible",
              label: l("Character", "Caracter"),
              fields: [
                tx("segmentText", l("Collection", "Colecție")),
                term("profileTerms", l("Profile words", "Profil"), "value", { hasMany: true }),
                tx("bodyText", l("Body", "Corpolență")),
                {
                  name: "body",
                  type: "select",
                  label: l("Body level", "Nivel corpolență"),
                  options: [
                    { label: l("Light", "Ușor"), value: "1" },
                    { label: l("Medium", "Mediu"), value: "2" },
                    { label: l("Full", "Corpulent"), value: "3" },
                  ],
                },
              ],
            },
            {
              type: "collapsible",
              label: l("Ageing potential and dates", "Potențial de maturare și date"),
              admin: { description: l("Leave the years empty to hide the drinking window on the page.", "Lăsați anii goi pentru a ascunde perioada de consum de pe pagină.") },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "ageingFrom", type: "number", label: l("Drinking window from (year)", "Perioada optimă de consum de la (an)") },
                    { name: "ageingTo", type: "number", label: l("Drinking window to (year)", "Perioada optimă de consum până la (an)") },
                    { name: "bottled", type: "date", label: l("Bottling date", "Data îmbutelierii"), admin: { date: { pickerAppearance: "dayOnly" } } },
                  ],
                },
              ],
            },
            specRows("vinificationRows", l("Vinification", "Vinificație")),
            specRows("terroirRows", l("Terroir", "Terroir")),
            specRows("servingRows", l("Serving", "Servire")),
            term("pairingTerms", l("Food pairing", "Asociere culinară"), "value", { hasMany: true }),
            {
              type: "collapsible",
              label: l("Ingredients & nutrition", "Ingrediente și valori nutriționale"),
              fields: [
                tx("ingredientsText", l("Ingredients", "Ingrediente")),
                { ...measureRows("so2Rows", l("Sulphur dioxide", "Dioxid de sulf")), maxRows: 1 } as Field,
                measureRows("nutritionRows", l("Nutritional values per 100 ml", "Valori nutriționale per 100 ml"), true),
              ],
            },
            measureRows("labRows", l("Laboratory parameters", "Parametri de laborator")),
            hidden({ name: "pageSummary", type: "textarea", localized: true }),
            hidden({ name: "vintageNote", type: "textarea", localized: true }),
            hidden({ name: "style", type: "text", localized: true }),
            hidden({ name: "segment", type: "text", localized: true }),
            hidden({ name: "bodyLabel", type: "text", localized: true }),
            hidden(lines("profile", l("Profile words", "Profil"))),
            hidden(pairs("vinification", l("Vinification", "Vinificație"))),
            hidden(pairs("terroir", l("Terroir", "Terroir"))),
            hidden(pairs("characteristics", l("Characteristics", "Caracteristici"))),
            hidden(pairs("certification", l("Certification", "Certificare"))),
            hidden(pairs("serving", l("Serving", "Servire"))),
            hidden(lines("pairing", l("Food pairing", "Asociere culinară"))),
            hidden({ name: "ingredients", type: "text", localized: true }),
            hidden({ name: "so2Label", type: "text", localized: true }),
            hidden({ name: "so2Value", type: "text", localized: true }),
            hidden(pairs("nutrition", l("Nutritional values per 100 ml", "Valori nutriționale per 100 ml"))),
            hidden(pairs("analytics", l("Laboratory parameters", "Parametri de laborator"))),
            hidden(lines("producer", l("Producer address", "Adresa producătorului"))),
            hidden(pairs("bottling", l("Bottling", "Îmbuteliere"))),
          ],
        },
        {
          label: l("SEO (Google)", "SEO (Google)"),
          description: l(
            "What Google shows for this wine page. Title: up to 60 characters. Description: 120–160 characters. Leave empty to use the wine name and a shortened intro text.",
            "Ce afișează Google pentru pagina acestui vin. Titlu: până la 60 de caractere. Descriere: 120–160 de caractere. Lăsați gol pentru a folosi numele vinului și textul introductiv scurtat.",
          ),
          fields: [tx("seoTitle", l("Google title", "Titlu Google")), tx("seoDescription", l("Google description", "Descriere Google"), true)],
        },
        {
          label: l("E-label", "Etichetă electronică"),
          description: l(
            "EU e-labels for the QR codes on the bottles. Add one e-label per lot: each has its own barcode and its own link, ofranda.com/<language>/e-label/<link name>/<lot>, for example /ro/e-label/cabernet-sauvignon/l003. Volume, bottles and alcohol come from the bottle format with the same lot, the nutrition table from the Wine page tab. The short link ofranda.com/<language>/e-label/<link name> opens E-label 1.",
            "Etichete electronice UE pentru codurile QR de pe sticle. Adăugați câte o etichetă pentru fiecare lot: fiecare are propriul cod de bare și propriul link, ofranda.com/<limbă>/e-label/<nume link>/<lot>, de exemplu /ro/e-label/cabernet-sauvignon/l003. Volumul, numărul de sticle și alcoolul sunt preluate din formatul de sticlă cu același lot, iar tabelul nutrițional din fila Pagina vinului. Linkul scurt ofranda.com/<limbă>/e-label/<nume link> deschide Eticheta 1.",
          ),
          fields: [
            {
              name: "labels",
              type: "array",
              label: l("E-labels", "Etichete electronice"),
              labels: { singular: l("E-label", "Etichetă electronică"), plural: l("E-labels", "Etichete electronice") },
              admin: { components: { RowLabel: "/cms/admin/LabelRow#LabelRow" } },
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "lot",
                      type: "text",
                      required: true,
                      label: l("Lot (as in Bottle formats)", "Lot (ca în Formate de sticlă)"),
                      admin: { width: "34%" },
                      validate: (value: unknown, { data }: { data: unknown }) => {
                        const key = (v: unknown) => String(v ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
                        const formats = ((data as { formats?: { lot?: string }[] })?.formats ?? []).map((f) => key(f.lot));
                        if (!key(value)) return "Required / Obligatoriu";
                        return formats.includes(key(value)) || "This lot is not in Bottle formats / Acest lot nu există în Formate de sticlă";
                      },
                    },
                    { name: "ean", type: "text", label: l("Barcode (EAN-13)", "Cod de bare (EAN-13)"), admin: { width: "33%" } },
                    { name: "live", type: "checkbox", label: l("E-label page is live", "Pagina etichetei electronice este publicată"), admin: { width: "33%" } },
                  ],
                },
              ],
            },
            hidden({ name: "labelLive", type: "checkbox" }),
            hidden({ name: "ean", type: "text" }),
            tx("eIngredients", l("Ingredients", "Ingrediente")),
            tx("eAllergens", l("Allergens", "Alergeni")),
            {
              name: "recycling",
              type: "array",
              label: l("Recycling codes", "Coduri de reciclare"),
              labels: { singular: l("Code", "Cod"), plural: l("Codes", "Coduri") },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "code", type: "text", required: true, label: l("Number", "Număr") },
                    { name: "material", type: "text", required: true, label: l("Material", "Material") },
                  ],
                },
              ],
            },
            tx("eExtra", l("Extra info", "Informații suplimentare"), true),
            hidden({ name: "labelIngredients", type: "text", localized: true }),
            hidden({ name: "labelAllergens", type: "text", localized: true }),
            hidden({ name: "labelExtra", type: "textarea", localized: true }),
          ],
        },
      ],
    },
  ],
};
