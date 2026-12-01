import { certificates } from "@/lib/content";
import { getDict } from "@/lib/i18n";
import { ArrowIcon } from "./Icons";
import { BiodyvinMark, EcocertMark, EuLeaf } from "./Logo";

export default function Certifications({ locale }: { locale: string }) {
  const { ecocert, biodyvin } = certificates;
  const c = getDict(locale).cert;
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
              <EuLeaf className="eu-mark" code={ecocert.code} />
            </div>
            <div className="badge-card__body">
              <p className="badge-card__kicker">
                {c.organic} · {c.since}
              </p>
              <p className="badge-card__big">{ecocert.code}</p>
              <p className="badge-card__text">{c.ecoText}</p>
              <a className="badge-card__link" href={ecocert.link} target="_blank" rel="noreferrer">
                {c.ecoLink}
                <ArrowIcon className="link__arrow" />
              </a>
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
              <a className="badge-card__link" href={biodyvin.pdf} target="_blank" rel="noreferrer">
                {c.bdvLink}
                <ArrowIcon className="link__arrow" />
              </a>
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
