import type { TextContent } from "./textmap";

type Store = { version: number; content: TextContent };

const g = globalThis as typeof globalThis & { __ofrandaTexts?: Store };

export const textStore = () => g.__ofrandaTexts;

export const setTexts = (docs: { content?: unknown }[]) => {
  const content: TextContent = {};
  for (const doc of docs) {
    if (doc.content && typeof doc.content === "object") Object.assign(content, doc.content);
  }
  g.__ofrandaTexts = { version: (g.__ofrandaTexts?.version ?? 0) + 1, content };
};

export const loadTexts = async () => {
  if (!process.env.DATABASE_URL) return;
  try {
    const { getPayload } = await import("payload");
    const { default: config } = await import("@payload-config");
    const payload = await getPayload({ config });
    const res = await payload.find({ collection: "site-texts", limit: 100, depth: 0, pagination: false });
    setTexts(res.docs as { content?: unknown }[]);
  } catch {}
};
