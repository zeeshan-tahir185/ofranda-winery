import { getPayload } from "payload";
import config from "@payload-config";

const payload = await getPayload({ config });

const L = ["ro", "en", "fr", "de", "ru"] as const;
type Lang = (typeof L)[number];
type Cell = Record<Lang, string>;
type Group = "label" | "unit" | "value";
type Localized<T> = Partial<Record<Lang, T | null>> | null | undefined;
type Row = { label?: string | null; value?: string | null };
type Line = { text?: string | null };

const notes: string[] = [];
const note = (msg: string) => notes.push(msg);

const empty = (): Cell => ({ ro: "", en: "", fr: "", de: "", ru: "" });
const cellOf = (get: (lang: Lang) => string | null | undefined): Cell => {
  const c = empty();
  for (const lang of L) c[lang] = (get(lang) ?? "").replace(/\s+/g, " ").trim();
  return c;
};
const filled = (c: Cell) => L.some((lang) => c[lang]);

const termIds = new Map<string, { id: number; cell: Cell }>();
const existing = await payload.find({ collection: "terms", limit: 1000, depth: 0, pagination: false });
for (const t of existing.docs as unknown as (Cell & { id: number; group: Group })[]) {
  termIds.set(`${t.group}|${(t.en || "").toLowerCase()}`, { id: t.id, cell: cellOf((lang) => t[lang]) });
}

const termFor = async (group: Group, raw: Cell): Promise<number | undefined> => {
  if (!filled(raw)) return undefined;
  const cell = { ...raw };
  if (!cell.en) cell.en = cell.ro || L.map((lang) => cell[lang]).find(Boolean) || "";
  const key = `${group}|${cell.en.toLowerCase()}`;
  const hit = termIds.get(key);
  if (hit) {
    for (const lang of L) if (cell[lang] && hit.cell[lang] && cell[lang] !== hit.cell[lang]) note(`term "${cell.en}" ${lang}: kept "${hit.cell[lang]}", other wine had "${cell[lang]}"`);
    return hit.id;
  }
  const doc = await payload.create({ collection: "terms", data: { group, ...cell }, depth: 0 });
  termIds.set(key, { id: doc.id as number, cell });
  return doc.id as number;
};

const UNITS: { id: string; cell: Cell; match: string[] }[] = [
  { id: "vol", cell: { ro: "% vol.", en: "% vol.", fr: "% vol.", de: "% vol.", ru: "% об." }, match: ["%vol.", "%vol", "%об.", "%об"] },
  { id: "mgl", cell: { ro: "mg/L", en: "mg/L", fr: "mg/L", de: "mg/l", ru: "мг/л" }, match: ["mg/l", "мг/л"] },
  { id: "gl", cell: { ro: "g/L", en: "g/L", fr: "g/L", de: "g/l", ru: "г/л" }, match: ["g/l", "г/л"] },
  { id: "g", cell: { ro: "g", en: "g", fr: "g", de: "g", ru: "г" }, match: ["g", "г"] },
  { id: "c", cell: { ro: "°C", en: "°C", fr: "°C", de: "°C", ru: "°C" }, match: ["°c"] },
  { id: "m", cell: { ro: "m", en: "m", fr: "m", de: "m", ru: "м" }, match: ["m", "м"] },
  { id: "kj", cell: { ro: "kJ", en: "kJ", fr: "kJ", de: "kJ", ru: "кДж" }, match: ["kj", "кдж"] },
  { id: "kcal", cell: { ro: "kcal", en: "kcal", fr: "kcal", de: "kcal", ru: "ккал" }, match: ["kcal", "ккал"] },
];

const unitOf = (text: string) => {
  const key = text.toLowerCase().replace(/\s+/g, "");
  return UNITS.find((u) => u.match.includes(key));
};

const NUM = /^([<>≤≥~]?\s*\d+(?:[.,]\d+)?(?:\s*[–-]\s*\d+(?:[.,]\d+)?)?)(?:\s*±\s*(\d+(?:[.,]\d+)?))?\s*(.*)$/s;
const normNum = (s: string) => s.replace(/,/g, ".").replace(/\s+/g, "").replace(/[–-]/g, "–");

const mode = (values: string[], prefer: string) => {
  const counts = new Map<string, number>();
  for (const v of values) if (v) counts.set(v, (counts.get(v) ?? 0) + 1);
  let best = "";
  let n = 0;
  for (const [v, c] of counts) if (c > n || (c === n && v === prefer)) [best, n] = [v, c];
  return best;
};

