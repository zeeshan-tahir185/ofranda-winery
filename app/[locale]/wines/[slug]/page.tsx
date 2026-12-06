import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import ShareBar from "@/components/ShareBar";
import BottleTilt from "@/components/BottleTilt";
import Dossier, { type DossierTab } from "@/components/Dossier";
import TechIcon, { WarningIcon } from "@/components/TechIcon";
import { alternates, formatAlcohol, formatLitres, formatNumber, getDict } from "@/lib/i18n";
import { alcoholOf, locales, mainAlcohol, site } from "@/lib/content";
import { CertBadges, Logo } from "@/components/Logo";
import { ArrowIcon } from "@/components/Icons";
import { getWine, getWines } from "@/lib/data";
import { shorten } from "@/lib/seo";

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const items = await getWines("en");
  return locales.flatMap((locale) => items.filter((w) => w.page).map((w) => ({ locale, slug: w.slug })));
}

const nameLines = (name: string) => {
  const [first, ...more] = name.toUpperCase().split(" ");
  return more.length ? [first, more.join(" ")] : [first];
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const wine = await getWine(locale, slug);
  const page = wine?.page;
  if (!wine || !page) return {};
  const title = wine.seo?.title || `${wine.name} ${wine.vintage}`;
  const description = wine.seo?.description || shorten(page.summary);
  return {
    title,
    description,
    alternates: alternates(locale, `/wines/${slug}`),
    openGraph: { title, description, images: [wine.image] },
  };
}

const vinIcons = ["vinification", "fermentation", "extraction", "filtration", "ageing"];
const terroirIcons = ["origin", "altitude", "exposure", "yield", "soil"];
const servingIcons = ["temperature", "glass", "decant"];

