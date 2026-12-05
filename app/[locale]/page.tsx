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
import { getSiteMedia, getSocialLinks } from "@/lib/data";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { keywords: getDict(locale).meta.keywords };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const media = await getSiteMedia();
  const social = await getSocialLinks();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${site.url}/#organization`,
              name: site.name,
              legalName: t.company.companyName,
              url: site.url,
              logo: { "@type": "ImageObject", url: `${site.url}/icon.svg` },
              email: t.company.email,
              telephone: t.company.phone.replace(/[^\d+]/g, ""),
              sameAs: social.map((s) => s.href),
            },
            {
              "@type": "Winery",
              "@id": `${site.url}/#winery`,
              name: site.name,
              url: `${site.url}/${locale}`,
              image: `${site.url}/media/hero-poster.jpg`,
              description: t.meta.description,
              email: t.company.email,
              telephone: t.company.phone.replace(/[^\d+]/g, ""),
              parentOrganization: { "@id": `${site.url}/#organization` },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Str. Dumbrăvii 46",
                addressLocality: "Stăuceni",
                addressRegion: "mun. Chișinău",
                postalCode: "MD-4839",
                addressCountry: "MD",
              },
            },
            {
              "@type": "WebSite",
              "@id": `${site.url}/#website`,
              name: site.name,
              url: `${site.url}/${locale}`,
              inLanguage: locale,
              publisher: { "@id": `${site.url}/#organization` },
            },
          ],
        }}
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
