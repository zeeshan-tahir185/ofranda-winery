import { cache } from "react";
import { certDocs, certificates, landMedia, lotKey, news, peoplePhotos, processPhotos, social, wines, type CertDoc, type NewsCategory, type Wine, type WineFormat } from "./content";
import { getDict, isLocale } from "./i18n";
import { cms, useCms } from "./cms";
import { trimBottle } from "./bottle";

export type Pair = [string, string];

export type WinePage = {
  summary: string;
  vintageNote: string;
  character: { profile: string[]; body: string; segment: string };
  vinification: Pair[];
  terroir: Pair[];
  serving: Pair[];
  pairing: string[];
  ingredients: string;
  so2: Pair;
  nutrition: Pair[];
  analytics: Pair[];
  ageing?: [number, number];
};

export type WineLabel = {
  key: string;
  lot: string;
  litres: number;
  alcohol: number;
  ean: string;
  ingredients: string;
  allergens: string;
  nutrition: Pair[];
  recycling: { code: string; material: string }[];
  extra: string;
};

export type WineView = Wine & { type?: string; imageAlt?: string; showPrice?: boolean; imageSize?: [number, number]; summary?: string; notes: string[]; page?: WinePage; labels: WineLabel[]; seo?: { title: string; description: string; image: string } };

export type PostView = { seo?: { title: string; description: string; image: string }; slug: string; category: string; categoryLabel: string; iso: string; updated?: string; image: string; imageAlt: string; gallery: string[]; galleryAlts: string[]; title: string; text: string; body: string[] };


const staticWines = (locale: string): WineView[] => {
  const d = getDict(locale);
  return wines.map((w) => {
    const banner = d.wineText[w.slug as keyof typeof d.wineText];
    const page = d.winePage[w.slug as keyof typeof d.winePage];
    return {
      ...w,
      labels: [],
      summary: banner?.summary,
      notes: banner?.notes ?? [],
      page: page && !w.soon
        ? {
            summary: page.summary,
            vintageNote: page.vintageNote,
            character: page.character,
            vinification: page.vinification as Pair[],
            terroir: page.terroir as Pair[],
            serving: page.serving as Pair[],
            pairing: page.pairing,
            ingredients: page.ingredients,
            so2: page.so2 as Pair,
            nutrition: page.nutrition as Pair[],
            analytics: page.analytics as Pair[],
          }
        : undefined,
    };
  });
};

type Row = { label?: string | null; value?: string | null };
type Line = { text?: string | null };
type Media = { url?: string | null; filename?: string | null; filesize?: number | null; altText?: Tx } | number | null | undefined;

const toPairs = (rows?: Row[] | null): Pair[] => (rows ?? []).map((r) => [r.label ?? "", r.value ?? ""]);

type Lang = "ro" | "en" | "fr" | "de" | "ru";
type Term = (Partial<Record<Lang, string | null>> & { id?: number }) | number | null | undefined;
type Tx = Partial<Record<Lang, string | null>> | null | undefined;
type SpecRow = { attribute?: Term; value?: string | null; unit?: Term; word?: Term };
type MeasureRow = { parameter?: Term; value?: string | null; uncertainty?: string | null; unit?: Term; value2?: string | null; unit2?: Term };

const tr = (t: Term, lang: Lang) => (t && typeof t === "object" ? (t[lang] || t.en || "").trim() : "");
const txt = (g: Tx, lang: Lang) => (g ? (g[lang] || g.en || "").trim() : "");
const hasTx = (g: Tx) => Boolean(g && Object.values(g).some((v) => typeof v === "string" && v.trim()));
const num = (value: string, lang: Lang) => (lang === "en" ? value.trim() : value.trim().replace(/(\d)\.(\d)/g, "$1,$2"));
const join = (...parts: string[]) => parts.filter(Boolean).join(" ");

const specPairs = (rows: SpecRow[] | null | undefined, lang: Lang): Pair[] =>
  (rows ?? []).map((r) => [tr(r.attribute, lang), join(r.value ? num(r.value, lang) : "", tr(r.unit, lang), tr(r.word, lang))]);

