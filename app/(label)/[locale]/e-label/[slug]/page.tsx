import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ELabelView from "@/components/ELabelView";
import { locales, site } from "@/lib/content";
import { getLabel, getWines } from "@/lib/data";
import { getDict } from "@/lib/i18n";

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const items = await getWines("en");
  return locales.flatMap((locale) => items.filter((w) => w.labels.length).map((w) => ({ locale, slug: w.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = await getLabel(locale, slug);
  if (!found) return {};
  return {
    metadataBase: new URL(site.url),
    title: `${found.wine.name} ${found.wine.vintage} — ${getDict(locale).eLabel.title}`,
    robots: { index: false, follow: false },
  };
}

export default async function ELabelPage({ params }: Params) {
  const { locale, slug } = await params;
  const found = await getLabel(locale, slug);
  if (!found) notFound();
  return <ELabelView locale={locale} wine={found.wine} label={found.label} />;
}
