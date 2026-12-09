import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";
import { getLegal } from "@/lib/legal";
import { getSiteMedia } from "@/lib/data";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const doc = getLegal(locale, "cookie-policy");
  return pageMeta(locale, "/cookie-policy", doc.title, doc.description, { images: [(await getSiteMedia()).cookieShare] });
}

export default async function Page({ params }: Params) {
  const { locale } = await params;
  return <LegalPage locale={locale} doc={getLegal(locale, "cookie-policy")} />;
}
