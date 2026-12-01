import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ELabelView from "@/components/ELabelView";
import { locales, site } from "@/lib/content";
import { getLabel, getWines } from "@/lib/data";
import { getDict } from "@/lib/i18n";

type Params = { params: Promise<{ locale: string; slug: string; lot: string }> };

export async function generateStaticParams() {
  const items = await getWines("en");
  return locales.flatMap((locale) => items.flatMap((w) => w.labels.map((l) => ({ locale, slug: w.slug, lot: l.key }))));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug, lot } = await params;
  const found = await getLabel(locale, slug, lot);
  if (!found) return {};
  return {
    metadataBase: new URL(site.url),
    title: `${found.wine.name} ${found.wine.vintage} · ${found.label.lot} — ${getDict(locale).eLabel.title}`,
    robots: { index: false, follow: false },
  };
}

export default async function ELabelLotPage({ params }: Params) {
  const { locale, slug, lot } = await params;
  const found = await getLabel(locale, slug, lot);
  if (!found) notFound();
  return <ELabelView locale={locale} wine={found.wine} label={found.label} />;
}
