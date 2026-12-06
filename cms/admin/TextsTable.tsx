"use client";

import { useMemo, useState } from "react";
import { useField, useFormFields, useTranslation } from "@payloadcms/ui";
import type { JSONFieldClientComponent } from "payload";
import en from "../../lib/dict/en";
import ro from "../../lib/dict/ro";
import fr from "../../lib/dict/fr";
import de from "../../lib/dict/de";
import ru from "../../lib/dict/ru";
import { getPath, langs, type Lang, type TextContent } from "../../lib/textmap";
import { sectionRows, textSections } from "../../lib/text-sections";
import { rowNames } from "./rowNames";

const dicts = { ro, en, fr, de, ru };

const words = (key: string, ro: number) =>
  /^\d+$/.test(key)
    ? `#${Number(key) + 1}`
    : rowNames[key]?.[ro] ??
      key
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[-_]/g, " ")
        .replace(/^./, (c) => c.toUpperCase());

const rowLabel = (path: string, keys: string[], ro: number) => {
  const key = keys.find((k) => path === k || path.startsWith(`${k}.`)) ?? path.split(".")[0];
  const rest = path === key ? key.split(".").slice(-1) : path.slice(key.length + 1).split(".");
  const out: string[] = [];
  for (let i = 0; i < rest.length; i++) {
    const next = rest[i + 1];
    if ((rest[i] === "sections" || rest[i] === "body") && next !== undefined && /^\d+$/.test(next)) {
      out.push(`${rest[i] === "sections" ? (ro ? "Bloc" : "Block") : ro ? "Paragraf" : "Paragraph"} ${Number(next) + 1}`);
      i++;
    } else out.push(words(rest[i], ro));
  }
  return out.join(" · ") || words(path, ro);
};

export const TextsTable: JSONFieldClientComponent = ({ path }) => {
  const { value, setValue } = useField<TextContent>({ path });
  const sectionId = useFormFields(([fields]) => fields.section?.value as string | undefined);
  const { i18n } = useTranslation();
  const isRo = i18n.language === "ro";
  const [onlyMissing, setOnlyMissing] = useState(false);
  const [query, setQuery] = useState("");

  const section = textSections.find((s) => s.id === sectionId);
  const content: TextContent = value && typeof value === "object" ? value : {};

  const rows = useMemo(() => (section ? sectionRows(en, section).map(([p]) => p) : []), [section]);

  const cell = (p: string, lang: Lang) => {
    const saved = content[p]?.[lang];
    if (typeof saved === "string") return saved;
    const base = getPath(dicts[lang], p);
    return typeof base === "string" ? base : "";
  };

  const missingIn = (p: string) => langs.filter((lang) => !cell(p, lang).trim());
  const totalMissing = rows.reduce((n, p) => n + missingIn(p).length, 0);

  const q = query.trim().toLowerCase();
  const visible = rows.filter((p) => (!onlyMissing || missingIn(p).length > 0) && (!q || langs.some((lang) => cell(p, lang).toLowerCase().includes(q))));

  const update = (p: string, lang: Lang, text: string) => {
    const current: Partial<Record<Lang, string>> = {};
    for (const code of langs) current[code] = cell(p, code);
    setValue({ ...content, [p]: { ...current, [lang]: text } });
  };

  if (!section) return null;
  const hash = section.preview.startsWith("#") ? section.preview : "";
  const page = hash ? "" : section.preview;

  return (
    <div className="ot">
      {section.note && <p className="ot__note">{isRo ? section.note[1] : section.note[0]}</p>}
      <div className="ot__bar">
        <span className={`ot__count ${totalMissing ? "is-warn" : "is-ok"}`}>
          {totalMissing
            ? isRo
              ? `${totalMissing} traduceri lipsă`
              : `${totalMissing} missing translations`
            : isRo
              ? "Toate traducerile sunt completate"
              : "All translations are filled in"}
        </span>
        <label className="ot__toggle">
          <input type="checkbox" checked={onlyMissing} onChange={(e) => setOnlyMissing(e.target.checked)} />
          {isRo ? "Doar cele lipsă" : "Only missing"}
        </label>
        <input className="ot__search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={isRo ? "Caută text…" : "Search text…"} />
        <span className="ot__preview">
          {isRo ? "Previzualizare:" : "Preview:"}
          {langs.map((lang) => (
            <a key={lang} href={`/${lang}${page}${hash}`} target="_blank" rel="noreferrer">
              {lang.toUpperCase()}
            </a>
          ))}
        </span>
      </div>

      <div className="ot__table" role="table">
        <div className="ot__row ot__head" role="row">
          <span role="columnheader">{isRo ? "Element" : "Item"}</span>
          {langs.map((lang) => (
            <span key={lang} role="columnheader">
              {lang.toUpperCase()}
            </span>
          ))}
        </div>
        {visible.map((p) => (
          <div className="ot__row" role="row" key={p}>
            <span className="ot__label" role="rowheader" title={p}>
              {rowLabel(p, section.keys, i18n.language === "ro" ? 1 : 0)}
            </span>
            {langs.map((lang) => {
              const text = cell(p, lang);
              return (
                <label key={lang} className={`ot__cell ${text.trim() ? "" : "is-empty"}`} role="cell">
                  <span className="ot__lang">{lang.toUpperCase()}</span>
                  <textarea value={text} rows={1} onChange={(e) => update(p, lang, e.target.value)} />
                </label>
              );
            })}
          </div>
        ))}
        {!visible.length && <p className="ot__none">{isRo ? "Nimic de afișat." : "Nothing to show."}</p>}
      </div>
    </div>
  );
};
