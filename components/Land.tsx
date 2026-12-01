import Image from "next/image";
import { landMedia } from "@/lib/content";
import { getDict } from "@/lib/i18n";

export default function Land({ locale }: { locale: string }) {
  const l = getDict(locale).land;
  return (
    <section className="land screen" id="land" data-tone="dark" aria-labelledby="land-title">
      <div className="land__bg">
        {landMedia.video ? (
          <video className="land__video" autoPlay muted loop playsInline preload="metadata" poster={landMedia.poster}>
            <source src={landMedia.video} type="video/mp4" />
          </video>
        ) : (
          <Image src={landMedia.poster} alt={l.alt} fill sizes="100vw" className="land__still" />
        )}
      </div>
      <div className="land__shade" />
      <div className="grain" />

      <h2 className="sr-only" id="land-title">
        {l.eyebrow}
      </h2>
      <div className="land__inner">
        <dl className="land__facts" data-reveal>
          {l.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                <span className="land__value">{f.value}</span>
                {"note" in f && f.note ? <span className="land__note">{f.note}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
