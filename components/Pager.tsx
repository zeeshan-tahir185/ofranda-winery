import { getDict } from "@/lib/i18n";
import { ArrowIcon } from "./Icons";

export const newsPageHref = (locale: string, page: number) => (page <= 1 ? `/${locale}/news` : `/${locale}/news/page/${page}`);

export default function Pager({ locale, pages, current }: { locale: string; pages: number; current?: number }) {
  if (pages < 2) return null;
  const ui = getDict(locale).ui;
  const list = Array.from({ length: pages }, (_, i) => i + 1);
  const prev = current && current > 1 ? current - 1 : null;
  const next = current ? (current < pages ? current + 1 : null) : 2;
  return (
    <nav className="pager" aria-label={ui.pages}>
      {prev ? (
        <a className="pager__step pager__step--prev" href={newsPageHref(locale, prev)} aria-label={ui.previous}>
          <ArrowIcon className="pager__icon" />
        </a>
      ) : (
        <span className="pager__step pager__step--prev is-off" aria-hidden="true">
          <ArrowIcon className="pager__icon" />
        </span>
      )}
      <ol className="pager__list">
        {list.map((n) => (
          <li key={n}>
            <a href={newsPageHref(locale, n)} className={n === current ? "pager__num is-active" : "pager__num"} aria-current={n === current ? "page" : undefined}>
              {n}
            </a>
          </li>
        ))}
      </ol>
      {next ? (
        <a className="pager__step" href={newsPageHref(locale, next)} aria-label={ui.next}>
          <ArrowIcon className="pager__icon" />
        </a>
      ) : (
        <span className="pager__step is-off" aria-hidden="true">
          <ArrowIcon className="pager__icon" />
        </span>
      )}
    </nav>
  );
}
