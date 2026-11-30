"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronIcon } from "./Icons";

export default function VintageRow({ children, count, label, next }: { children: ReactNode; count: number; label: string; next: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [end, setEnd] = useState(false);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const check = () => setEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 4);
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const move = () => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    el.scrollBy({ left: card.offsetWidth + gap, behavior: "smooth" });
  };

  return (
    <div className={`vrow ${count > 1 ? "vrow--multi" : ""}`}>
      <ul className="vrow__track" ref={track} aria-label={label}>
        {children}
      </ul>
      {count > 1 && (
        <button type="button" className="vrow__next" aria-label={next} onClick={move} hidden={end}>
          <ChevronIcon />
        </button>
      )}
    </div>
  );
}
