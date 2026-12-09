"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { isQrPage } from "./Analytics";
import { PrivacyIcon } from "./Icons";
import type { Dict } from "@/lib/i18n";

type Choice = "all" | "essential" | "custom";
type Prefs = { analytics: boolean; marketing: boolean };

const ID_KEY = "ofranda-consent-id";
const ID_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

const readId = () => {
  try {
    return localStorage.getItem(ID_KEY) || "";
  } catch {
    return "";
  }
};

const makeId = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(10));
  const chars = Array.from(bytes, (b) => ID_CHARS[b % ID_CHARS.length]).join("");
  return `${chars.slice(0, 5)}-${chars.slice(5)}`;
};

const record = (choice: Choice, prefs: Prefs, locale: string, consentId: string) => {
  try {
    fetch("/api/consent-records", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ choice, analytics: prefs.analytics, marketing: prefs.marketing, locale, consentId }),
      keepalive: true,
    }).catch(() => {});
  } catch {}
};

export default function CookieConsent({ t }: { t: Dict["consent"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({ analytics: true, marketing: true });
  const [consentId, setConsentId] = useState("");

  useEffect(() => {
    let stored: Prefs | null = null;
    try {
      const raw = localStorage.getItem("ofranda-consent");
      if (raw) {
        const saved = JSON.parse(raw);
        stored = { analytics: Boolean(saved.analytics), marketing: Boolean(saved.marketing) };
      }
    } catch {}
    if (stored) setPrefs(stored);
    else setOpen(true);
    setConsentId(readId());

    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-cookie-settings]")) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const save = (choice: Choice) => {
    const value: Prefs =
      choice === "all" ? { analytics: true, marketing: true } : choice === "essential" ? { analytics: false, marketing: false } : prefs;
    try {
      localStorage.setItem("ofranda-consent", JSON.stringify({ ...value, at: Date.now(), version: 1 }));
    } catch {}
    setPrefs(value);
    let id = readId();
    if (!id) {
      id = makeId();
      try {
        localStorage.setItem(ID_KEY, id);
      } catch {}
    }
    setConsentId(id);
    window.dispatchEvent(new CustomEvent("ofranda-consent", { detail: { ...value, consentId: id } }));
    record(choice, value, (pathname ?? "").split("/")[1] || "", id);
    setOpen(false);
  };

  if (isQrPage(pathname)) return null;

  return (
    <>
      <div className={`consent ${open ? "is-open" : ""}`} role="dialog" aria-label={t.label} aria-hidden={!open}>
        <p className="consent__title">{t.title}</p>
        <p className="consent__text">{t.text}</p>

        <div className="consent__prefs">
          <label>
            <input type="checkbox" checked disabled />
            <span>{t.necessary}</span>
          </label>
          <label>
            <input type="checkbox" checked={prefs.analytics} onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))} />
            <span>{t.analytics}</span>
          </label>
          <label>
            <input type="checkbox" checked={prefs.marketing} onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))} />
            <span>{t.marketing}</span>
          </label>
        </div>

        <div className="consent__actions">
          <button type="button" className="btn btn--solid btn--sm" onClick={() => save("all")}>
            {t.acceptAll}
          </button>
          <button type="button" className="btn btn--line btn--sm" onClick={() => save("essential")}>
            {t.reject}
          </button>
          <button type="button" className="btn btn--text" onClick={() => save("custom")}>
            {t.save}
          </button>
        </div>
        {consentId && (
          <p className="consent__id">
            {t.idLabel}: <span>{consentId}</span>
          </p>
        )}
      </div>

      <button type="button" className="privacy-fab" aria-label={t.fab} onClick={() => setOpen(true)}>
        <PrivacyIcon />
      </button>
    </>
  );
}
