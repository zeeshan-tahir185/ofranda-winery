import { locales, type Locale } from "./content";
import en, { type Dict } from "./dict/en";
import ro from "./dict/ro";
import fr from "./dict/fr";
import de from "./dict/de";
import ru from "./dict/ru";
import { applyTexts } from "./textmap";
import { loadTexts, textStore } from "./texts";

const dicts: Record<Locale, Dict> = { ro, en, fr, de, ru };

export type { Dict };

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

export const intlLocale = (value: string): Locale => (isLocale(value) ? value : "en");

if (!textStore()) await loadTexts();

const merged = new Map<Locale, { version: number; dict: Dict }>();

export const getDict = (locale: string): Dict => {
  const lang: Locale = isLocale(locale) ? locale : "en";
  const store = textStore();
  if (!store) return dicts[lang];
  const hit = merged.get(lang);
  if (hit && hit.version === store.version) return hit.dict;
  const dict = applyTexts(dicts[lang], store.content, lang);
  merged.set(lang, { version: store.version, dict });
  return dict;
};

export const alternates = (locale: string, path = "") => ({
  canonical: `/${locale}${path}`,
  languages: Object.fromEntries([...locales.map((l) => [l, `/${l}${path}`]), ["x-default", `/en${path}`]]),
});

export const formatNumber = (locale: string, value: number) =>
  new Intl.NumberFormat(intlLocale(locale))
    .formatToParts(value)
    .map((p) => (p.type === "group" ? " " : p.value))
    .join("");

export const formatPrices = (locale: string, wine: { showPrice?: boolean; formats: { price?: number }[] }) =>
  wine.showPrice ? Array.from(new Set(wine.formats.flatMap((f) => (f.price ? [f.price] : [])))).map((price) => `${formatNumber(locale, price)} MDL`.replace(/ /g, "\u00a0")).join(" · ") : "";

export const formatLitres = (locale: string, litres: number) => `${new Intl.NumberFormat(intlLocale(locale), { minimumFractionDigits: 1, maximumFractionDigits: 2 }).format(litres)} ${locale === "ru" ? "л" : "L"}`;

export const formatAlcohol = (locale: string, alcohol: number) =>
  `${new Intl.NumberFormat(intlLocale(locale), { style: "percent", maximumFractionDigits: 1 }).format(alcohol / 100)} ${locale === "ru" ? "об." : "vol."}`;

export const formatDate = (locale: string, iso: string) =>
  new Intl.DateTimeFormat(intlLocale(locale), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
