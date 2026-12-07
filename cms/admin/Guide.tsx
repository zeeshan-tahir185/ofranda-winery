type Step = { title: string; text: string; href: string; link: string };

const en: { heading: string; intro: string; steps: Step[] } = {
  heading: "How to manage the website",
  intro: "Everything is grouped like the website itself. Each change is visible on the website a few seconds after you press Save.",
  steps: [
    { title: "Change a text", text: "Website pages → Pages: texts and photos. Open the page part you want, edit the text in each language and press Save.", href: "/admin/collections/site-texts", link: "Open the page sections" },
    { title: "Replace a photo or video", text: "Open the same page part. Click ✕ next to the photo, then Create New to upload the new one, and press Save. Do not use the pencil: it changes that photo everywhere it is used.", href: "/admin/collections/site-texts", link: "Open the page sections" },
    { title: "Find a photo", text: "Images and videos lists every file with the exact place where it is used. Use Filters → Section to see one page only.", href: "/admin/collections/media", link: "Open images and videos" },
    { title: "Add a news article", text: "News → News & events → Create New. Choose a category, add the photo, the title and the text in each language, then Save. The title is the main H1 heading; in the text, start a line with ## for a heading or ### for a subheading. Tick Hidden from the website to keep it as a draft.", href: "/admin/collections/posts/create", link: "Write a news article" },
    { title: "Add a person to the story page", text: "Website pages → Our people (story page) → Create New. Add a photo, the name, the role and a short quote.", href: "/admin/collections/people/create", link: "Add a person" },
    { title: "Wines and e-labels", text: "Wines → Wines. Each wine has tabs in the order of the website: Wine (name, type, bottle, lots), Home banner, the four Page tabs for the wine page, SEO and E-label. Tick Dedicated wine page is live to open its own page, or Hidden from the website for a draft or a test wine.", href: "/admin/collections/wines", link: "Open the wines" },
    { title: "Wine words in five languages", text: "Wines → Dictionary. Every word the wines use (wine types, vinification points, profile words, food pairings, units) is translated here once. A word added with + from a wine is placed in the right list automatically.", href: "/admin/collections/terms", link: "Open the dictionary" },
    { title: "Social links and legal pages", text: "The social links are in Every page · Footer. The legal information, privacy and cookie policy pages each have their own section.", href: "/admin/collections/site-texts", link: "Open the page sections" },
    { title: "Cookie consent statistics", text: "Settings → Cookie consent shows how visitors answered the cookie banner, month by month, with a CSV export.", href: "/admin/collections/consent-records", link: "Open the statistics" },
  ],
};

const ro: typeof en = {
  heading: "Cum administrați site-ul",
  intro: "Totul este grupat ca pe site. Fiecare modificare apare pe site la câteva secunde după ce apăsați Salvează.",
  steps: [
    { title: "Schimbați un text", text: "Paginile site-ului → Pagini: texte și fotografii. Deschideți partea paginii dorite, modificați textul în fiecare limbă și apăsați Salvează.", href: "/admin/collections/site-texts", link: "Deschideți secțiunile paginilor" },
    { title: "Înlocuiți o fotografie sau un video", text: "Deschideți aceeași parte a paginii. Apăsați ✕ lângă fotografie, apoi Creați unul nou pentru a încărca una nouă și apăsați Salvează. Nu folosiți creionul: el schimbă fotografia peste tot unde este folosită.", href: "/admin/collections/site-texts", link: "Deschideți secțiunile paginilor" },
    { title: "Găsiți o fotografie", text: "Imagini și video arată fiecare fișier și locul exact unde este folosit. Folosiți Filtre → Secțiune pentru a vedea o singură pagină.", href: "/admin/collections/media", link: "Deschideți imaginile și video" },
    { title: "Adăugați o știre", text: "Noutăți → Noutăți și evenimente → Creați unul nou. Alegeți categoria, adăugați fotografia, titlul și textul în fiecare limbă, apoi Salvează. Titlul este titlul principal H1; în text, începeți un rând cu ## pentru un subtitlu sau ### pentru un subtitlu mai mic. Bifați Ascuns de pe site pentru a-l păstra ca ciornă.", href: "/admin/collections/posts/create", link: "Scrieți o știre" },
    { title: "Adăugați o persoană pe pagina povestea", text: "Paginile site-ului → Oamenii noștri → Creați unul nou. Adăugați fotografia, numele, rolul și un citat scurt.", href: "/admin/collections/people/create", link: "Adăugați o persoană" },
    { title: "Vinuri și etichete electronice", text: "Vinuri → Vinuri. Fiecare vin are file în ordinea de pe site: Vin (nume, tip, sticlă, loturi), Banner acasă, cele patru file Pagina pentru pagina vinului, SEO și Etichetă electronică. Bifați Pagina dedicată este publicată pentru a deschide pagina proprie, sau Ascuns de pe site pentru o ciornă sau un vin de test.", href: "/admin/collections/wines", link: "Deschideți vinurile" },
    { title: "Cuvintele vinurilor în cinci limbi", text: "Vinuri → Dicționar. Fiecare cuvânt folosit de vinuri (tipuri de vin, puncte de vinificație, cuvinte de profil, asocieri culinare, unități) se traduce aici o singură dată. Un cuvânt adăugat cu + dintr-un vin ajunge automat în lista potrivită.", href: "/admin/collections/terms", link: "Deschideți dicționarul" },
    { title: "Rețele sociale și pagini legale", text: "Linkurile sociale sunt în Toate paginile · Subsol. Paginile informații legale, confidențialitate și cookie au fiecare secțiunea proprie.", href: "/admin/collections/site-texts", link: "Deschideți secțiunile paginilor" },
    { title: "Statistici consimțământ cookie", text: "Setări → Consimțământ cookie arată cum au răspuns vizitatorii la bannerul cookie, lună cu lună, cu export CSV.", href: "/admin/collections/consent-records", link: "Deschideți statisticile" },
  ],
};

export function Guide({ i18n }: { i18n?: { language?: string } }) {
  const t = i18n?.language === "ro" ? ro : en;
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ margin: "0 0 6px" }}>{t.heading}</h2>
      <p style={{ margin: "0 0 16px", opacity: 0.75 }}>{t.intro}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 12 }}>
        {t.steps.map((s) => (
          <div key={s.title} style={{ border: "1px solid var(--theme-elevation-150)", borderRadius: 6, padding: "14px 16px", display: "flex", flexDirection: "column", gap: 8 }}>
            <strong>{s.title}</strong>
            <span style={{ fontSize: 13, lineHeight: 1.5, opacity: 0.8, flex: 1 }}>{s.text}</span>
            <a href={s.href} style={{ fontSize: 13, fontWeight: 600 }}>
              {s.link} →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
