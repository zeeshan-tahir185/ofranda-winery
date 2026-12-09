import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Certifications from "@/components/Certifications";
import Wines from "@/components/Wines";
import People from "@/components/People";
import Land from "@/components/Land";
import Process from "@/components/Process";
import News from "@/components/News";
import JsonLd from "@/components/JsonLd";
import ChapterRail from "@/components/ChapterRail";
import { site } from "@/lib/content";
import type { Metadata } from "next";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getSiteMedia, getSocialLinks, getWines } from "@/lib/data";
import { graph, organization, website, wineList } from "@/lib/schema";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return pageMeta(locale, "", undefined, t.meta.description, { keywords: t.meta.keywords, images: [(await getSiteMedia()).homeShare] });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const media = await getSiteMedia();
  const social = await getSocialLinks();
  const wines = await getWines(locale);
  return (
    <>
      <JsonLd
        data={graph(
          organization(t, social.map((s) => s.href), media.heroPhoto || "/media/hero-poster.jpg"),
          website(locale, t),
          wineList(locale, t.collectionPage.pageTitle, wines, `${site.url}/${locale}`),
        )}
      />
      <Hero locale={locale} />
      <div className="duo duo--mist">
        <div className="duo__bg" aria-hidden="true" style={{ ["--duo-photo" as string]: `url("/_next/image?url=${encodeURIComponent(media.philosophyPhoto)}&w=1920&q=75")` }} />
        <Philosophy locale={locale} />
        <Certifications locale={locale} />
      </div>
      <Wines locale={locale} />
      <People locale={locale} />
      <Land locale={locale} />
      <Process locale={locale} />
      <News locale={locale} />
      <ChapterRail
        chapters={[
          { id: "philosophy", label: t.nav.philosophy },
          { id: "certified", label: t.nav.certifications },
          { id: "wines", label: t.nav.wines },
          { id: "people", label: t.nav.story },
          { id: "land", label: t.nav.land },
          { id: "process", label: t.process.title, tone: "dark" },
          { id: "news", label: t.nav.news },
        ]}
      />
    </>
  );
}
