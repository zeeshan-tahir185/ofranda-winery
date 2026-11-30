export const langs = ["ro", "en", "fr", "de", "ru"] as const;

export type Lang = (typeof langs)[number];

export type TextCell = Partial<Record<Lang, string>>;

export type TextContent = Record<string, TextCell>;

type Node = unknown;

export const flatten = (node: Node, prefix = ""): [string, string][] => {
  if (typeof node === "string") return [[prefix, node]];
  if (Array.isArray(node)) return node.flatMap((child, i) => flatten(child, prefix ? `${prefix}.${i}` : String(i)));
  if (node && typeof node === "object") return Object.entries(node).flatMap(([k, child]) => flatten(child, prefix ? `${prefix}.${k}` : k));
  return [];
};

export const getPath = (node: Node, path: string): unknown =>
  path.split(".").reduce<unknown>((acc, key) => (acc && typeof acc === "object" ? (acc as Record<string, unknown>)[key] : undefined), node);

export const applyTexts = <T,>(base: T, content: TextContent, lang: Lang): T => {
  const out = structuredClone(base);
  for (const [path, cell] of Object.entries(content)) {
    const value = cell?.[lang];
    if (typeof value !== "string" || !value.trim()) continue;
    const keys = path.split(".");
    const last = keys.pop();
    if (!last) continue;
    const parent = keys.reduce<unknown>((acc, key) => (acc && typeof acc === "object" ? (acc as Record<string, unknown>)[key] : undefined), out);
    if (parent && typeof parent === "object" && typeof (parent as Record<string, unknown>)[last] === "string") {
      (parent as Record<string, unknown>)[last] = value;
    }
  }
  return out;
};
