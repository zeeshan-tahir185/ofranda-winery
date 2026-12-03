import Image from "next/image";
import { getSiteMedia } from "@/lib/data";
import { getDict } from "@/lib/i18n";

export default async function Land({ locale }: { locale: string }) {
  const l = getDict(locale).land;
  const media = await getSiteMedia();
  return (
    <section className="land screen" id="land" data-tone="dark" aria-labelledby="land-title">
      <div className="land__bg">
        {media.landVideo ? (
          <video className="land__video" autoPlay muted loop playsInline preload="metadata" poster={media.landPhoto}>
            <source src={media.landVideo} type="video/mp4" />
          </video>
        ) : (
          <Image src={media.landPhoto} alt={l.alt} fill sizes="100vw" className="land__still" />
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
