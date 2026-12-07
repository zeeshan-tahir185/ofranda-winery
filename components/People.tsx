import { getDict } from "@/lib/i18n";
import { altOf, getSiteMedia, getTimeline } from "@/lib/data";
import Title from "./Title";
import PeopleSlides from "./PeopleSlides";
import { ArrowIcon } from "./Icons";
import StoryNext from "./StoryNext";

export default async function People({ locale }: { locale: string }) {
  const d = getDict(locale);
  const media = await getSiteMedia();
  const photos = media.slides;
  const p = d.people;
  const timeline = await getTimeline("people", locale);
  return (
    <section className="people" id="people" data-tone="dark">
      <PeopleSlides photos={photos} alts={photos.map((src) => altOf(media, src, locale))} />
      <div className="people__shade" />
      <div className="grain" />

      <div className="people__grid">
        <div className="people__text">
          <p className="eyebrow eyebrow--light" data-reveal>
            {p.eyebrow}
          </p>
          <Title lines={p.title} className="title--xl title--light" />
          <p className="body body--light" data-reveal>
            {p.text}
          </p>
          <p className="signature" data-reveal>
            <strong>{p.owner}</strong>
            <em>{p.role}</em>
          </p>
          <a href={`/${locale}/our-story`} className="link link--light" data-reveal>
            {p.link}
            <ArrowIcon className="link__arrow" />
          </a>
        </div>
      </div>

      <div className="story">
        <p className="story__title" data-reveal>
          {p.storyTitle}
        </p>
        <div className="story__rail">
          <ol className="story__track">
            {timeline.map((t, i) => (
              <li key={t.year + i} data-reveal style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="story__year">{t.year}</span>
                <i className="story__dot" />
                <p>{t.text}</p>
              </li>
            ))}
            <li className="story__more" data-reveal style={{ transitionDelay: "0.5s" }}>
              <span className="story__year">
                <em>…</em>
              </span>
              <i className="story__dot" />
              <p>
                <em>{p.more}</em>
              </p>
            </li>
          </ol>
          <StoryNext label={d.ui.next} />
        </div>
      </div>
    </section>
  );
}
