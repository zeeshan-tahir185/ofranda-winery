import { Breadcrumbs } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import ShareBar from "@/components/ShareBar";
import Gallery from "@/components/Gallery";
import NewsRow from "@/components/NewsRow";
import { ArrowIcon } from "@/components/Icons";
import { formatDate, getDict } from "@/lib/i18n";
import type { PostView } from "@/lib/data";
import { article, graph } from "@/lib/schema";

const blocks = (body: string[]) =>
  body.flatMap((part) => {
    const out: { tag: "h2" | "h3" | "p"; text: string }[] = [];
    let para: string[] = [];
    const flush = () => {
      if (para.length) out.push({ tag: "p", text: para.join(" ") });
      para = [];
    };
    for (const line of part.split(/\r?\n/)) {
      const m = line.match(/^\s*(#{1,3})\s+(.+)$/);
      if (m) {
        flush();
        out.push({ tag: m[1].length === 3 ? "h3" : "h2", text: m[2].trim() });
      } else para.push(line);
    }
    flush();
    return out;
  });

const same = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();

export default function NewsArticle({
  post,
  more,
  locale,
}: {
  post: PostView;
  more: PostView[];
  locale: string;
}) {
  const t = getDict(locale);
  return (
    <>
      <JsonLd
        data={graph(
          article(locale, t, post),
        )}
      />
      <article className="article paper" data-tone="light">
        <div className="article__inner">
          <header className="article__head">
            <Breadcrumbs locale={locale} items={[{ label: t.news.pageTitle, href: `/${locale}/news` }, { label: post.title }]} />
            <p className="post__meta">
              <span>{post.categoryLabel}</span>
              <time dateTime={post.iso}>{formatDate(locale, post.iso)}</time>
            </p>
            <h1 className="title article__title">{post.title}</h1>
            {post.text && same(post.text) !== same(post.title) && <p className="article__lead">{post.text}</p>}
          </header>
          <Gallery images={[post.image, ...post.gallery]} alts={[post.imageAlt, ...post.galleryAlts]} alt={post.title} previous={t.ui.previous} next={t.ui.next} />
          <div className="article__body">
            {blocks(post.body).map((b, i) => (b.tag === "h2" ? <h2 key={i}>{b.text}</h2> : b.tag === "h3" ? <h3 key={i}>{b.text}</h3> : <p key={i}>{b.text}</p>))}
            <ShareBar title={post.title} t={t.ui} />
          </div>

          {more.length > 0 && (
            <section className="more">
              <h2 className="more__title">{t.ui.moreNews}</h2>
              <div className="nrows">
                {more.map((n) => (
                  <NewsRow key={n.slug} post={n} locale={locale} heading="h3" />
                ))}
              </div>
              <a href={`/${locale}/news`} className="link more__all">
                {t.ui.allNewsLink}
                <ArrowIcon className="link__arrow" />
              </a>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
