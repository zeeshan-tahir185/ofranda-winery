import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";
import { getLegal } from "@/lib/legal";
import { getSiteMedia } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const doc = getLegal(locale, "privacy-policy");
  return pageMeta(locale, "/privacy-policy", doc.title, doc.description, { images: [(await getSiteMedia()).privacyShare] });
}

export default async function Page({ params }: Params) {
  const { locale } = await params;
  return <LegalPage locale={locale} doc={getLegal(locale, "privacy-policy")} />;
}
