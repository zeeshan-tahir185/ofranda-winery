"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function PeopleSlides({ photos, alts = [], interval = 2500 }: { photos: string[]; alts?: string[]; interval?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(1);

  useEffect(() => {
    const el = root.current;
    if (!el || photos.length < 2) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      if (timer) return;
      timer = setInterval(() => {
        setActive((i) => {
          const next = (i + 1) % photos.length;
          setSeen((s) => Math.max(s, next + 1));
          return next;
        });
      }, interval);
    };
    const stop = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
    };
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { rootMargin: "100px" });
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, [photos.length, interval]);

  return (
    <div className="pslides" ref={root} aria-hidden="true">
      {photos.map((src, i) => (
        <div key={src} className={`pslides__item ${i === active ? "is-on" : ""}`}>
          {i < Math.max(seen + 1, 2) && <Image src={src} alt={alts[i] ?? ""} fill sizes="100vw" />}
        </div>
      ))}
    </div>
  );
}
