import { Breadcrumbs } from "@/components/PageHero";
import JsonLd from "@/components/JsonLd";
import ShareBar from "@/components/ShareBar";
import Gallery from "@/components/Gallery";
import NewsRow from "@/components/NewsRow";
import Pager from "@/components/Pager";
import { formatDate, getDict } from "@/lib/i18n";
import { site } from "@/lib/content";
import type { PostView } from "@/lib/data";

export default function NewsArticle({
  post,
  more,
  locale,
  pages,
  current,
}: {
  post: PostView;
  more: PostView[];
  locale: string;
  pages: number;
  current?: number;
}) {
  const t = getDict(locale);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.text,
          datePublished: post.iso,
          inLanguage: locale,
          image: post.image.startsWith("http") ? post.image : `${site.url}${post.image}`,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` } },
          dateModified: post.iso,
          mainEntityOfPage: `${site.url}/${locale}/news/${post.slug}`,
        }}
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
            <p className="article__lead">{post.text}</p>
          </header>
          <Gallery images={[post.image, ...post.gallery]} alt={post.title} previous={t.ui.previous} next={t.ui.next} />
          <div className="article__body">
            {post.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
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
              <Pager locale={locale} pages={pages} current={current} />
            </section>
          )}
        </div>
      </article>
    </>
  );
}