const measure = (r: MeasureRow, lang: Lang) => {
  const first = r.value ? join(num(r.value, lang) + (r.uncertainty ? ` ± ${num(r.uncertainty, lang)}` : ""), tr(r.unit, lang)) : "";
  const second = r.value2 ? join(num(r.value2, lang), tr(r.unit2, lang)) : "";
  return [first, second].filter(Boolean).join(" / ");
};

const measurePairs = (rows: MeasureRow[] | null | undefined, lang: Lang): Pair[] => (rows ?? []).map((r) => [tr(r.parameter, lang), measure(r, lang)]);

const termList = (terms: Term[] | null | undefined, lang: Lang) => (terms ?? []).map((t) => tr(t, lang)).filter(Boolean);

const pick = <T,>(fresh: T[], old: T[]) => (fresh.length ? fresh : old);
const toLines = (rows?: Line[] | null) => (rows ?? []).map((r) => r.text ?? "").filter(Boolean);
const mediaUrl = (m: Media) => (m && typeof m === "object" && m.url ? m.url.replace(/^https?:\/\/[^/]+(?=\/api\/media\/)/, "") : "");

const mediaAlt = (m: Media, lang: Lang) => (m && typeof m === "object" ? txt(m.altText, lang) : "");

type CmsWine = {
  slug: string;
  name: string;
  vintage: string;
  grapes: string;
  image: Media;
  tint?: string | null;
  organic?: boolean | null;
  biodynamic?: boolean | null;
  pageLive?: boolean | null;
  formats?: { litres: number; alcohol: number; bottles: number; lot: string; price?: number | null }[] | null;
  showPrice?: boolean | null;
  bottled?: string | null;
  body?: string | null;
  ageingFrom?: number | null;
  ageingTo?: number | null;
  summary?: string | null;
  notes?: Line[] | null;
  pageSummary?: string | null;
  vintageNote?: string | null;
  segment?: string | null;
  bodyLabel?: string | null;
  profile?: Line[] | null;
  vinification?: Row[] | null;
  terroir?: Row[] | null;
  serving?: Row[] | null;
  pairing?: Line[] | null;
  ingredients?: string | null;
  so2Label?: string | null;
  so2Value?: string | null;
  nutrition?: Row[] | null;
  analytics?: Row[] | null;
  labelLive?: boolean | null;
  ean?: string | null;
  labels?: { lot?: string | null; ean?: string | null; live?: boolean | null }[] | null;
  labelIngredients?: string | null;
  labelAllergens?: string | null;
  recycling?: { code?: string | null; material?: string | null }[] | null;
  labelExtra?: string | null;
  bannerText?: Tx;
  noteTerms?: Term[] | null;
  introText?: Tx;
  vintageText?: Tx;
  segmentText?: Tx;
  profileTerms?: Term[] | null;
  bodyText?: Tx;
  vinificationRows?: SpecRow[] | null;
  terroirRows?: SpecRow[] | null;
  servingRows?: SpecRow[] | null;
  pairingTerms?: Term[] | null;
  ingredientsText?: Tx;
  so2Rows?: MeasureRow[] | null;
  nutritionRows?: MeasureRow[] | null;
  labRows?: MeasureRow[] | null;
  eIngredients?: Tx;
  eAllergens?: Tx;
  eExtra?: Tx;
  seoTitle?: Tx;
  seoDescription?: Tx;
  shareImage?: Media;
  typeTerm?: Term;
  badgeTerm?: Term;
  hidden?: boolean | null;
};

