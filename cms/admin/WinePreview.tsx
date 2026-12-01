"use client";

import { useFormFields, useTranslation } from "@payloadcms/ui";
import { langs } from "../../lib/textmap";

export const WinePreview = () => {
  const slug = useFormFields(([fields]) => fields.slug?.value as string | undefined);
  const pageLive = useFormFields(([fields]) => Boolean(fields.pageLive?.value));
  const labels = useFormFields(([fields]) =>
    Object.keys(fields)
      .filter((k) => /^labels\.\d+\.lot$/.test(k))
      .sort((a, b) => Number(a.split(".")[1]) - Number(b.split(".")[1]))
      .map((k) => ({ lot: String(fields[k]?.value ?? ""), live: Boolean(fields[k.replace(/lot$/, "live")]?.value) }))
      .filter((l) => l.lot && l.live)
      .map((l) => l.lot)
      .join("|"),
  );
  const { i18n } = useTranslation();
  const isRo = i18n.language === "ro";
  if (!slug) return null;
  const groups = [
    { label: isRo ? "Banner pe pagina principală" : "Main page banner", href: (lang: string) => `/${lang}#wines`, on: true },
    { label: isRo ? "Pagina vinului" : "Wine page", href: (lang: string) => `/${lang}/wines/${slug}`, on: pageLive },
    ...labels
      .split("|")
      .filter(Boolean)
      .map((lot) => ({
        label: `${isRo ? "Eticheta electronică" : "E-label"} · ${lot}`,
        href: (lang: string) => `/${lang}/e-label/${slug}/${lot.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
        on: true,
      })),
  ].filter((g) => g.on);
  return (
    <div className="wp">
      <p className="wp__title">{isRo ? "Previzualizare în fiecare limbă (după salvare)" : "Preview in each language (after saving)"}</p>
      {groups.map((g) => (
        <p key={g.label} className="wp__line">
          <span>{g.label}</span>
          {langs.map((lang) => (
            <a key={lang} href={g.href(lang)} target="_blank" rel="noreferrer">
              {lang.toUpperCase()}
            </a>
          ))}
        </p>
      ))}
    </div>
  );
};
