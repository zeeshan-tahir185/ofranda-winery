import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { notFound } from "next/navigation";
import NewsArchive from "@/components/NewsArchive";
import { getDict } from "@/lib/i18n";
import { getPosts, newsShareImage } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const n = getDict(locale).news;
  return pageMeta(locale, "/news", n.pageTitle, n.description, { images: [await newsShareImage(locale)] });
}

export default async function NewsPage({ params }: Params) {
  const { locale } = await params;
  if (!(await getPosts(locale)).length) notFound();
  return <NewsArchive locale={locale} current={1} />;
}
