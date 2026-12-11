import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Breadcrumbs } from "@/components/PageHero";
import Title from "@/components/Title";
import VintageRow from "@/components/VintageRow";
import { ArrowIcon } from "@/components/Icons";
import { formatAlcohol, formatPrices, getDict } from "@/lib/i18n";
import { mainAlcohol } from "@/lib/content";
import { getSiteMedia, getWines } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import { graph, wineList } from "@/lib/schema";
import { site } from "@/lib/content";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const c = getDict(locale).collectionPage;
  const media = await getSiteMedia();
  return pageMeta(locale, "/wines", c.pageTitle, c.description, { images: [media.winesShare] });
}

export default async function WinesPage({ params }: Params) {
  const { locale } = await params;
  const d = getDict(locale);
  const c = d.collectionPage;
  const t = d.wine;
  const items = await getWines(locale);
  const years = Array.from(new Set(items.map((w) => w.vintage))).sort((a, b) => Number(b) - Number(a));
  const groups = years.map((year) => ({ year, wines: items.filter((w) => w.vintage === year) }));

  return (
    <article className="allw paper" data-tone="light">
      <JsonLd data={graph(wineList(locale, c.pageTitle, groups.flatMap((g) => g.wines), `${site.url}/${locale}/wines`))} />
      <header className="allw__head">
        <Breadcrumbs locale={locale} items={[{ label: c.pageTitle }]} />
        <p className="eyebrow" data-reveal>
          {d.winesSection.eyebrow}
        </p>
        <Title lines={d.winesSection.title} as="h1" className="title--xl" />
      </header>

      {groups.map((g) => (
        <section key={g.year} className="allw__year" aria-labelledby={`vintage-${g.year}`}>
          <div className="allw__yhead">
            <div className="allw__ystick">
              <p className="allw__ylabel">{c.vintage}</p>
              <h2 className="allw__y" id={`vintage-${g.year}`}>
                {g.year}
              </h2>
            </div>
          </div>

          <VintageRow count={g.wines.length} label={`${c.vintage} ${g.year}`} next={t.next}>
            {g.wines.map((w) => {
              const alcohol = mainAlcohol(w);
              const price = formatPrices(locale, w);
              const inner = (
                <>
                  <span className="wcard__stage">
                    <Image src={w.image} alt={w.imageAlt || `${w.name} ${w.vintage}`} width={w.imageSize?.[0] ?? 380} height={w.imageSize?.[1] ?? 1400} sizes="(max-width: 767px) 120px, 160px" className="wcard__img" />
                  </span>
                  <span className="wcard__name">{w.name}</span>
                  <span className="wcard__meta">{[w.vintage, alcohol !== undefined ? formatAlcohol(locale, alcohol) : ""].filter(Boolean).join(" · ")}</span>
                  {price && <span className="wcard__price">{price}</span>}
                  {w.page ? (
                    <span className="wcard__cta">
                      {t.discover}
                      <ArrowIcon className="link__arrow" />
                    </span>
                  ) : (
                    <span className="wcard__soon">{t.soon}</span>
                  )}
                </>
              );
              return (
                <li key={w.slug} className="wcard">
                  {w.page ? (
                    <a href={`/${locale}/wines/${w.slug}`} className="wcard__link">
                      {inner}
                    </a>
                  ) : (
                    <div className="wcard__link is-soon">{inner}</div>
                  )}
                </li>
              );
            })}
          </VintageRow>
        </section>
      ))}
    </article>
  );
}