export default async function WinePage({ params }: Params) {
  const { locale, slug } = await params;
  const wine = await getWine(locale, slug);
  const page = wine?.page;
  if (!wine || !page) notFound();
  const d = getDict(locale);
  const t = d.wine;
  const p = t.page;
  const lines = nameLines(wine.name);
  const longest = Math.max(...lines.map((l) => l.length));
  const harvest = Number(wine.vintage);
  const bottledYear = wine.bottled ? Number(wine.bottled.slice(0, 4)) : undefined;
  const ageing = page.ageing;
  const lastYear = Math.max(harvest + 6, ageing ? ageing[1] : 0);
  const years = Array.from({ length: lastYear - harvest + 1 }, (_, i) => harvest + i);
  const step = years.length > 9 ? 2 : 1;
  const windowStyle = ageing
    ? { top: `${((lastYear - ageing[1] + 0.5) / years.length) * 100}%`, height: `${((ageing[1] - ageing[0]) / years.length) * 100}%` }
    : undefined;
  const stage = (y: number) =>
    y === harvest ? "is-harvest" : y === bottledYear ? "is-bottled" : bottledYear && y < bottledYear ? "is-cellar" : "is-ahead";
  const others = (await getWines(locale)).filter((o) => o.slug !== wine.slug);

  const rows = (pairs: string[][], icons: string[]) =>
    pairs.map(([label, value], i) => ({ icon: icons[i] ?? "grapes", label, value: value || t.tbc, muted: !value }));

  const tabs: DossierTab[] = [
    { title: p.tabs[0], rows: rows(page.vinification, vinIcons) },
    { title: p.tabs[1], rows: rows(page.terroir, terroirIcons) },
  ];

  const facts = [
    { icon: "percent", label: t.labels.alcohol, value: alcoholOf(wine).map((a) => formatAlcohol(locale, a)).join(" · ") },
    { icon: "volume", label: t.labels.volume, value: wine.formats.map((f) => formatLitres(locale, f.litres)).join(" · ") },
    { icon: "bottles", label: t.labels.bottles, value: wine.formats.map((f) => formatNumber(locale, f.bottles)).join(" · ") },
    { icon: "lot", label: t.labels.lot, value: wine.formats.map((f) => f.lot).join(" · ") },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: `${wine.name} ${wine.vintage}`,
          description: page.summary,
          image: wine.image.startsWith("http") ? wine.image : `${site.url}${wine.image}`,
          brand: { "@type": "Brand", name: site.name },
          manufacturer: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name },
          url: `${site.url}/${locale}/wines/${wine.slug}`,
          sku: `${wine.slug}-${wine.vintage}`,
          category: "Wine",
          additionalProperty: [...facts.map((f) => [f.label, f.value]), ...page.vinification]
            .filter(([, v]) => v)
            .map(([name, value]) => ({ "@type": "PropertyValue", name, value })),
        }}
      />

      <section className="vp" data-tone="dark" style={{ ["--tint" as string]: wine.tint }}>
        <div className="vp__stage" data-tilt-host>
          <div className="vp__bg" />

          <div className="vp__crumbs">
            <Breadcrumbs light locale={locale} items={[{ label: d.nav.wines, href: `/${locale}#wines` }, { label: wine.name }]} />
          </div>

          <h1 className="vp__name" style={{ ["--fs" as string]: `${Math.min(17, 70 / (longest * 0.74)).toFixed(2)}vw`, ["--lines" as string]: lines.length }}>
            {lines.map((l, i) => (
              <span key={l} className="vp__line">
                <span style={{ animationDelay: `${0.15 + i * 0.1}s` }}>{l}</span>
              </span>
            ))}
            <span className="sr-only"> {wine.vintage}</span>
          </h1>

          <BottleTilt src={wine.image} alt={`${wine.name} ${wine.vintage}`} size={wine.imageSize} />

          <div className="vp__age" aria-label={p.ageing}>
            <p className="vp__age-title">{p.ageing}</p>
            <div className="vp__age-scale">
              {ageing && (
                <span className="vp__age-window" style={windowStyle}>
                  <span className="vp__age-note">
                    <span>{p.window}</span>
                    <b>{`${ageing[0]}–${ageing[1]}`}</b>
                  </span>
                </span>
              )}
              <ol>
                {years
                  .slice()
                  .reverse()
                  .map((y) => (
                    <li key={y} className={stage(y)}>
                      <span className="vp__age-year">{(y - harvest) % step === 0 || y === bottledYear ? y : ""}</span>
                      {y === harvest && <span className="vp__age-tag">{p.harvest}</span>}
                      {y === bottledYear && <span className="vp__age-tag">{p.bottled}</span>}
                    </li>
                  ))}
              </ol>
            </div>
          </div>

          <div className="vp__intro">
            <p className="vp__kicker">{wine.type || t.style}</p>
            <p className="vp__grapes">{wine.grapes}</p>
            <p className="vp__summary">{page.summary}</p>
            {page.vintageNote && <p className="vp__note">{page.vintageNote}</p>}
          </div>

          <div className="vp__character">
            {wine.limited ? (
              <p className="vp__edition">
                {t.edition.split(" · ").map((part) => (
                  <span key={part}>{part}</span>
                ))}
              </p>
            ) : (
              <p className="vp__label">{p.character}</p>
            )}
            <dl>
              <div>
                <dt>{p.profile}</dt>
                <dd className="vp__profile">
                  {page.character.profile.map((w) => (
                    <span key={w}>{w}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{p.body}</dt>
                <dd>
                  <span className="vp__body" aria-label={page.character.body}>
                    {p.bodyScale.map((s, i) => (
                      <span key={s} className={`${i < (wine.body ?? 0) ? "is-on" : ""} ${i === (wine.body ?? 0) - 1 ? "is-at" : ""}`}>
                        {s}
                      </span>
                    ))}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{p.segment}</dt>
                <dd>{page.character.segment}</dd>
              </div>
            </dl>
          </div>

          <ul className="vp__facts">
            {facts.map((f) => (
              <li key={f.label}>
                <TechIcon name={f.icon} className="vp__fact-icon" />
                <span>
                  <small>{f.label}</small>
                  {f.value}
                </span>
              </li>
            ))}
            {(wine.organic || wine.biodynamic) && (
              <li className="vp__leaf">
                <CertBadges biodynamic={wine.biodynamic} code={wine.organic ? d.company.ecocertCode : undefined} />
              </li>
            )}
          </ul>
        </div>
      </section>

      <section className="vp-more" data-tone="dark" style={{ ["--tint" as string]: wine.tint }}>
        <div className="vp-more__inner">
          <Dossier tabs={tabs} label={wine.name} />

          <div className="vp-acc">
            <details name="vp-acc">
              <summary>
                <span>{p.serving}</span>
              </summary>
              <dl className="vp-acc__rows">
                {page.serving.map(([label, value], i) => (
                  <div key={label}>
                    <TechIcon name={servingIcons[i]} className="vp-acc__icon" />
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details name="vp-acc">
              <summary>
                <span>{p.pairing}</span>
              </summary>
              <ul className="vp-acc__chips">
                {page.pairing.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </details>
            <details name="vp-acc">
              <summary>
                <span>{p.ingredients}</span>
              </summary>
              <p className="vp-acc__lead">{page.ingredients}</p>
              <dl className="vp-acc__table">
                <div>
                  <dt>{page.so2[0]}</dt>
                  <dd>{page.so2[1]}</dd>
                </div>
              </dl>
              <p className="vp-acc__sub">{p.per100}</p>
              <dl className="vp-acc__table">
                {page.nutrition.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details name="vp-acc">
              <summary>
                <span>{p.analytics}</span>
              </summary>
              <dl className="vp-acc__table">
                {page.analytics.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>

          <div className="vp-seal">
            <p className="vp__label">{p.responsible}</p>
            <ul className="vp-seal__warn">
              {t.warnings.map((w, i) => (
                <li key={w}>
                  <WarningIcon kind={i} className="vp-seal__icon" />
                  <span>{w}</span>
                </li>
              ))}
            </ul>
            <p className="vp-seal__addict">{t.addiction}</p>
            <ShareBar title={`${wine.name} ${wine.vintage}`} t={d.ui} />
          </div>
        </div>
      </section>

      <section className="vp-print" aria-hidden="true">
        <header className="vp-print__head">
          <Logo className="vp-print__logo" />
          <span>{site.url.replace(/^https?:\/\//, "")}/{locale}/wines/{wine.slug}</span>
        </header>
        <div className="vp-print__top">
          <Image src={wine.image} alt="" width={wine.imageSize?.[0] ?? 380} height={wine.imageSize?.[1] ?? 1400} sizes="120px" loading="eager" className="vp-print__bottle" />
          <div>
            <p className="vp-print__kicker">{wine.type || t.style}</p>
            <h2 className="vp-print__name">
              {wine.name} <em>{wine.vintage}</em>
            </h2>
            <p className="vp-print__grapes">{wine.grapes}</p>
            <p className="vp-print__summary">{page.summary}</p>
            {page.vintageNote && <p className="vp-print__note">{page.vintageNote}</p>}
            <dl className="vp-print__facts">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
              <div>
                <dt>{p.profile}</dt>
                <dd>{page.character.profile.join(" · ")}</dd>
              </div>
              <div>
                <dt>{p.body}</dt>
                <dd>{p.bodyScale[(wine.body ?? 1) - 1]}</dd>
              </div>
              <div>
                <dt>{p.segment}</dt>
                <dd>{page.character.segment}</dd>
              </div>
              {ageing && (
                <div>
                  <dt>{p.ageing}</dt>
                  <dd>{`${ageing[0]}–${ageing[1]}`}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
        <div className="vp-print__grid">
          {[
            { title: p.tabs[0], rows: tabs[0].rows.map((r) => [r.label, r.value]) },
            { title: p.tabs[1], rows: tabs[1].rows.map((r) => [r.label, r.value]) },
            { title: p.serving, rows: page.serving },
            { title: p.analytics, rows: page.analytics },
          ].map((block) => (
            <div key={block.title} className="vp-print__block">
              <h3>{block.title}</h3>
              <dl>
                {block.rows.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
          <div className="vp-print__block">
            <h3>{p.pairing}</h3>
            <p>{page.pairing.join(" · ")}</p>
          </div>
          <div className="vp-print__block">
            <h3>{p.ingredients}</h3>
            <p>{page.ingredients}</p>
            <dl>
              <div>
                <dt>{page.so2[0]}</dt>
                <dd>{page.so2[1]}</dd>
              </div>
            </dl>
            <p className="vp-print__sub">{p.per100}</p>
            <dl>
              {page.nutrition.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <footer className="vp-print__foot">
          <div>
            <h3>{p.responsible}</h3>
            <p>{t.warnings.join(" ")}</p>
            <p className="vp-print__addict">{t.addiction}</p>
          </div>
          {(wine.organic || wine.biodynamic) && <CertBadges biodynamic={wine.biodynamic} code={wine.organic ? d.company.ecocertCode : undefined} />}
        </footer>
      </section>

      <section className="vp-shelf" data-tone="dark" aria-labelledby="vp-shelf-title">
        <h2 className="vp-shelf__title" id="vp-shelf-title">
          {p.collection[0]} <em>{p.collection[1]}</em>
        </h2>
        <ul className="vp-shelf__row">
          {others.map((o) => {
            const inner = (
              <>
                <Image src={o.image} alt={`${o.name} ${o.vintage}`} width={o.imageSize?.[0] ?? 380} height={o.imageSize?.[1] ?? 1400} sizes="120px" className="vp-shelf__img" />
                <span className="vp-shelf__name">{o.name}</span>
                <span className="vp-shelf__meta">{[o.vintage, mainAlcohol(o) !== undefined ? formatAlcohol(locale, mainAlcohol(o)!) : ""].filter(Boolean).join(" · ")}</span>
              </>
            );
            return (
              <li key={o.slug}>
                {!o.page ? <div className="vp-shelf__item is-soon">{inner}</div> : <a href={`/${locale}/wines/${o.slug}`} className="vp-shelf__item">{inner}</a>}
              </li>
            );
          })}
        </ul>
        <div className="vp-shelf__foot">
          <a href={`/${locale}/wines`} className="link link--light">
            {t.allWines}
            <ArrowIcon className="link__arrow" />
          </a>
        </div>
      </section>
    </>
  );
}
