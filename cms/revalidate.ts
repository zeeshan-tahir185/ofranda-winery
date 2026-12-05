import { revalidatePath } from "next/cache";
import { after } from "next/server";

const g = globalThis as typeof globalThis & { __ofrandaWarm?: ReturnType<typeof setTimeout> };

const local = () => `http://127.0.0.1:${process.env.PORT || 3000}`;

const warm = async () => {
  const base = local();
  try {
    const map = await (await fetch(`${base}/sitemap.xml`, { cache: "no-store" })).text();
    const paths = Array.from(map.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => new URL(m[1]).pathname);
    const wines = (await (await fetch(`${base}/api/wines?depth=0&limit=100`, { cache: "no-store" })).json()) as { docs?: { slug: string; labels?: { lot?: string; live?: boolean }[] }[] };
    const locales = Array.from(new Set(paths.map((p) => p.split("/")[1]).filter(Boolean)));
    for (const w of wines.docs ?? []) {
      const live = (w.labels ?? []).filter((l) => l.live && l.lot);
      if (!live.length) continue;
      for (const l of locales) {
        paths.push(`/${l}/e-label/${w.slug}`);
        for (const label of live) paths.push(`/${l}/e-label/${w.slug}/${String(label.lot).toLowerCase().replace(/[^a-z0-9]/g, "")}`);
      }
    }
    for (const path of Array.from(new Set(paths))) {
      try {
        await fetch(base + path, { cache: "no-store" });
      } catch {}
    }
  } catch {}
};

const revalidateAll = () => {
  try {
    revalidatePath("/", "layout");
  } catch {}
};

const scheduleWarm = () => {
  if (g.__ofrandaWarm) clearTimeout(g.__ofrandaWarm);
  g.__ofrandaWarm = setTimeout(() => {
    g.__ofrandaWarm = undefined;
    void warm();
  }, 1500);
};

export const refreshSite = () => {
  revalidateAll();
  try {
    after(() => {
      revalidateAll();
      scheduleWarm();
    });
  } catch {
    scheduleWarm();
  }
};
