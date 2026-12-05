"use client";

import { useNotFoundText } from "@/components/NotFoundText";

export default function NotFound() {
  const t = useNotFoundText();
  if (!t) return null;
  return (
    <section className="missing paper" data-tone="light">
      <p className="missing__code">404</p>
      <h1 className="title title--xl">
        {t.title[0]} <em>{t.title[1]}</em>
      </h1>
      <p className="body">{t.body}</p>
      <a href={`/${t.locale}`} className="link">
        {t.back}
      </a>
    </section>
  );
}