const fromCms = (w: CmsWine, lang: Lang): WineView => {
  const formats: WineFormat[] = (w.formats ?? []).map((f) => ({ litres: f.litres, alcohol: f.alcohol, bottles: f.bottles, lot: f.lot, ...(typeof f.price === "number" ? { price: f.price } : {}) }));
  const live = Boolean(w.pageLive);
  const either = (g: Tx, old?: string | null) => (hasTx(g) ? txt(g, lang) : (old ?? ""));
  const so2 = w.so2Rows?.[0];
  const nutrition = pick(measurePairs(w.nutritionRows, lang), toPairs(w.nutrition));
  const summary = either(w.bannerText, w.summary);
  return {
    slug: w.slug,
    name: w.name,
    vintage: w.vintage,
    grapes: w.grapes,
    organic: Boolean(w.organic),
    biodynamic: Boolean(w.biodynamic),
    limited: false,
    edition: tr(w.badgeTerm, lang) || undefined,
    formats,
    image: mediaUrl(w.image),
    imageAlt: mediaAlt(w.image, lang) || undefined,
    showPrice: Boolean(w.showPrice),
    tint: w.tint || "#2a1719",
    bottled: w.bottled ? w.bottled.slice(0, 10) : undefined,
    body: w.body ? Number(w.body) : undefined,
    soon: !live,
    summary: summary || undefined,
    seo: { title: txt(w.seoTitle, lang), description: txt(w.seoDescription, lang), image: mediaUrl(w.shareImage ?? null) },
    type: tr(w.typeTerm, lang) || undefined,
    notes: pick(termList(w.noteTerms, lang), toLines(w.notes)),
    page: live
      ? {
          summary: either(w.introText, w.pageSummary) || summary,
          vintageNote: either(w.vintageText, w.vintageNote),
          character: {
            profile: pick(termList(w.profileTerms, lang), toLines(w.profile)),
            body: either(w.bodyText, w.bodyLabel),
            segment: either(w.segmentText, w.segment),
          },
          vinification: pick(specPairs(w.vinificationRows, lang), toPairs(w.vinification)),
          terroir: pick(specPairs(w.terroirRows, lang), toPairs(w.terroir)),
          serving: pick(specPairs(w.servingRows, lang), toPairs(w.serving)),
          pairing: pick(termList(w.pairingTerms, lang), toLines(w.pairing)),
          ingredients: either(w.ingredientsText, w.ingredients),
          so2: so2 ? [tr(so2.parameter, lang), measure(so2, lang)] : [w.so2Label ?? "", w.so2Value ?? ""],
          nutrition,
          analytics: pick(measurePairs(w.labRows, lang), toPairs(w.analytics)),
          ageing: w.ageingFrom && w.ageingTo ? [w.ageingFrom, w.ageingTo] : undefined,
        }
      : undefined,
    labels: (w.labels ?? (w.labelLive && formats[0] ? [{ lot: formats[0].lot, ean: w.ean, live: true }] : []))
      .filter((l) => l.live && l.lot)
      .flatMap((l) => {
        const format = formats.find((f) => lotKey(f.lot) === lotKey(l.lot ?? ""));
        if (!format) return [];
        return [
          {
            key: lotKey(format.lot),
            lot: format.lot,
            litres: format.litres,
            alcohol: format.alcohol,
            ean: l.ean ?? "",
            ingredients: either(w.eIngredients, w.labelIngredients) || either(w.ingredientsText, w.ingredients),
            allergens: either(w.eAllergens, w.labelAllergens),
            nutrition,
            recycling: (w.recycling ?? []).map((r) => ({ code: r.code ?? "", material: r.material ?? "" })),
            extra: either(w.eExtra, w.labelExtra),
          },
        ];
      }),
  };
};

export const getWines = cache(async (locale: string): Promise<WineView[]> => {
  const lang = isLocale(locale) ? locale : "en";
  if (!useCms) return staticWines(lang);
  const payload = await cms();
  const res = await payload.find({ collection: "wines", locale: lang, sort: "order", depth: 1, limit: 100 });
  return Promise.all(
    (res.docs as unknown as CmsWine[]).filter((w) => !w.hidden).map(async (w) => {
      const view = fromCms(w, lang);
      const m = w.image;
      const b = m && typeof m === "object" && m.filename && !process.env.BLOB_READ_WRITE_TOKEN ? await trimBottle(m.filename, String(m.filesize ?? 0)) : null;
      return b ? { ...view, image: b.src, imageSize: [b.width, b.height] as [number, number] } : view;
    }),
  );
});