type Parsed = { num: string; unc: string; rest: string };
const parse = (text: string): Parsed | null => {
  const m = text.match(NUM);
  return m ? { num: normNum(m[1]), unc: m[2] ? normNum(m[2]) : "", rest: (m[3] ?? "").trim() } : null;
};

const unitTermFromRests = async (rests: Cell, label: string) => {
  if (!filled(rests)) return undefined;
  const found = L.map((lang) => unitOf(rests[lang])?.id ?? "");
  const top = mode(found, found[0]);
  const unit = UNITS.find((u) => u.id === top);
  if (unit && found.filter((f) => f === top).length >= 3) {
    for (const lang of L) if (rests[lang] && unitOf(rests[lang])?.id !== top) note(`${label} ${lang}: unit "${rests[lang]}" replaced by "${unit.cell[lang]}"`);
    return termFor("unit", { ...unit.cell });
  }
  return termFor("unit", rests);
};

const measureFrom = async (values: Cell, label: string, second = false) => {
  const parsed = L.map((lang) => (values[lang] ? parse(values[lang]) : null));
  if (parsed.filter(Boolean).length < 3) return null;
  const nums = parsed.map((p) => p?.num ?? "");
  const value = mode(nums, nums[0]);
  L.forEach((lang, i) => {
    if (nums[i] && nums[i] !== value) note(`${label} ${lang}: value "${values[lang]}" differs, kept ${value}`);
  });
  const uncs = parsed.map((p) => p?.unc ?? "");
  const unc = mode(uncs, uncs[0]);
  if (unc && uncs.some((u) => !u)) note(`${label}: uncertainty ± ${unc} was only in some languages, now shown in all`);
  const rests = empty();
  L.forEach((lang, i) => (rests[lang] = (parsed[i]?.rest ?? "").replace(/^\d+(?:[.,]\d+)?\s+/, "")));
  if (second) {
    const split = L.map((lang) => rests[lang].match(/^(\S+)\s*\/\s*(\d+(?:[.,]\d+)?)\s*(\S+)$/));
    if (split.filter(Boolean).length >= 3) {
      const u1 = empty();
      const u2 = empty();
      const v2 = split.map((m) => (m ? normNum(m[2]) : ""));
      L.forEach((lang, i) => {
        u1[lang] = split[i]?.[1] ?? "";
        u2[lang] = split[i]?.[3] ?? "";
      });
      return {
        value,
        uncertainty: unc || undefined,
        unit: await unitTermFromRests(u1, label),
        value2: mode(v2, v2[0]),
        unit2: await unitTermFromRests(u2, label),
      };
    }
  }
  return { value, uncertainty: unc || undefined, unit: await unitTermFromRests(rests, label) };
};

const rowsAt = (rows: Localized<Row[]>, lang: Lang) => (rows?.[lang] ?? []) as Row[];
const linesAt = (rows: Localized<Line[]>, lang: Lang) => (rows?.[lang] ?? []) as Line[];
const maxLen = (get: (lang: Lang) => unknown[]) => Math.max(0, ...L.map((lang) => get(lang).length));

const specRows = async (rows: Localized<Row[]>, label: string) => {
  const out = [];
  for (let i = 0; i < maxLen((lang) => rowsAt(rows, lang)); i++) {
    const name = cellOf((lang) => rowsAt(rows, lang)[i]?.label);
    const values = cellOf((lang) => rowsAt(rows, lang)[i]?.value);
    const attribute = await termFor("label", name);
    if (!attribute) continue;
    const tag = `${label} / ${name.en}`;
    if (!filled(values)) {
      out.push({ attribute });
      continue;
    }
    const m = await measureFrom(values, tag);
    if (m && !m.uncertainty) out.push({ attribute, value: m.value, unit: m.unit });
    else out.push({ attribute, word: await termFor("value", values) });
  }
  return out;
};

const measureRows = async (rows: Localized<Row[]>, label: string, second = false) => {
  const out = [];
  for (let i = 0; i < maxLen((lang) => rowsAt(rows, lang)); i++) {
    const name = cellOf((lang) => rowsAt(rows, lang)[i]?.label);
    const values = cellOf((lang) => rowsAt(rows, lang)[i]?.value);
    const parameter = await termFor("label", name);
    if (!parameter) continue;
    const m = filled(values) ? await measureFrom(values, `${label} / ${name.en}`, second) : null;
    if (filled(values) && !m) note(`${label} / ${name.en}: could not read a number from "${values.en || values.ro}", left empty`);
    out.push({ parameter, ...(m ?? {}) });
  }
  return out;
};

