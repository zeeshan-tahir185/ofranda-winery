"use client";

import { useFormFields, useRowLabel, useTranslation } from "@payloadcms/ui";

const key = (v: unknown) => String(v ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

export const LabelRow = () => {
  const { data, rowNumber } = useRowLabel<{ lot?: string; live?: boolean }>();
  const { i18n } = useTranslation();
  const litres = useFormFields(([fields]) => {
    const match = Object.keys(fields).find((k) => /^formats\.\d+\.lot$/.test(k) && key(fields[k]?.value) === key(data?.lot));
    return match ? (fields[match.replace(/lot$/, "litres")]?.value as number | undefined) : undefined;
  });
  const isRo = i18n.language === "ro";
  const parts = [`${isRo ? "Eticheta" : "E-label"} ${(rowNumber ?? 0) + 1}`];
  if (data?.lot) parts.push(data.lot);
  if (litres) parts.push(`${litres} L`);
  if (data?.lot) parts.push(data.live ? (isRo ? "publicată" : "live") : isRo ? "nepublicată" : "not live");
  return <span>{parts.join(" · ")}</span>;
};
