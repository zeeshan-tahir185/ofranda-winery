import type { CollectionConfig } from "payload";
import { l } from "../fields";
import { refreshSite } from "../revalidate";

const isEco = (data: unknown) => (data as { type?: string })?.type === "eco";
const isBdv = (data: unknown) => (data as { type?: string })?.type === "bdv";

export const Certificates: CollectionConfig = {
  slug: "certificates",
  labels: { singular: l("Certificate", "Certificat"), plural: l("Certificates (certifications page)", "Certificate (pagina certificări)") },
  defaultSort: "-year",
  admin: {
    group: l("Website pages", "Paginile site-ului"),
    useAsTitle: "name",
    defaultColumns: ["name", "number", "updatedAt"],
    description: l(
      "The certificates listed on the Certifications page, newest first. To add a new one, press Create New, choose the PDF file and fill in the details. The newest ECOCERT online link and the newest BIODYVIN PDF are also used on the home page.",
      "Certificatele afișate pe pagina Certificări, cele mai noi primele. Pentru unul nou, apăsați Creați unul nou, alegeți fișierul PDF și completați datele. Cel mai nou link online ECOCERT și cel mai nou PDF BIODYVIN sunt folosite și pe pagina principală.",
    ),
  },
  access: { read: () => true },
  upload: { staticDir: "uploads/certificates", mimeTypes: ["application/pdf"] },
  hooks: {
    beforeChange: [({ data }) => ({ ...data, name: `${data?.type === "bdv" ? "BIODYVIN" : "ECOCERT"} ${data?.year ?? ""}`.trim() })],
    afterChange: [() => refreshSite()],
    afterDelete: [() => refreshSite()],
  },
  fields: [
    { name: "name", type: "text", label: l("Certificate", "Certificat"), admin: { hidden: true } },
    {
      type: "row",
      fields: [
        {
          name: "type",
          type: "select",
          required: true,
          defaultValue: "eco",
          label: l("Certificate", "Certificat"),
          options: [
            { value: "eco", label: l("ECOCERT (organic)", "ECOCERT (ecologic)") },
            { value: "bdv", label: l("BIODYVIN (biodynamic)", "BIODYVIN (biodinamic)") },
          ],
          admin: { width: "40%" },
        },
        { name: "year", type: "text", required: true, label: l("Year shown", "Anul afișat"), admin: { width: "25%" } },
        { name: "number", type: "text", required: true, label: l("Number", "Număr"), admin: { width: "35%" } },
      ],
    },
    {
      type: "row",
      admin: { condition: isEco },
      fields: [
        { name: "validFrom", type: "date", label: l("Valid from", "Valabil de la"), admin: { width: "50%", date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" } } },
        { name: "validTo", type: "date", label: l("Valid until", "Valabil până la"), admin: { width: "50%", date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" } } },
      ],
    },
    {
      name: "link",
      type: "text",
      label: l("Online verification link", "Link de verificare online"),
      admin: { condition: isEco, placeholder: "https://", description: l("Optional. The newest one is used on the home page.", "Opțional. Cel mai nou este folosit pe pagina principală.") },
    },
    {
      type: "row",
      admin: { condition: isBdv },
      fields: [
        {
          name: "stage",
          type: "select",
          label: l("Conversion year", "Anul de conversie"),
          options: [
            { value: "1", label: l("Year one", "Anul unu") },
            { value: "2", label: l("Year two", "Anul doi") },
            { value: "3", label: l("Year three", "Anul trei") },
          ],
          admin: { width: "34%" },
        },
        { name: "hectares", type: "number", label: l("Hectares", "Hectare"), admin: { width: "33%", step: 0.01 } },
        { name: "issued", type: "date", label: l("Issued on", "Emis la"), admin: { width: "33%", date: { pickerAppearance: "dayOnly", displayFormat: "dd.MM.yyyy" } } },
      ],
    },
  ],
};
