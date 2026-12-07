import type { WineView } from "@/lib/data";
import { mainAlcohol } from "@/lib/content";
import { formatAlcohol, getDict } from "@/lib/i18n";
import Cellar, { type CellarItem } from "./Cellar";

export default function Collection({ items, locale }: { items: WineView[]; locale: string }) {
  const d = getDict(locale);
  const t = d.wine;

  const data: CellarItem[] = items.map((wine) => {
    const alcohol = mainAlcohol(wine);
    const specs = alcohol === undefined ? [] : [{ label: t.labels.alcohol, value: formatAlcohol(locale, alcohol) }];
    return {
      slug: wine.slug,
      name: wine.name,
      vintage: wine.vintage,
      type: wine.type || t.style,
      edition: wine.edition ?? (wine.limited ? t.edition : undefined),
      grapes: wine.grapes,
      summary: wine.summary,
      notes: wine.notes,
      tint: wine.tint,
      specs,
      organic: wine.organic ? d.company.ecocertCode : undefined,
      biodynamic: wine.biodynamic,
      href: !wine.page ? undefined : `/${locale}/wines/${wine.slug}`,
      image: wine.image,
      imageAlt: wine.imageAlt,
      imageSize: wine.imageSize,
    };
  });

  return <Cellar items={data} label={d.winesSection.railLabel} discover={t.discover} soon={t.soon} notesTitle={t.vinification} skip={t.skip} next={t.next} />;
}
