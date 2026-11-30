"use client";

import { useEffect, useRef, useState } from "react";

type Chapter = { id: string; label: string; tone?: "dark" | "light" };

const numerals = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export default function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(-1);
  const rail = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const toneAt = (y: number, current: number) => {
      if (current >= 0 && chapters[current].tone) {
        const el = document.getElementById(chapters[current].id);
        const r = el?.getBoundingClientRect();
        if (r && y >= r.top && y < r.bottom) return chapters[current].tone!;
      }
      let t = "light";
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((s) => {
        const r = s.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) t = s.dataset.tone || "light";
      });
      return t;
    };
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      const els = chapters.map((c) => document.getElementById(c.id));
      let current = -1;
      els.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) current = i;
      });
      setActive(current);

      rail.current?.querySelectorAll<HTMLElement>("[data-part]").forEach((part) => {
        const r = part.getBoundingClientRect();
        part.classList.toggle("is-light", toneAt(r.top + r.height / 2, current) === "light");
      });

      const first = els[0];
      const last = els[els.length - 1];
      if (first && last && fill.current) {
        const start = first.getBoundingClientRect().top + window.scrollY - mid;
        const end = last.getBoundingClientRect().bottom + window.scrollY - mid;
        const p = Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)));
        fill.current.style.transform = `scaleY(${p.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [chapters]);

  useEffect(() => {
    window.dispatchEvent(new Event("scroll"));
  }, [active]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY;
    const lenis = (window as unknown as { lenis?: { scrollTo: (y: number) => void } }).lenis;
    if (lenis) lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <nav ref={rail} className={`chrail${active >= 0 ? " is-on" : ""}`} aria-hidden="true">
      <span className="chrail__num" data-part key={active}>
        {active >= 0 ? numerals[active] : ""}
      </span>
      <span className="chrail__track">
        <span className="chrail__fill" ref={fill} />
        {chapters.map((c, i) => (
          <button
            key={c.id}
            type="button"
            tabIndex={-1}
            data-part
            className={`chrail__dot${i === active ? " is-active" : ""}${i < active ? " is-past" : ""}`}
            style={{ top: `${(i / (chapters.length - 1)) * 100}%` }}
            onClick={() => go(c.id)}
          />
        ))}
      </span>
      <span className="chrail__label" data-part key={`l${active}`}>
        {active >= 0 ? chapters[active].label : ""}
      </span>
    </nav>
  );
}