export const getWine = async (locale: string, slug: string) => (await getWines(locale)).find((w) => w.slug === slug && w.page);

export const getLabel = async (locale: string, slug: string, lot?: string) => {
  const wine = (await getWines(locale)).find((w) => w.slug === slug);
  const label = wine && (lot ? wine.labels.find((l) => l.key === lotKey(lot)) : wine.labels[0]);
  return wine && label ? { wine, label } : undefined;
};

const staticPosts = (locale: string): PostView[] => {
  const posts = getDict(locale).news.posts;
  return news.map((n) => {
    const t = posts[n.slug as keyof typeof posts];
    return { ...n, categoryLabel: getDict(locale).news.categories[n.category], imageAlt: "", gallery: [], galleryAlts: [], title: t.title, text: t.text, body: t.body };
  });
};

type CmsCategory = { id: number; nameText?: Tx };

type CmsPost = {
  slug: string;
  category?: NewsCategory | null;
  tag?: CmsCategory | number | null;
  date: string;
  image: Media;
  gallery?: Media[] | null;
  title?: string | null;
  text?: string | null;
  body?: Line[] | null;
  titleText?: Tx;
  introText?: Tx;
  bodyText?: Tx;
  seoTitle?: Tx;
  seoDescription?: Tx;
  shareImage?: Media;
  updatedAt?: string | null;
};

export const getPosts = cache(async (locale: string): Promise<PostView[]> => {
  const lang = isLocale(locale) ? locale : "en";
  if (!useCms) return staticPosts(lang);
  const payload = await cms();
  const res = await payload.find({ collection: "posts", locale: lang, sort: "-date", depth: 1, limit: 200, where: { hidden: { not_equals: true } } });
  const fallback = getDict(lang).news.categories;
  return (res.docs as unknown as CmsPost[]).map((p) => ({
    slug: p.slug,
    category: p.tag && typeof p.tag === "object" ? String(p.tag.id) : (p.category ?? ""),
    categoryLabel: p.tag && typeof p.tag === "object" ? txt(p.tag.nameText, lang) : p.category ? fallback[p.category] : "",
    iso: p.date.slice(0, 10),
    seo: { title: txt(p.seoTitle, lang), description: txt(p.seoDescription, lang), image: mediaUrl(p.shareImage ?? null) },
    updated: p.updatedAt ? p.updatedAt.slice(0, 10) : undefined,
    image: mediaUrl(p.image),
    imageAlt: mediaAlt(p.image, lang),
    gallery: (p.gallery ?? []).map(mediaUrl).filter(Boolean),
    galleryAlts: (p.gallery ?? []).filter((g) => mediaUrl(g)).map((g) => mediaAlt(g, lang)),
    title: hasTx(p.titleText) ? txt(p.titleText, lang) : (p.title ?? ""),
    text: hasTx(p.introText) ? txt(p.introText, lang) : (p.text ?? ""),
    body: hasTx(p.bodyText)
      ? txt(p.bodyText, lang)
          .split(/\n\s*\n/)
          .map((x) => x.trim())
          .filter(Boolean)
      : toLines(p.body),
  }));
});

const singleSlots = ["heroVideo", "heroMobileVideo", "heroPhoto", "philosophyPhoto", "landVideo", "landPhoto", "storyHero", "founderPhoto", "founderPhotoSmall", "certPageHero", "homeShare", "storyShare", "certShare", "winesShare", "newsShare", "privacyShare", "cookieShare"] as const;

type SingleSlot = (typeof singleSlots)[number];

export type SiteMedia = Record<SingleSlot, string> & { slides: string[]; mosaic: string[]; alts: Record<string, Tx> };

