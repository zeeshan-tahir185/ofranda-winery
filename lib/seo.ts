import type { Metadata } from "next";
import { site } from "@/lib/content";
import { alternates, getDict } from "@/lib/i18n";

export const shorten = (text: string, max = 158) => {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–—-]$/, "")}…`;
};

export const shareBottle = (image: string) => image.replace(/^\/bottle\/([\w.-]+)\.png$/, "/bottle/og-$1.jpg");

type OgExtra = { type?: "website" | "article"; images?: string[]; publishedTime?: string; modifiedTime?: string; keywords?: string };

export const pageMeta = (locale: string, path: string, title: string | undefined, description: string, extra: OgExtra = {}): Metadata => {
  const t = getDict(locale);
  const brand = t.meta.title.split(/ [—|] /)[0];
  const branded = title && !/ofranda/i.test(title) && `${title} — ${brand}`.length <= 60 ? `${title} — ${brand}` : title;
  const full = branded || t.meta.title;
  const images = (extra.images ?? []).filter(Boolean);
  const og = images.length ? images.map((url) => ({ url, ...(url.startsWith("/bottle/og-") ? { width: 1200, height: 630 } : {}) })) : [{ url: "/media/og-wines.jpg", width: 1200, height: 630 }];
  return {
    ...(title ? { title: { absolute: full } } : {}),
    description,
    ...(extra.keywords ? { keywords: extra.keywords } : {}),
    alternates: alternates(locale, path),
    openGraph: {
      type: extra.type ?? "website",
      url: `${site.url}/${locale}${path}`,
      title: full,
      description,
      siteName: brand,
      locale,
      images: og,
      ...(extra.type === "article" ? { publishedTime: extra.publishedTime, modifiedTime: extra.modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description, images: og.map((i) => i.url) },
  };
};
