import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound, permanentRedirect } from "next/navigation";
import { getDict } from "@/lib/i18n";
import { locales } from "@/lib/content";
import { getPosts, newsPages, newsShareImage } from "@/lib/data";
import NewsArchive from "@/components/NewsArchive";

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
  return pageMeta(locale, `/news/page/${page}`, `${n.pageTitle} · ${t.ui.page} ${page}`, `${n.description} ${t.ui.page} ${page}.`, { images: [await newsShareImage(locale)] });
}

export default async function NewsArchivePage({ params }: Params) {
  const { locale, page } = await params;
  const current = pageNumber(page);
  if (current < 2) notFound();
  if (current > newsPages(await getPosts(locale))) permanentRedirect(`/${locale}/news`);
  return <NewsArchive locale={locale} current={current} />;
}
