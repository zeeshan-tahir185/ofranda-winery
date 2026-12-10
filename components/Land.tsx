import Image from "next/image";
import { mapUrl } from "@/lib/content";
import { altOf, getSiteMedia } from "@/lib/data";
import { getDict } from "@/lib/i18n";
import { videoFrame } from "@/lib/videoFrame";
import { PinIcon } from "./Icons";

export default async function Land({ locale }: { locale: string }) {
  const l = getDict(locale).land;
  const media = await getSiteMedia();
  const frame = media.landVideo ? await videoFrame(media.landVideo) : "";
  return (
    <section className="land screen" id="land" data-tone="dark" aria-labelledby="land-title">
      <div className="land__bg">
        {media.landVideo ? (
          <>
            {frame && <img className="land__video" src={frame} alt="" loading="lazy" />}
            <video className="land__video" autoPlay muted loop playsInline preload="metadata">
              <source src={media.landVideo} type="video/mp4" />
            </video>
          </>
        ) : (
          <Image src={media.landPhoto} alt={altOf(media, media.landPhoto, locale) || l.alt} fill sizes="100vw" className="land__still" />
        )}
      </div>
      <div className="land__shade" />
      <div className="grain" />

      <h2 className="sr-only" id="land-title">
        {l.eyebrow}
      </h2>
      <div className="land__inner">
        <dl className="land__facts" data-reveal>
          {l.facts.map((f, i) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                {i === l.facts.length - 1 ? (
                  <a className="land__value land__map" href={mapUrl} target="_blank" rel="noreferrer">
                    {f.value}
                    <PinIcon className="ico" />
                  </a>
                ) : (
                  <span className="land__value">{f.value}</span>
                )}
                {"note" in f && f.note ? <span className="land__note">{f.note}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
