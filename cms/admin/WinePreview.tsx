"use client";

import { useFormFields, useTranslation } from "@payloadcms/ui";
import { langs } from "../../lib/textmap";

export const WinePreview = () => {
  const slug = useFormFields(([fields]) => fields.slug?.value as string | undefined);
  const pageLive = useFormFields(([fields]) => Boolean(fields.pageLive?.value));
  const labelLive = useFormFields(([fields]) => Boolean(fields.labelLive?.value));
  const { i18n } = useTranslation();
  const isRo = i18n.language === "ro";
  if (!slug) return null;
  const groups = [
    { label: isRo ? "Banner pe pagina principală" : "Main page banner", href: (lang: string) => `/${lang}#wines`, on: true },
    { label: isRo ? "Pagina vinului" : "Wine page", href: (lang: string) => `/${lang}/wines/${slug}`, on: pageLive },
    { label: isRo ? "Eticheta electronică" : "E-label", href: (lang: string) => `/${lang}/e-label/${slug}`, on: labelLive },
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
