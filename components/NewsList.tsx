"use client";

import { useState, type ReactNode } from "react";

export default function NewsList({
  categories,
  label,
  items,
  pager,
}: {
  categories: { key: string; label: string }[];
  label: string;
  items: { category: string; onPage: boolean; node: ReactNode }[];
  pager: ReactNode;
}) {
  const [active, setActive] = useState("all");
  const shown = active === "all" ? items.filter((p) => p.onPage) : items.filter((p) => p.category === active);

  return (
    <>
      <div className="tabs" role="tablist" aria-label={label}>
        {categories.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={active === c.key}
            className={active === c.key ? "tab is-active" : "tab"}
            onClick={() => setActive(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="nrows nrows--archive">{shown.map((p) => p.node)}</div>
      {active === "all" && pager}
    </>
  );
}
