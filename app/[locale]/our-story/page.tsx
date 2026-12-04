import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Title from "@/components/Title";
import { Logo } from "@/components/Logo";
import { alternates, getDict } from "@/lib/i18n";
import { getPeople, getSiteMedia } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return { title: t.story.title, description: t.story.description, alternates: alternates(locale, "/our-story") };
}

export default async function OurStory({ params }: Params) {
  const { locale } = await params;
  const t = getDict(locale);
  const p = t.people;
  const people = await getPeople(locale);
  const media = await getSiteMedia();
  const [lead, ...more] = t.story.quotes;
  return (
    <>
      <PageHero locale={locale} eyebrow={p.eyebrow} title={p.title} image={media.storyHero} crumbs={[{ label: t.story.title }]} />

      <section className="sintro paper" data-tone="light">
        <div className="sintro__inner" data-reveal>
          <Logo className="sintro__logo" />
          <p className="sintro__lead">{p.text}</p>
        </div>
      </section>

      <section className="founder paper" data-tone="light">
        <div className="founder__inner">
          <div className="founder__photo" data-reveal>
            <Image src={media.founderPhoto} alt={p.owner} fill quality={90} sizes="(max-width: 767px) 92vw, 46vw" />
          </div>
          <figure className="founder__text" data-reveal>
            <p className="eyebrow">{t.story.role}</p>
            <h2 className="founder__name">{p.owner}</h2>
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
          <Image src={media.founderPhotoSmall} alt="" fill quality={90} sizes="100vw" />
        </div>
        <div className="statement__inner" data-reveal>
          <blockquote className="statement__quote">
            <p>{p.quote}</p>
          </blockquote>
          <span className="statement__rule" />
          <p className="statement__text">{p.text2}</p>
          <p className="statement__sign">
            <strong>{p.owner}</strong>
            <em>{t.story.role}</em>
          </p>
        </div>
      </section>

      <section className="journey paper" data-tone="light">
        <div className="journey__inner">
          <header className="journey__head">
            <p className="eyebrow" data-reveal>
              {p.storyTitle}
            </p>
            <Title lines={t.story.chronicle} className="title--xl journey__title" />
          </header>
          <ol className="journey__list">
            {p.timeline.map((item, i) => (
              <li key={item.year} className="journey__item" data-reveal style={{ transitionDelay: `${(i % 2) * 0.08}s` }}>
                <span className="journey__year">{item.year}</span>
                <span className="journey__dot" />
                <p className="journey__text">{item.text}</p>
              </li>
            ))}
            <li className="journey__item journey__item--more" data-reveal>
              <span className="journey__year">…</span>
              <span className="journey__dot" />
              <p className="journey__text">
                <em>{p.more}</em>
              </p>
            </li>
          </ol>
        </div>
      </section>

      {people.length > 0 && (
        <section className="crew paper" data-tone="light">
          <div className="crew__inner">
            <Title lines={t.story.team} className="title--xl crew__title" />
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
