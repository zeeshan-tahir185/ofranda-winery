import { cache } from "react";

export const useCms = Boolean(process.env.DATABASE_URL);

export const cms = cache(async () => {
  const [{ getPayload }, { default: config }] = await Promise.all([import("payload"), import("@payload-config")]);
  return getPayload({ config });
});
