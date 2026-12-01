import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Title from "@/components/Title";
import { Logo } from "@/components/Logo";
import { alternates, getDict } from "@/lib/i18n";
import { getPeople } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

const photos = ["/media/story-cellar.jpg", "/media/story-vineyard.jpg"];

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
  return (
    <>
      <PageHero locale={locale} eyebrow={p.eyebrow} title={p.title} image="/media/harvest.jpg" crumbs={[{ label: t.story.title }]} />

      {t.story.quotes.map((quote, i) => (
        <section key={i} className={`voice${i % 2 ? " voice--right" : ""}`} data-tone="light">
          <div className="voice__photo">
            <Image src={photos[i % photos.length]} alt="" fill sizes="(max-width: 767px) 100vw, 70vw" />
          </div>
          <figure className="voice__text" data-reveal>
            <Logo className="voice__logo" />
            <blockquote className="voice__quote">
              <p>{quote}</p>
            </blockquote>
            <figcaption className="voice__name">
              <strong>{p.owner}</strong>
              <em>{t.story.role}</em>
            </figcaption>
          </figure>
        </section>
      ))}

      {people.length > 0 && (
        <section className="crew paper" data-tone="light">
          <div className="crew__inner">
            <Title lines={t.story.team} className="title--xl crew__title" />
            <ul className="crew__grid">
              {people.map((person, i) => (
                <li key={person.name + i} className="crew__card" data-reveal style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
                  <div className="crew__photo">
                    <Image src={person.photo} alt={person.name} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" />
                  </div>
                  {person.quote && (
                    <blockquote className="crew__quote">
                      <p>{person.quote}</p>
                    </blockquote>
                  )}
                  <p className="crew__name">
                    <strong>{person.name}</strong>
                    {person.role && <em>{person.role}</em>}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="chronicle" data-tone="dark">
        <div className="chronicle__inner">
          <p className="eyebrow eyebrow--light" data-reveal>
            {p.storyTitle}
          </p>
          <Title lines={t.story.chronicle} className="title--xl title--light" />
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
