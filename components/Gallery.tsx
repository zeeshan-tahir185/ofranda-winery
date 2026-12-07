"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowIcon } from "./Icons";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Gallery({ images, alts = [], alt, previous, next }: { images: string[]; alts?: string[]; alt: string; previous: string; next: string }) {
  const [index, setIndex] = useState(0);
  const start = useRef<number | null>(null);
  const count = images.length;
  const go = (i: number) => setIndex((i + count) % count);

  if (count < 2) {
    return (
      <div className="gallery">
        <div className="gallery__frame">
          <Image src={images[0]} alt={alts[0] || alt} fill priority sizes="(max-width: 1280px) 100vw, 1200px" />
        </div>
      </div>
    );
  }

  return (
    <div
      className="gallery"
      role="region"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(index - 1);
        if (e.key === "ArrowRight") go(index + 1);
      }}
    >
      <div
        className="gallery__frame"
        onPointerDown={(e) => {
          start.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (start.current === null) return;
          const dx = e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
        }}
      >
        <div className="gallery__track" style={{ transform: `translateX(${-index * 100}%)` }}>
          {images.map((src, i) => (
            <div className="gallery__slide" key={src + i} aria-hidden={i !== index}>
              <Image src={src} alt={alts[i] || (i === 0 ? alt : `${alt} · ${i + 1}`)} fill priority={i === 0} sizes="(max-width: 1280px) 100vw, 1200px" draggable={false} />
            </div>
          ))}
        </div>
        <button type="button" className="gallery__arrow gallery__arrow--prev" aria-label={previous} onClick={() => go(index - 1)}>
          <ArrowIcon className="gallery__icon" />
        </button>
        <button type="button" className="gallery__arrow gallery__arrow--next" aria-label={next} onClick={() => go(index + 1)}>
          <ArrowIcon className="gallery__icon" />
        </button>
        <span className="gallery__count" aria-live="polite">
          {pad(index + 1)} / {pad(count)}
        </span>
      </div>
      <div className="gallery__dots">
        {images.map((src, i) => (
          <button
            type="button"
            key={src + i}
            className={i === index ? "gallery__dot is-active" : "gallery__dot"}
            aria-label={`${i + 1} / ${count}`}
            aria-current={i === index || undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
    </div>
  );
}
