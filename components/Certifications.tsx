import { getCertificates } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import { ArrowIcon } from "./Icons";
import { BiodyvinMark, EcocertMark, EuLeaf } from "./Logo";

export default async function Certifications({ locale }: { locale: string }) {
  const { ecocertLink, biodyvinPdf } = await getCertificates();
  const d = getDict(locale);
  const c = d.cert;
  return (
    <section className="cert cert--plain" id="certified" data-tone="light">
      <div className="cert__inner">
        <p className="cert__rule" data-reveal>
          <span>{c.eyebrow}</span>
        </p>

        <div className="cert__cards">
          <article className="badge-card badge-card--eco" data-reveal>
            <div className="badge-card__logo">
              <EcocertMark className="eco-mark" />
              <EuLeaf className="eu-mark" code={d.company.ecocertCode} />
            </div>
            <div className="badge-card__body">
              <p className="badge-card__kicker">
                {c.organic} · {c.since}
              </p>
              <p className="badge-card__big">{d.company.ecocertCode}</p>
              <p className="badge-card__text">{c.ecoText}</p>
              {ecocertLink && (
                <a className="badge-card__link" href={ecocertLink} target="_blank" rel="noreferrer">
                  {c.ecoLink}
                  <ArrowIcon className="link__arrow" />
                </a>
              )}
            </div>
          </article>

          <article className="badge-card badge-card--bdv" data-reveal style={{ transitionDelay: "0.15s" }}>
            <div className="badge-card__logo">
              <BiodyvinMark className="bdv-mark" />
            </div>
            <div className="badge-card__body">
              <p className="badge-card__kicker">{c.bdvKicker}</p>
              <p className="badge-card__big">{c.bdvStage}</p>
              <p className="badge-card__text">{c.bdvText}</p>
              {biodyvinPdf && (
                <a className="badge-card__link" href={biodyvinPdf} target="_blank" rel="noreferrer">
                  {c.bdvLink}
                  <ArrowIcon className="link__arrow" />
                </a>
              )}
            </div>
          </article>
        </div>

        <a href={`/${locale}/certifications`} className="link cert__more" data-reveal>
          {c.more}
          <ArrowIcon className="link__arrow" />
        </a>
      </div>
    </section>
  );
}
