import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { BiodyvinMark, EcocertMark, EuLeaf } from "@/components/Logo";
import { ArrowIcon } from "@/components/Icons";
import { alternates, getDict } from "@/lib/i18n";
import { certDocs, certificates } from "@/lib/content";
import { getSiteMedia } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

const formatDate = (locale: string, iso: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

const formatHa = (locale: string, ha: number) =>
  `${new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(ha)} ${locale === "ru" ? "га" : "ha"}`;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const c = getDict(locale).certPage;
  return { title: c.title, description: c.description, alternates: alternates(locale, "/certifications") };
}

export default async function CertificationsPage({ params }: Params) {
  const { locale } = await params;
  const t = getDict(locale);
  const c = t.certPage;
  const media = await getSiteMedia();
  const a = c.archive;
  const groups = (["bdv", "eco"] as const).map((type) => ({ type, docs: certDocs.filter((d) => d.type === type).sort((x, y) => Number(y.year) - Number(x.year)) }));
  return (
    <>
      <PageHero locale={locale} eyebrow={t.cert.eyebrow} image={media.certPageHero} crumbs={[{ label: c.title }]} />

      <section className="certs paper" data-tone="light">
        <div className="certs__inner">
          {groups.map((g) => (
            <section key={g.type} className={`cdocs cdocs--${g.type}`} aria-label={g.type === "bdv" ? a.bdv : a.eco}>
              <header className="cdocs__head" data-reveal>
                <div className="cdocs__logo">
                  {g.type === "bdv" ? (
                    <BiodyvinMark className="bdv-mark" />
                  ) : (
                    <>
                      <EcocertMark className="eco-mark" />
                      <EuLeaf className="eu-mark" code={certificates.ecocert.code} />
                    </>
                  )}
                </div>
                <div>
                  <p className="cert-row__kicker">{g.type === "bdv" ? t.cert.bdvKicker : `${t.cert.organic} · ${t.cert.since}`}</p>
                  {g.type !== "bdv" && <h2 className="cert-row__title">{certificates.ecocert.code}</h2>}
                  <p className="body">{g.type === "bdv" ? c.biodyvin : c.ecocert}</p>
                </div>
              </header>
              <ul className="cdocs__list">
                {g.docs.map((d) => (
                  <li key={d.file} className="cdoc" data-reveal>
                    <div className="cdoc__year">
                      <p className="allw__ylabel">{a.label}</p>
                      <p className="allw__y">{d.year}</p>
                    </div>
                    <div className="cdoc__body">
                      <p className="cdoc__kicker">
                        {d.type === "bdv" ? a.bdv : a.eco} · {a.no} {d.number}
                      </p>
                      <h3 className="cdoc__title">{d.type === "bdv" ? a.stages[d.stage - 1] : a.ecoTitle}</h3>
                      <p className="cdoc__meta">
                        {d.type === "bdv"
                          ? `${formatHa(locale, d.hectares)} · ${a.issued} ${formatDate(locale, d.issued)}`
                          : `${a.valid} ${formatDate(locale, d.from)} – ${formatDate(locale, d.to)}`}
                      </p>
                    </div>
                    <a className="cert-row__link cdoc__pdf" href={d.file} target="_blank" rel="noreferrer">
                      {a.pdf}
                      <ArrowIcon className="link__arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
