"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-K48NLX8V";
const YM_ID = 114899165;

type Consent = { analytics: boolean; marketing: boolean };

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: ((...args: unknown[]) => void) & { a?: unknown[]; l?: number };
  }
}

export const isQrPage = (pathname: string | null) => !!pathname && /^\/[a-z]{2}\/e-label(\/|$)/.test(pathname);

const toGoogle = (c: Consent) => ({
  analytics_storage: c.analytics ? "granted" : "denied",
  ad_storage: c.marketing ? "granted" : "denied",
  ad_user_data: c.marketing ? "granted" : "denied",
  ad_personalization: c.marketing ? "granted" : "denied",
});

const loadYandex = () => {
  if (window.ym) return;
  const src = `https://mc.yandex.ru/metrika/tag.js?id=${YM_ID}`;
  const ym: NonNullable<Window["ym"]> = function () {
    (ym.a = ym.a || []).push(arguments);
  };
  ym.l = Date.now();
  window.ym = ym;
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
  ym(YM_ID, "init", { ssr: true, webvisor: true, clickmap: true, ecommerce: "dataLayer", referrer: document.referrer, url: location.href, accurateTrackBounce: true, trackLinks: true });
};

const storedConsent = (): Consent => {
  try {
    const raw = localStorage.getItem("ofranda-consent");
    if (raw) return { analytics: false, marketing: false, ...JSON.parse(raw) };
  } catch {}
  return { analytics: false, marketing: false };
};

export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (isQrPage(pathname)) return;
    if (storedConsent().analytics) loadYandex();
    const onConsent = (e: Event) => {
      if ((e as CustomEvent<Consent>).detail?.analytics) loadYandex();
    };
    window.addEventListener("ofranda-consent", onConsent);
    return () => window.removeEventListener("ofranda-consent", onConsent);
  }, [pathname]);

  useEffect(() => {
    if (!GTM_ID || isQrPage(pathname) || window.gtag) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer!.push(arguments);
    };

    const stored = storedConsent();

    window.gtag("consent", "default", { ...toGoogle({ analytics: false, marketing: false }), wait_for_update: 500 });
    window.gtag("consent", "update", toGoogle(stored));
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(script);

    const onConsent = (e: Event) => window.gtag?.("consent", "update", toGoogle((e as CustomEvent<Consent>).detail));
    window.addEventListener("ofranda-consent", onConsent);
    return () => window.removeEventListener("ofranda-consent", onConsent);
  }, [pathname]);

  return null;
}