const termList = async (rows: Localized<Line[]>) => {
  const ids: number[] = [];
  for (let i = 0; i < maxLen((lang) => linesAt(rows, lang)); i++) {
    const id = await termFor("value", cellOf((lang) => linesAt(rows, lang)[i]?.text));
    if (id) ids.push(id);
  }
  return ids;
};

const tx = (field: Localized<string>) => {
  const c = empty();
  for (const lang of L) c[lang] = (field?.[lang] ?? "").trim();
  return c;
};
const has = (v: unknown) => (Array.isArray(v) ? v.length > 0 : v && typeof v === "object" ? Object.values(v).some((x) => typeof x === "string" && x.trim()) : false);

type AnyDoc = Record<string, unknown> & { id: number; slug: string };

const wines = await payload.find({ collection: "wines", locale: "all", depth: 0, limit: 100, pagination: false });
for (const w of wines.docs as unknown as AnyDoc[]) {
  const data: Record<string, unknown> = {};
  const setText = (to: string, from: string) => {
    const c = tx(w[from] as Localized<string>);
    if (!has(w[to]) && filled(c)) data[to] = c;
  };
  setText("bannerText", "summary");
  setText("introText", "pageSummary");
  setText("vintageText", "vintageNote");
  setText("segmentText", "segment");
  setText("bodyText", "bodyLabel");
  setText("ingredientsText", "ingredients");
  setText("eIngredients", "labelIngredients");
  setText("eAllergens", "labelAllergens");
  setText("eExtra", "labelExtra");

  const tag = w.slug;
  if (!has(w.noteTerms)) data.noteTerms = await termList(w.notes as Localized<Line[]>);
  if (!has(w.profileTerms)) data.profileTerms = await termList(w.profile as Localized<Line[]>);
  if (!has(w.pairingTerms)) data.pairingTerms = await termList(w.pairing as Localized<Line[]>);
  if (!has(w.vinificationRows)) data.vinificationRows = await specRows(w.vinification as Localized<Row[]>, `${tag} vinification`);
  if (!has(w.terroirRows)) data.terroirRows = await specRows(w.terroir as Localized<Row[]>, `${tag} terroir`);
  if (!has(w.servingRows)) data.servingRows = await specRows(w.serving as Localized<Row[]>, `${tag} serving`);
  if (!has(w.nutritionRows)) data.nutritionRows = await measureRows(w.nutrition as Localized<Row[]>, `${tag} nutrition`, true);
  if (!has(w.labRows)) data.labRows = await measureRows(w.analytics as Localized<Row[]>, `${tag} laboratory`);
  if (!has(w.so2Rows)) {
    const so2 = L.reduce((acc, lang) => ({ ...acc, [lang]: [{ label: (w.so2Label as Localized<string>)?.[lang], value: (w.so2Value as Localized<string>)?.[lang] }] }), {} as Localized<Row[]>);
    data.so2Rows = await measureRows(so2, `${tag} sulphur dioxide`);
  }

  await payload.update({ collection: "wines", id: w.id, data, depth: 0 });
  payload.logger.info(`wine ${w.slug}: ${Object.keys(data).join(", ")}`);
}

const posts = await payload.find({ collection: "posts", locale: "all", depth: 0, limit: 500, pagination: false });
for (const p of posts.docs as unknown as AnyDoc[]) {
  const data: Record<string, unknown> = {};
  const title = tx(p.title as Localized<string>);
  const intro = tx(p.text as Localized<string>);
  const body = empty();
  for (const lang of L) body[lang] = linesAt(p.body as Localized<Line[]>, lang).map((x) => (x.text ?? "").trim()).filter(Boolean).join("\n\n");
  if (!has(p.titleText) && filled(title)) data.titleText = title;
  if (!has(p.introText) && filled(intro)) data.introText = intro;
  if (!has(p.bodyText) && filled(body)) data.bodyText = body;
  await payload.update({ collection: "posts", id: p.id, data, depth: 0 });
  payload.logger.info(`post ${p.slug}: ${Object.keys(data).join(", ")}`);
}

for (const n of notes) payload.logger.warn(n);
process.exit(0);
