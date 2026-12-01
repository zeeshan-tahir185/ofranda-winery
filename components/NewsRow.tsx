import type { PostView } from "@/lib/data";
import { formatDate, getDict } from "@/lib/i18n";
import { ArrowIcon } from "./Icons";

export default function NewsRow({ post, locale, heading = "h2" }: { post: PostView; locale: string; heading?: "h2" | "h3" }) {
  const t = getDict(locale);
  const Heading = heading;
  return (
    <a href={`/${locale}/news/${post.slug}`} className="nrow">
      <span className="nrow__meta">
        <span>{t.news.categories[post.category]}</span>
        <time dateTime={post.iso}>{formatDate(locale, post.iso)}</time>
      </span>
      <Heading className="nrow__title">{post.title}</Heading>
      <ArrowIcon className="nrow__arrow" />
    </a>
  );
}
