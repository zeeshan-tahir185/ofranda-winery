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
import { contact, site } from "@/lib/content";
import { getDict } from "@/lib/i18n";
import { getSiteMedia } from "@/lib/data";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const media = await getSiteMedia();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Winery",
          name: site.name,
          url: `${site.url}/${locale}`,
          logo: `${site.url}/icon.svg`,
          email: contact.email,
          telephone: contact.phoneHref,
          description: t.company.tagline,
          address: {
            "@type": "PostalAddress",
            streetAddress: "46 Dumbrăvii Str",
            addressLocality: "Stăuceni",
            addressRegion: "Chișinău",
            postalCode: "MD-4839",
            addressCountry: "MD",
          },
        }}
      />
      <Hero locale={locale} />
      <div className="duo duo--mist">
        <div className="duo__bg" aria-hidden="true" style={{ ["--duo-photo" as string]: `url("${media.philosophyPhoto}")` }} />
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
