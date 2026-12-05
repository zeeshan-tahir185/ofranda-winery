"use client";

import { useNotFoundText } from "@/components/NotFoundText";

export default function NotFound() {
  const t = useNotFoundText();
  if (!t) return null;
  return (
    <main className="el el-missing">
      <p className="el-missing__code">404</p>
      <h1 className="el-missing__title">
        {t.title[0]} {t.title[1]}
      </h1>
      <p>{t.body}</p>
      <a href={`/${t.locale}`}>{t.back}</a>
    </main>
  );
}