export const altOf = (media: SiteMedia, url: string, locale: string) => txt(media.alts[url], isLocale(locale) ? locale : "en");

export const getSiteMedia = cache(async (): Promise<SiteMedia> => {
  const found: Partial<Record<SingleSlot, string>> & { slides: string[]; mosaic: string[] } = { slides: [], mosaic: [] };
  const alts: Record<string, Tx> = {};
  const keep = (m: Media) => {
    const url = mediaUrl(m);
    if (url && m && typeof m === "object" && m.altText) alts[url] = m.altText;
    return url;
  };
  if (useCms) {
    const payload = await cms();
    const res = await payload.find({ collection: "site-texts", depth: 1, limit: 100, pagination: false });
    for (const doc of res.docs as unknown as Record<string, unknown>[]) {
      for (const slot of singleSlots) {
        const url = keep(doc[slot] as Media);
        if (url) found[slot] = url;
      }
      for (const list of ["slides", "mosaic"] as const) {
        const items = (doc[list] as Media[] | null | undefined) ?? [];
        if (items.length) found[list] = items.map(keep).filter(Boolean);
      }
    }
  }
  return {
    heroVideo: useCms ? (found.heroVideo ?? found.heroMobileVideo ?? "") : "/media/hero.mp4",
    heroMobileVideo: useCms ? (found.heroMobileVideo ?? found.heroVideo ?? "") : "/media/hero-mobile.mp4",
    heroPhoto: found.heroPhoto ?? "/media/hero-poster.jpg",
    philosophyPhoto: found.philosophyPhoto ?? "/media/philo-reeds.jpg",
    landVideo: found.landVideo ?? landMedia.video,
    landPhoto: found.landPhoto ?? landMedia.poster,
    storyHero: found.storyHero ?? "/media/harvest.jpg",
    founderPhoto: found.founderPhoto ?? "/media/story-cellar.jpg",
    founderPhotoSmall: found.founderPhotoSmall ?? "/media/story-vineyard.jpg",
    certPageHero: found.certPageHero ?? "/media/earth-poster.jpg",
    homeShare: found.homeShare ?? "/media/og-wines.jpg",
    storyShare: found.storyShare ?? found.storyHero ?? "/media/harvest.jpg",
    certShare: found.certShare ?? found.certPageHero ?? "/media/earth-poster.jpg",
    winesShare: found.winesShare ?? "/media/og-wines.jpg",
    newsShare: found.newsShare ?? "",
    privacyShare: found.privacyShare ?? found.homeShare ?? "/media/og-wines.jpg",
    cookieShare: found.cookieShare ?? found.homeShare ?? "/media/og-wines.jpg",
    slides: found.slides.length ? found.slides : peoplePhotos,
    mosaic: processPhotos.map((fallback, i) => found.mosaic[i] ?? fallback),
    alts,
  };
});

export type PersonView = { name: string; alt: string; role: string; quote: string; photo: string };

type CmsPerson = { name: string; nameText?: Tx; showName?: boolean | null; photo: Media; roleText?: Tx; quoteText?: Tx };

export const getPeople = cache(async (locale: string): Promise<PersonView[]> => {
  const lang = isLocale(locale) ? locale : "en";
  if (!useCms) return [];
  const payload = await cms();
  const res = await payload.find({ collection: "people", sort: "order", depth: 1, limit: 50 });
  return (res.docs as unknown as CmsPerson[])
    .map((p) => {
      const name = txt(p.nameText, lang) || p.name;
      return { name: p.showName === false ? "" : name, alt: mediaAlt(p.photo, lang) || name, role: txt(p.roleText, lang), quote: txt(p.quoteText, lang), photo: mediaUrl(p.photo) };
    })
    .filter((p) => p.photo);
});

const socialFields = { Instagram: "instagramUrl", Facebook: "facebookUrl", YouTube: "youtubeUrl", TikTok: "tiktokUrl" } as const;

