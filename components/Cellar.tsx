"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CertBadges } from "./Logo";
import { ArrowIcon } from "./Icons";

export type CellarItem = {
  slug: string;
  name: string;
  vintage: string;
  type: string;
  edition?: string;
  grapes: string;
  summary?: string;
  notes: string[];
  specs: { label: string; value: string }[];
  organic?: string;
  biodynamic?: boolean;
  href?: string;
  image: string;
  imageAlt?: string;
  imageSize?: [number, number];
  tint: string;
};

type Props = {
  items: CellarItem[];
  label: string;
  discover: string;
  soon: string;
  notesTitle: string;
  skip: string;
  next: string;
};

const lines = (name: string) => {
  const words = name.toUpperCase().split(" ");
  const out: string[] = [];
  for (const w of words) {
    const last = out[out.length - 1];
    if (last && (last + " " + w).length <= 10) out[out.length - 1] = last + " " + w;
    else out.push(w);
  }
  return out;
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function Cellar({ items, label, discover, soon, notesTitle, skip, next }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = items.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const row = strip.current;
    const narrow = window.matchMedia("(max-width: 767px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      if (narrow.matches) {
        if (row) setActive(Math.min(n - 1, Math.round(row.scrollLeft / Math.max(1, row.clientWidth))));
        return;
      }
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      if (span <= 0) return;
      const p = Math.min(1, Math.max(0, -r.top / span));
      setActive(Math.min(n - 1, Math.floor(p * n)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    row?.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      row?.removeEventListener("scroll", onScroll);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [n]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const row = strip.current;
    if (row && window.matchMedia("(max-width: 767px)").matches) {
      row.scrollTo({ left: i * row.clientWidth, behavior: "smooth" });
      return;
    }
    const span = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (span * (i + 0.5)) / n;
    const lenis = (window as unknown as { lenis?: { scrollTo(y: number, o?: object): void } | null }).lenis;
    if (lenis) lenis.scrollTo(top, { duration: 1.4 });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  const leave = () => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().bottom + window.scrollY;
    const lenis = (window as unknown as { lenis?: { scrollTo(y: number, o?: object): void } | null }).lenis;
    if (lenis) lenis.scrollTo(top, { duration: 1.6 });
    else window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div className="cellar" ref={track} style={{ ["--count" as string]: n }}>
      <div className="cellar__frame">
        <div className="cellar__slides" ref={strip}>
          {items.map((w, i) => {
            const name = lines(w.name);
            const longest = Math.max(...name.map((l) => l.length));
            return (
              <article key={w.slug} className="cellar__slide" style={{ ["--tint" as string]: w.tint }} data-on={i === active || undefined} aria-hidden={i !== active || undefined}>
                <div className="cellar__bg" />
                <p className="cellar__count">
                  {pad(i + 1)}
                  <span>{pad(n)}</span>
                </p>
                <h3 className="cellar__name" data-lines={name.length} style={{ ["--fs" as string]: `${Math.min(16, 68 / (longest * 0.74)).toFixed(2)}vw` }}>
                  {name.map((l, k) => (
                    <span key={l} className="cellar__line">
                      <span style={{ ["--d" as string]: `${0.08 * k}s` }}>{l}</span>
                    </span>
                  ))}
                </h3>

                <div className="cellar__bottle" style={w.imageSize ? { aspectRatio: `${w.imageSize[0]} / ${w.imageSize[1]}` } : undefined}>
                  <span className="cellar__glow" />
                  <Image src={w.image} alt={w.imageAlt || `${w.name} ${w.vintage}`} width={w.imageSize?.[0] ?? 380} height={w.imageSize?.[1] ?? 1400} sizes="(max-width: 767px) 160px, 260px" className="cellar__img" />
                </div>

                <div className="cellar__info">
                  <p className="cellar__type">
                    {w.type} <i>{w.vintage}</i>
                  </p>
                  <p className="cellar__grapes">{w.grapes}</p>
                  {w.summary && <p className="cellar__summary">{w.summary}</p>}
                  {w.href ? (
                    <a href={w.href} className="cellar__more" tabIndex={i === active ? 0 : -1}>
                      <span>{discover}</span>
                      <ArrowIcon className="link__arrow" />
                    </a>
                  ) : (
                    <p className="cellar__soon">{soon}</p>
                  )}
                </div>

                <div className="cellar__side">
                  {w.edition && (
                    <p className="cellar__edition">
                      {w.edition.split(" · ").map((part) => (
                        <span key={part}>{part}</span>
                      ))}
                    </p>
                  )}
                  {w.specs.length > 0 && (
                    <dl className="cellar__specs">
                      {w.specs.map((s) => (
                        <div key={s.label}>
                          <dt>{s.label}</dt>
                          <dd>{s.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {w.notes.length > 0 && <p className="cellar__notes-title">{notesTitle}</p>}
                  {w.notes.length > 0 && (
                    <ul className="cellar__notes">
                      {w.notes.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  )}
                  <CertBadges biodynamic={w.biodynamic} code={w.organic} className="cellar__certs" />
                </div>
              </article>
            );
          })}
        </div>

        <nav className="cellar__nav" aria-label={label}>
          {items.map((w, i) => (
            <button key={w.slug} type="button" onClick={() => go(i)} className={i === active ? "is-on" : undefined} aria-current={i === active || undefined}>
              <span className="cellar__nav-num">{pad(i + 1)}</span>
              <span className="cellar__nav-name">{w.name}</span>
            </button>
          ))}
          <span className="cellar__skip-row">
            <button type="button" className="cellar__skip" onClick={leave}>
              <span>{skip}</span>
              <ArrowIcon className="cellar__skip-icon" />
            </button>
          </span>
        </nav>

        <button type="button" className="cellar__next" aria-label={next} onClick={() => go(active + 1)} hidden={active >= n - 1}>
          <ArrowIcon />
        </button>
      </div>
    </div>
  );
}
