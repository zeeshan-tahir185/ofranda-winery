import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";
import { getLegal } from "@/lib/legal";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const doc = getLegal(locale, "legal-information");
  return pageMeta(locale, "/legal-information", doc.title, doc.description);
}

export default async function Page({ params }: Params) {
  const { locale } = await params;
  return <LegalPage locale={locale} doc={getLegal(locale, "legal-information")} />;
}
