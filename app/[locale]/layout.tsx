import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { locales, site, type Locale } from "@/lib/content";
import { getDict } from "@/lib/i18n";
import Motion from "@/components/Motion";
import AgeGate from "@/components/AgeGate";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";
import { NotFoundText } from "@/components/NotFoundText";
import "../globals.css";
import { getSiteMedia } from "@/lib/data";

const serif = Cormorant_Garamond({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin", "latin-ext", "cyrillic"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  const brand = t.meta.title.split(/ [—|] /)[0];
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s — ${brand}` },
    description: t.meta.description,
    openGraph: {
      type: "website",
      siteName: brand,
      locale,
      images: [{ url: (await getSiteMedia()).homeShare }],
    },
    twitter: { card: "summary_large_image" },
    other: { "ahrefs-site-verification": "c3636a14b8c96ac6dd982ec156892f5ea9a154a08fd9ad4e2e247f946a02329d" },
  };
}

export const viewport: Viewport = {
  themeColor: "#faf8f3",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-K48NLX8V";

const gtmScript = `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};var c={};try{c=JSON.parse(localStorage.getItem("ofranda-consent")||"{}")}catch(e){}var a=c.analytics?"granted":"denied",m=c.marketing?"granted":"denied";gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",wait_for_update:500});gtag("consent","update",{analytics_storage:a,ad_storage:m,ad_user_data:m,ad_personalization:m});gtag("js",new Date());dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});`;

const gateScript = `try{var c=document.cookie.match(/(?:^|; )ofranda-age=([0-9]+)/),a=c?c[1]:null;try{a=a||localStorage.getItem("ofranda-age")}catch(e){}if(a&&+a>Date.now())document.documentElement.dataset.age="ok"}catch(e){}`;

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  const t = getDict(locale);
  const headerText = { nav: t.nav, language: t.ui.language, primary: t.ui.primary, secondary: t.ui.secondary, homeLabel: t.ui.homeLabel, menu: t.ui.menu, phone: t.company.phone, email: t.company.email };

  return (
    <html lang={locale} className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: gtmScript }} />
        <script defer src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script dangerouslySetInnerHTML={{ __html: gateScript }} />
        <script src="https://analytics.ahrefs.com/analytics.js" data-key="3AC+XYuXkLGLZXIc8hFEUA" async />
      </head>
      <body>
        <Motion />
        <AgeGate locale={locale} t={t.gate} langLabel={t.ui.language} />
        <Header locale={locale} t={headerText} />
        <main>
          <NotFoundText value={{ locale, ...t.notFound }}>{children}</NotFoundText>
        </main>
        <Footer locale={locale} />
        <CookieConsent t={t.consent} />
        <Analytics />
      </body>
    </html>
  );
}
