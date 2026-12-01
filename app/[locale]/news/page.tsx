import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsArticle from "@/components/NewsArticle";
import { alternates, getDict } from "@/lib/i18n";
import { getPosts, newsPages } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const n = getDict(locale).news;
  return { title: n.pageTitle, description: n.description, alternates: alternates(locale, "/news") };
}

export default async function NewsPage({ params }: Params) {
  const { locale } = await params;
  const posts = await getPosts(locale);
  const [latest, ...rest] = posts;
  if (!latest) notFound();
  return <NewsArticle post={latest} more={rest.slice(0, 3)} locale={locale} pages={newsPages(posts)} current={1} />;
}
