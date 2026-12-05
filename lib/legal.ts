import { getDict } from "./i18n";

export const legalSlugs = ["privacy-policy", "cookie-policy", "legal-information"] as const;
export type LegalSlug = (typeof legalSlugs)[number];

export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

export const getLegal = (locale: string, slug: LegalSlug): LegalDoc => {
  const t = getDict(locale);
  const doc = t.legal.docs[slug];
  const address = t.company.address.join(", ");
  const values: Record<string, string> = {
    controller: `${t.company.companyName}, ${t.company.IDNO}, ${address}. Email: ${t.company.email}, ${t.footer.phone}: ${t.company.phone}.`,
    legal: t.company.companyName,
    idno: t.company.IDNO,
    email: t.company.email,
    phone: t.company.phone,
  };
  return {
    title: doc.title,
    description: doc.description,
    updated: t.legal.updated,
    sections: doc.sections.map((s) => ({
      heading: s.heading,
      body: s.body.flatMap((p) => (p === "{address}" ? t.company.address : [p.replace(/\{(\w+)\}/g, (_, k: string) => values[k] ?? "")])),
    })),
  };
};
