import { getDict } from "@/lib/i18n";
import { preload } from "react-dom";
import { getSiteMedia } from "@/lib/data";

export default async function Hero({ locale }: { locale: string }) {
  const t = getDict(locale);
  const media = await getSiteMedia();
  const poster = `/_next/image?url=${encodeURIComponent(media.heroPhoto)}&w=1920&q=75`;
  preload(poster, { as: "image", fetchPriority: "high" });
  const h = t.hero;
  return (
    <section className="hero" id="top" data-tone="dark">
      <div className="hero__media">
        {media.heroVideo ? (
          <video
            className="hero__video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={poster}
          >
            <source src={media.heroMobileVideo} type="video/mp4" media="(max-width: 767px)" />
            <source src={media.heroVideo} type="video/mp4" />
          </video>
        ) : (
          <img className="hero__video" src={poster} alt="" fetchPriority="high" />
        )}
        <div className="hero__shade" />
        <div className="grain" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow intro" style={{ ["--d" as string]: "0.2s" }}>
          {h.eyebrow[0]} <span>·</span> {h.eyebrow[1]}
        </p>
        <h1 className="hero__title">
          <span className="intro-line">
            <span style={{ ["--d" as string]: "0.35s" }}>{h.line1}</span>
          </span>
          <span className="intro-line">
            <span style={{ ["--d" as string]: "0.5s" }}>
              <em>{h.line2[0]}</em>
              {h.line2[1]}
            </span>
          </span>
        </h1>
        <p className="hero__sub intro" style={{ ["--d" as string]: "0.9s" }}>
          {h.sub} &nbsp;·&nbsp; {t.company.ecocertCode}
        </p>
      </div>

      <div className="hero__foot intro" style={{ ["--d" as string]: "1.2s" }}>
        <a href="#philosophy" className="scroll-cue" aria-label={t.ui.scrollDown}>
          <i />
        </a>
      </div>
    </section>
  );
}