export const getSocialLinks = cache(async (): Promise<{ label: string; href: string }[]> => {
  if (!useCms) return social.filter((s) => s.href);
  const payload = await cms();
  const res = await payload.find({ collection: "site-texts", where: { section: { equals: "footer" } }, depth: 0, limit: 1 });
  const doc = (res.docs[0] ?? {}) as Record<string, unknown>;
  return social
    .map((s) => ({ label: s.label, href: String(doc[socialFields[s.label as keyof typeof socialFields]] ?? "").trim() }))
    .filter((s) => /^https?:\/\//.test(s.href));
});

export const getNewsCategories = cache(async (locale: string): Promise<{ key: string; label: string }[]> => {
  const lang = isLocale(locale) ? locale : "en";
  const names = getDict(lang).news.categories;
  if (!useCms) return (["winery", "certification", "events", "press"] as const).map((key) => ({ key, label: names[key] }));
  const payload = await cms();
  const res = await payload.find({ collection: "news-categories", sort: "order", depth: 0, limit: 100 });
  return (res.docs as unknown as CmsCategory[]).map((c) => ({ key: String(c.id), label: txt(c.nameText, lang) })).filter((c) => c.label);
});

export const newsPageSize = 20;

export const newsPages = (posts: PostView[]) => Math.max(1, Math.ceil(posts.length / newsPageSize));

type CmsCertificate = { type: "eco" | "bdv"; year: string; number: string; url?: string | null; link?: string | null; validFrom?: string | null; validTo?: string | null; stage?: string | null; hectares?: number | null; issued?: string | null };

const day = (d?: string | null) => (d ? String(d).slice(0, 10) : "");

export const getCertificates = cache(async (): Promise<{ docs: CertDoc[]; ecocertLink: string; biodyvinPdf: string }> => {
  if (!useCms) return { docs: certDocs, ecocertLink: certificates.ecocert.link, biodyvinPdf: certificates.biodyvin.pdf };
  const payload = await cms();
  const res = await payload.find({ collection: "certificates", depth: 0, limit: 200, pagination: false });
  const rows = (res.docs as unknown as CmsCertificate[])
    .filter((c) => c.url)
    .sort((x, y) => (parseInt(y.year) || 0) - (parseInt(x.year) || 0));
  const file = (c: CmsCertificate) => String(c.url).replace(/^https?:\/\/[^/]+(?=\/api\/)/, "");
  const docs: CertDoc[] = rows.map((c) =>
    c.type === "bdv"
      ? { year: c.year, type: "bdv", stage: (Number(c.stage) || 1) as 1 | 2 | 3, hectares: Number(c.hectares) || 0, number: c.number, issued: day(c.issued), file: file(c) }
      : { year: c.year, type: "eco", number: c.number, from: day(c.validFrom), to: day(c.validTo), file: file(c) },
  );
  const eco = rows.find((c) => c.type === "eco" && /^https?:\/\//.test(String(c.link ?? "").trim()));
  const bdv = rows.find((c) => c.type === "bdv");
  return { docs, ecocertLink: eco ? String(eco.link).trim() : "", biodyvinPdf: bdv ? file(bdv) : "" };
});

type CmsTimeline = { year?: string | null; text?: Tx }[];

export const getTimeline = cache(async (section: "people" | "story", locale: string): Promise<{ year: string; text: string }[]> => {
  const lang = isLocale(locale) ? locale : "en";
  const fallback = getDict(lang)[section].timeline;
  if (!useCms) return fallback;
  const payload = await cms();
  const res = await payload.find({ collection: "site-texts", where: { section: { equals: section } }, depth: 0, limit: 1 });
  const items = (res.docs[0] as { timelineItems?: CmsTimeline } | undefined)?.timelineItems;
  if (!items) return fallback;
  return items.map((i) => ({ year: (i.year ?? "").trim(), text: txt(i.text, lang) })).filter((i) => i.year || i.text);
});

export const newsShareImage = async (locale: string) => {
  const media = await getSiteMedia();
  return media.newsShare || (await getPosts(locale))[0]?.image || media.homeShare;
};
