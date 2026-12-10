import { alcoholOf, mapUrl, site } from "@/lib/content";
import { formatAlcohol, formatLitres, getDict } from "@/lib/i18n";
import type { PostView, WineView } from "@/lib/data";

type Dict = ReturnType<typeof getDict>;

export const orgId = `${site.url}/#organization`;

export const absolute = (url: string) => (!url ? "" : url.startsWith("http") ? url : `${site.url}${url.startsWith("/") ? "" : "/"}${url}`);

const brandOf = (t: Dict) => t.company.brandName.replace(/[®™]/g, "").trim() || site.name;

const logo = () => ({ "@type": "ImageObject", url: `${site.url}/icon.svg` });

export const orgRef = (t: Dict) => ({ "@type": "Organization", "@id": orgId, name: brandOf(t), url: site.url, logo: logo() });

const address = (t: Dict) => {
  const [first = "", second = ""] = t.company.address;
  const postalCode = (first.match(/[A-Z]{2}-?\d{4,6}/) || [""])[0];
  const parts = second.split(",").map((s) => s.trim()).filter(Boolean);
  return {
    "@type": "PostalAddress",
    streetAddress: parts[0] || second,
    ...(parts[1] ? { addressLocality: parts[1] } : {}),
    ...(parts[2] ? { addressRegion: parts.slice(2).join(", ") } : {}),
    ...(postalCode ? { postalCode } : {}),
    addressCountry: "MD",
  };
};

export const organization = (t: Dict, sameAs: string[], image: string) => ({
  "@type": "Winery",
  "@id": orgId,
  name: brandOf(t),
  alternateName: site.name,
  legalName: t.company.companyName,
  identifier: { "@type": "PropertyValue", propertyID: "IDNO", value: t.company.IDNO.replace(/^\s*IDNO:?\s*/i, "") },
  url: site.url,
  logo: logo(),
  image: absolute(image),
  description: t.company.about,
  email: t.company.email,
  telephone: t.company.phone.replace(/[^\d+]/g, ""),
  address: address(t),
  hasMap: mapUrl,
  sameAs,
  knowsLanguage: ["ro", "en", "fr", "de", "ru"],
});

export const website = (locale: string, t: Dict) => ({
  "@type": "WebSite",
  "@id": `${site.url}/${locale}#website`,
  name: brandOf(t),
  url: `${site.url}/${locale}`,
  inLanguage: locale,
  publisher: { "@id": orgId },
});

const wineUrl = (locale: string, w: WineView) => (w.page ? `${site.url}/${locale}/wines/${w.slug}` : `${site.url}/${locale}/wines`);

export const wineList = (locale: string, name: string, wines: WineView[], url: string) => ({
  "@type": "ItemList",
  "@id": `${url}#wines`,
  name,
  url,
  numberOfItems: wines.length,
  itemListElement: wines.map((w, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: wineUrl(locale, w),
    name: `${w.name} ${w.vintage}`,
    ...(w.image ? { image: absolute(w.image) } : {}),
  })),
});

const gtin = (w: WineView) => {
  const codes = Array.from(new Set(w.labels.map((l) => l.ean.replace(/\D/g, "")).filter((c) => [8, 12, 13, 14].includes(c.length))));
  return codes.length === 1 ? { [`gtin${codes[0].length}`]: codes[0] } : {};
};

const offers = (locale: string, w: WineView, url: string) => {
  const priced = w.showPrice ? w.formats.filter((f) => typeof f.price === "number" && f.price > 0) : [];
  if (!priced.length) return {};
  return {
    offers: priced.map((f) => ({
      "@type": "Offer",
      name: `${w.name} ${w.vintage} · ${formatLitres(locale, f.litres)}`,
      price: f.price,
      priceCurrency: "MDL",
      itemCondition: "https://schema.org/NewCondition",
      url,
      seller: { "@id": orgId },
    })),
  };
};

export const product = (locale: string, t: Dict, w: WineView) => {
  const page = w.page!;
  const url = `${site.url}/${locale}/wines/${w.slug}`;
  const sale = offers(locale, w, url);
  if (!("offers" in sale))
    return {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: `${w.name} ${w.vintage}`,
      description: page.summary || w.summary || "",
      inLanguage: locale,
      primaryImageOfPage: { "@type": "ImageObject", url: absolute(w.image) },
      isPartOf: { "@id": `${site.url}/${locale}#website` },
      publisher: orgRef(t),
    };
  const prop = (name: string, value?: string) => (name && value ? [{ "@type": "PropertyValue", name, value }] : []);
  const pairs = [...page.vinification, ...page.terroir].filter(([label, value]) => label && value);
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${w.name} ${w.vintage}`,
    description: page.summary || w.summary || "",
    image: [absolute(w.image)],
    url,
    sku: `${w.slug}-${w.vintage}`,
    ...gtin(w),
    category: w.type || t.wine.style,
    brand: { "@type": "Brand", name: brandOf(t) },
    manufacturer: orgRef(t),
    countryOfOrigin: { "@type": "Country", name: "MD" },
    ...sale,
    ...(w.organic
      ? {
          hasCertification: {
            "@type": "Certification",
            name: t.wine.page.organic,
            certificationIdentification: t.company.ecocertCode,
            issuedBy: { "@type": "Organization", name: "ECOCERT" },
          },
        }
      : {}),
    additionalProperty: [
      ...prop(t.wine.labels.vintage, w.vintage),
      ...prop(t.wine.page.grapes, w.grapes),
      ...prop(t.wine.labels.alcohol, alcoholOf(w).map((a) => formatAlcohol(locale, a)).join(" · ")),
      ...prop(t.wine.labels.volume, w.formats.map((f) => formatLitres(locale, f.litres)).join(" · ")),
      ...pairs.flatMap(([name, value]) => prop(name, value)),
    ],
  };
};

const postUrl = (locale: string, p: PostView) => `${site.url}/${locale}/news/${p.slug}`;

export const article = (locale: string, t: Dict, p: PostView) => {
  const url = postUrl(locale, p);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: p.title.length > 110 ? `${p.title.slice(0, 109).trimEnd()}…` : p.title,
    description: p.text,
    image: [p.image, ...p.gallery].filter(Boolean).map(absolute),
    datePublished: p.iso,
    dateModified: p.updated || p.iso,
    inLanguage: locale,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(p.categoryLabel ? { articleSection: p.categoryLabel } : {}),
    author: orgRef(t),
    publisher: orgRef(t),
  };
};

export const postList = (locale: string, name: string, posts: PostView[], url: string) => ({
  "@type": "ItemList",
  "@id": `${url}#news`,
  name,
  url,
  numberOfItems: posts.length,
  itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: postUrl(locale, p), name: p.title })),
});

export const graph = (...items: object[]) => ({ "@context": "https://schema.org", "@graph": items });
