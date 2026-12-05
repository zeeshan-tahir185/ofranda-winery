import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsList from "@/components/NewsList";
import NewsRow from "@/components/NewsRow";
import Pager from "@/components/Pager";
import { alternates, getDict } from "@/lib/i18n";
import { locales } from "@/lib/content";
import { getNewsCategories, getPosts, newsPageSize, newsPages } from "@/lib/data";

type Params = { params: Promise<{ locale: string; page: string }> };

const pageNumber = (page: string) => (/^\d+$/.test(page) ? Number(page) : 0);

export async function generateStaticParams() {
  const pages = newsPages(await getPosts("en"));
  return locales.flatMap((locale) => Array.from({ length: Math.max(pages - 1, 0) }, (_, i) => ({ locale, page: String(i + 2) })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, page } = await params;
  const t = getDict(locale);
  const n = t.news;
  return { title: `${n.pageTitle} · ${t.ui.page} ${page}`, description: `${n.description} ${t.ui.page} ${page}.`, alternates: alternates(locale, `/news/page/${page}`) };
}

export default async function NewsArchive({ params }: Params) {
  const { locale, page } = await params;
  const t = getDict(locale);
  const posts = await getPosts(locale);
  const categories = await getNewsCategories(locale);
  const pages = newsPages(posts);
  const current = pageNumber(page);
  if (current < 2 || current > pages) notFound();
  const start = 1 + (current - 2) * newsPageSize;
  const onPage = new Set(posts.slice(start, start + newsPageSize).map((p) => p.slug));

  return (
    <section className="archive paper" data-tone="light">
      <div className="article__inner">
        <header className="archive__head">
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
