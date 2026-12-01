import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NewsArticle from "@/components/NewsArticle";
import { alternates } from "@/lib/i18n";
import { locales } from "@/lib/content";
import { getPosts, newsPages } from "@/lib/data";

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const posts = await getPosts("en");
  return locales.flatMap((locale) => posts.map((n) => ({ locale, slug: n.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = (await getPosts(locale)).find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.text,
    alternates: alternates(locale, `/news/${slug}`),
    openGraph: { type: "article", title: post.title, description: post.text, images: [post.image] },
  };
}

export default async function Article({ params }: Params) {
  const { locale, slug } = await params;
  const posts = await getPosts(locale);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const more = posts.filter((n) => n.slug !== slug).slice(0, 3);
  return <NewsArticle post={post} more={more} locale={locale} pages={newsPages(posts)} />;
}
