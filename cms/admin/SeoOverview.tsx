"use client";

import { useFormFields, useTranslation } from "@payloadcms/ui";
import { langs } from "../../lib/textmap";

type Kind = "post" | "wine";

const brands: Record<string, string> = { ro: "Crama OFRANDA", en: "OFRANDA Winery", fr: "Domaine OFRANDA", de: "Weingut OFRANDA", ru: "Винодельня OFRANDA" };

const clean = (s: string) => s.replace(/\s+/g, " ").trim();

const shorten = (text: string, max = 158) => {
  const c = clean(text);
  if (c.length <= max) return c;
  const cut = c.slice(0, max - 1);
  const sentence = cut.lastIndexOf(". ");
  if (sentence > max * 0.6) return cut.slice(0, sentence + 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–—-]$/, "")}…`;
};

const branded = (lang: string, title: string) => {
  const withBrand = `${title} — ${brands[lang]}`;
  return title && !/ofranda/i.test(title) && withBrand.length <= 60 ? withBrand : title;
};

const headings = (body: string) =>
  body
    .split(/\r?\n/)
    .map((line) => line.match(/^\s*(#{1,3})\s+(.+)$/))
    .filter((m): m is RegExpMatchArray => Boolean(m))
    .map((m) => ({ level: m[1].length === 3 ? "H3" : "H2", text: m[2].trim() }));

const words = {
  en: {
    title: "How this page appears on Google and Facebook",
    intro: "Everything that matters for SEO, in each language. Fill in the boxes below only if you want something different from what is shown here.",
    h1: "H1 (big heading on the page)",
    sub: "H2 / H3 (subheadings in the text)",
    none: "none",
    gTitle: "Google title",
    gDesc: "Google description",
    image: "Share image",
    auto: "automatic",
    own: "your own",
    fromTitle: { post: "from the article title", wine: "from the wine name and vintage" },
    fromDesc: { post: "from the short text", wine: "from the wine intro text" },
    fromImage: { post: "the article photo", wine: "the bottle photo" },
    ownImage: "the image chosen below",
    chars: "characters",
    long: "too long, Google will cut it",
    short: "a bit short",
    same: "The short text is the same as the title. On the page it is shown only once.",
    empty: "empty",
  },
  ro: {
    title: "Cum apare această pagină pe Google și Facebook",
    intro: "Tot ce contează pentru SEO, în fiecare limbă. Completați căsuțele de mai jos doar dacă doriți altceva decât ce vedeți aici.",
    h1: "H1 (titlul mare de pe pagină)",
    sub: "H2 / H3 (subtitlurile din text)",
    none: "niciunul",
    gTitle: "Titlu Google",
    gDesc: "Descriere Google",
    image: "Imagine la distribuire",
    auto: "automat",
    own: "al dvs.",
    fromTitle: { post: "din titlul articolului", wine: "din numele vinului și anul recoltei" },
    fromDesc: { post: "din textul scurt", wine: "din textul introductiv al vinului" },
    fromImage: { post: "fotografia articolului", wine: "fotografia sticlei" },
    ownImage: "imaginea aleasă mai jos",
    chars: "caractere",
    long: "prea lung, Google îl va tăia",
    short: "puțin scurt",
    same: "Textul scurt este identic cu titlul. Pe pagină apare o singură dată.",
    empty: "gol",
  },
};

export const SeoOverview = ({ kind = "post" }: { kind?: Kind }) => {
  const { i18n } = useTranslation();
  const w = i18n.language === "ro" ? words.ro : words.en;
  const values = useFormFields(([fields]) => {
    const v = (path: string) => {
      const value = fields[path]?.value;
      return typeof value === "string" ? value : "";
    };
    return JSON.stringify({
      slug: v("slug"),
      name: v("name"),
      vintage: v("vintage"),
      shareImage: Boolean(fields.shareImage?.value),
      langs: Object.fromEntries(
        langs.map((lang) => [
          lang,
          {
            title: v(`titleText.${lang}`),
            intro: v(`introText.${lang}`),
            banner: v(`bannerText.${lang}`),
            body: v(`bodyText.${lang}`),
            seoTitle: v(`seoTitle.${lang}`),
            seoDesc: v(`seoDescription.${lang}`),
          },
        ]),
      ),
    });
  });
  const data = JSON.parse(values) as {
    slug: string;
    name: string;
    vintage: string;
    shareImage: boolean;
    langs: Record<string, { title: string; intro: string; banner: string; body: string; seoTitle: string; seoDesc: string }>;
  };

  return (
    <div className="seo">
      <p className="seo__title">{w.title}</p>
      <p className="seo__intro">{w.intro}</p>
      {langs.map((lang) => {
        const l = data.langs[lang];
        const h1 = kind === "post" ? clean(l.title) : clean(data.name);
        const autoTitle = kind === "post" ? clean(l.title) : clean(`${data.name} ${data.vintage}`);
        const autoDesc = kind === "post" ? l.intro : l.intro || l.banner;
        const gTitle = branded(lang, clean(l.seoTitle) || autoTitle);
        const gDesc = clean(l.seoDesc) || shorten(autoDesc);
        const subs = kind === "post" ? headings(l.body) : [];
        const path = kind === "post" ? `news/${data.slug}` : `wines/${data.slug}`;
        const titleNote = gTitle.length > 60 ? w.long : "";
        const descNote = gDesc.length > 160 ? w.long : gDesc && gDesc.length < 70 ? w.short : "";
        return (
          <div key={lang} className="seo__lang">
            <p className="seo__code">{lang.toUpperCase()}</p>
            <div className="seo__google">
              <p className="seo__url">ofranda.com › {lang} › {path}</p>
              <p className="seo__gtitle">{gTitle || w.empty}</p>
              <p className="seo__gdesc">{gDesc || w.empty}</p>
            </div>
            <dl className="seo__list">
              <dt>{w.h1}</dt>
              <dd>{h1 || w.empty}</dd>
              {kind === "post" && (
                <>
                  <dt>{w.sub}</dt>
                  <dd>
                    {subs.length
                      ? subs.map((s, i) => (
                          <span key={i} className="seo__sub">
                            <b>{s.level}</b> {s.text}
                          </span>
                        ))
                      : w.none}
                  </dd>
                </>
              )}
              <dt>{w.gTitle}</dt>
              <dd>
                {l.seoTitle.trim() ? w.own : `${w.auto}, ${w.fromTitle[kind]}`} · {gTitle.length} / 60 {w.chars}
                {titleNote && <span className="seo__warn"> · {titleNote}</span>}
              </dd>
              <dt>{w.gDesc}</dt>
              <dd>
                {l.seoDesc.trim() ? w.own : `${w.auto}, ${w.fromDesc[kind]}`} · {gDesc.length} / 160 {w.chars}
                {descNote && <span className="seo__warn"> · {descNote}</span>}
              </dd>
              <dt>{w.image}</dt>
              <dd>{data.shareImage ? w.ownImage : `${w.auto}, ${w.fromImage[kind]}`}</dd>
            </dl>
            {kind === "post" && l.title && clean(l.title) === clean(l.intro) && <p className="seo__note">{w.same}</p>}
          </div>
        );
      })}
    </div>
  );
};
