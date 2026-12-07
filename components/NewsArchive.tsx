import NewsList from "@/components/NewsList";
import NewsRow from "@/components/NewsRow";
import Pager from "@/components/Pager";
import JsonLd from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { getDict } from "@/lib/i18n";
import { site } from "@/lib/content";
import { getNewsCategories, getPosts, newsPageSize, newsPages } from "@/lib/data";
import { graph, postList } from "@/lib/schema";
import { newsPageHref } from "@/components/Pager";

export default async function NewsArchive({ locale, current }: { locale: string; current: number }) {
  const t = getDict(locale);
  const posts = await getPosts(locale);
  const categories = await getNewsCategories(locale);
  const pages = newsPages(posts);
  const start = (current - 1) * newsPageSize;
  const shown = posts.slice(start, start + newsPageSize);
  const onPage = new Set(shown.map((p) => p.slug));
  const title = current > 1 ? `${t.news.pageTitle} · ${t.ui.page} ${current}` : t.news.pageTitle;

  return (
    <section className="archive paper" data-tone="light">
      <JsonLd data={graph(postList(locale, title, shown, `${site.url}${newsPageHref(locale, current)}`))} />
      <div className="article__inner">
        <header className="archive__head">
          <Breadcrumbs locale={locale} items={current > 1 ? [{ label: t.news.pageTitle, href: `/${locale}/news` }, { label: `${t.ui.page} ${current}` }] : [{ label: t.news.pageTitle }]} />
          <p className="eyebrow">{t.news.eyebrow}</p>
          <h1 className="title archive__title">{t.news.pageTitle}</h1>
          <p className="article__lead">{t.news.intro}</p>
        </header>
        <NewsList
          label={t.ui.categories}
          categories={[{ key: "all", label: t.news.categories.all }, ...categories.filter((c) => posts.some((p) => p.category === c.key))]}
          items={posts.map((p) => ({
            category: p.category,
            onPage: onPage.has(p.slug),
            node: <NewsRow key={p.slug} post={p} locale={locale} />,
          }))}
          pager={<Pager locale={locale} pages={pages} current={current} />}
        />
      </div>
    </section>
  );
}
