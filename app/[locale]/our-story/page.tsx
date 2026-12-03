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

      <section className="founder paper" data-tone="light">
        <div className="founder__inner">
          <div className="founder__photos" data-reveal>
            <div className="founder__photo founder__photo--main">
              <Image src={media.founderPhoto} alt={p.owner} fill quality={90} sizes="(max-width: 767px) 92vw, 44vw" />
            </div>
            <div className="founder__photo founder__photo--side">
              <Image src={media.founderPhotoSmall} alt="" fill quality={90} sizes="(max-width: 767px) 50vw, 22vw" />
            </div>
          </div>
          <figure className="founder__text" data-reveal>
            <Logo className="founder__logo" />
            <blockquote className="founder__quote">
              <p>{lead}</p>
            </blockquote>
            {more.map((quote) => (
              <blockquote key={quote} className="founder__quote founder__quote--more">
                <p>{quote}</p>
              </blockquote>
            ))}
            <figcaption className="founder__name">
              <strong>{p.owner}</strong>
              <em>{t.story.role}</em>
            </figcaption>
          </figure>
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

      <section className="chronicle" data-tone="dark">
        <div className="chronicle__inner">
          <div className="chronicle__head">
            <p className="eyebrow eyebrow--light" data-reveal>
              {p.storyTitle}
            </p>
            <Title lines={t.story.chronicle} className="title--xl title--light" />
          </div>
          <ol className="chronicle__list">
            {p.timeline.map((item, i) => (
              <li key={item.year} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
                <span className="chronicle__year">{item.year}</span>
                <p>{item.text}</p>
              </li>
            ))}
            <li data-reveal>
              <span className="chronicle__year">…</span>
              <p>
                <em>{p.more}</em>
              </p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
