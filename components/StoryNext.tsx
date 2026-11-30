"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowIcon } from "./Icons";

export default function StoryNext({ label }: { label: string }) {
  const btn = useRef<HTMLButtonElement>(null);
  const [end, setEnd] = useState(false);

  const track = () => btn.current?.closest(".story")?.querySelector<HTMLElement>(".story__track") ?? null;

  useEffect(() => {
    const el = track();
    if (!el) return;
    const check = () => {
      const items = el.querySelectorAll("li");
      const last = items[items.length - 1];
      if (!last) return;
      setEnd(last.getBoundingClientRect().left - el.getBoundingClientRect().left <= 8 || el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
    };
    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  const move = () => {
    const el = track();
    const item = el?.querySelector("li");
    if (!el || !item) return;
    el.scrollBy({ left: item.getBoundingClientRect().width, behavior: "smooth" });
  };

  return (
    <button type="button" ref={btn} className="story__next" aria-label={label} onClick={move} hidden={end}>
      <ArrowIcon />
    </button>
  );
}
