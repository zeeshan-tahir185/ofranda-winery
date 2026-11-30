import { revalidatePath } from "next/cache";

const g = globalThis as typeof globalThis & { __ofrandaWarm?: ReturnType<typeof setTimeout> };

const local = () => `http://127.0.0.1:${process.env.PORT || 3000}`;

const warm = async () => {
  const base = local();
  try {
    const map = await (await fetch(`${base}/sitemap.xml`, { cache: "no-store" })).text();
    const paths = Array.from(map.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]).pathname);
    const wines = (await (await fetch(`${base}/api/wines?depth=0&limit=100&where[labelLive][equals]=true`, { cache: "no-store" })).json()) as { docs?: { slug: string }[] };
    const locales = Array.from(new Set(paths.map((p) => p.split("/")[1]).filter(Boolean)));
    for (const w of wines.docs ?? []) for (const l of locales) paths.push(`/${l}/e-label/${w.slug}`);
    for (const path of Array.from(new Set(paths))) {
      try {
        await fetch(base + path, { cache: "no-store" });
      } catch {}
    }
  } catch {}
};

export const refreshSite = () => {
  try {
    revalidatePath("/", "layout");
  } catch {}
  if (g.__ofrandaWarm) clearTimeout(g.__ofrandaWarm);
  g.__ofrandaWarm = setTimeout(() => {
    g.__ofrandaWarm = undefined;
    void warm();
  }, 1500);
};
