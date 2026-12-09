import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Title from "@/components/Title";
import { getDict } from "@/lib/i18n";
import { altOf, getPeople, getSiteMedia, getTimeline } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return pageMeta(locale, "/our-story", t.story.title, t.story.description, { images: [(await getSiteMedia()).storyShare] });
}

export default async function OurStory({ params }: Params) {
  const { locale } = await params;
  const t = getDict(locale);
  const people = await getPeople(locale);
  const media = await getSiteMedia();
  const timeline = await getTimeline("story", locale);
  const [lead, ...more] = t.story.founderQuotes;
  return (
    <>
      <PageHero locale={locale} eyebrow={t.story.heroEyebrow} title={t.story.heroTitle} image={media.storyHero} alt={altOf(media, media.storyHero, locale)} crumbs={[{ label: t.story.title }]} />

      <section className="founder paper" data-tone="light">
        <div className="founder__inner">
          <div className="founder__photo" data-reveal>
            <Image src={media.founderPhoto} alt={altOf(media, media.founderPhoto, locale) || t.story.founderName} fill quality={90} sizes="(max-width: 767px) 92vw, 46vw" />
          </div>
          <figure className="founder__text" data-reveal>
            <p className="eyebrow">{t.story.founderRole}</p>
            <h2 className="founder__name">{t.story.founderName}</h2>
            <blockquote className="founder__quote">
              <p>{lead}</p>
            </blockquote>
            {more.map((quote) => (
              <p key={quote} className="founder__more">
                {quote}
              </p>
            ))}
          </figure>
        </div>
      </section>

      <section className="statement" data-tone="dark">
        <div className="statement__bg">
          <Image src={media.founderPhotoSmall} alt={altOf(media, media.founderPhotoSmall, locale)} fill quality={90} sizes="100vw" />
        </div>
        <div className="statement__inner" data-reveal>
          <blockquote className="statement__quote">
            <p>{t.story.quoteText}</p>
          </blockquote>
          <span className="statement__rule" />
          <p className="statement__text">{t.story.quoteParagraph}</p>
          <p className="statement__sign">
            <strong>{t.story.quoteName}</strong>
            <em>{t.story.quoteRole}</em>
          </p>
        </div>
      </section>

      <section className="journey paper" data-tone="light">
        <div className="journey__inner">
          <header className="journey__head">
            <p className="eyebrow" data-reveal>
              {t.story.timelineEyebrow}
            </p>
            <Title lines={t.story.timelineTitle} className="title--xl journey__title" />
          </header>
          <ol className="journey__list">
            {timeline.map((item, i) => (
              <li key={item.year + i} className="journey__item" data-reveal style={{ transitionDelay: `${(i % 2) * 0.08}s` }}>
                <span className="journey__year">{item.year}</span>
                <span className="journey__dot" />
                <p className="journey__text">{item.text}</p>
              </li>
            ))}
            <li className="journey__item journey__item--more" data-reveal>
              <span className="journey__year">…</span>
              <span className="journey__dot" />
              <p className="journey__text">
                <em>{t.story.timelineMore}</em>
              </p>
            </li>
          </ol>
        </div>
      </section>

      {people.length > 0 && (
        <section className="crew paper" data-tone="light">
          <div className="crew__inner">
            <Title lines={t.story.peopleTitle} className="title--xl crew__title" />
            <ul className={`crew__grid${people.length < 3 ? " crew__grid--few" : ""}`}>
              {people.map((person, i) => (
                <li key={person.alt + i} className="crew__card" data-reveal style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
                  <div className="crew__photo">
                    <Image src={person.photo} alt={person.alt} fill quality={90} sizes="(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 380px" />
                  </div>
                  <div className="crew__body">
                    {person.quote && (
                      <blockquote className="crew__quote">
                        <p>{person.quote}</p>
                      </blockquote>
                    )}
                    <p className="crew__name">
                      {person.name && <strong>{person.name}</strong>}
                      {person.role && person.role !== person.name && <em>{person.role}</em>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
