"use client";

import { useRowLabel, useTranslation } from "@payloadcms/ui";

export const TimelineRow = () => {
  const { data, rowNumber } = useRowLabel<{ year?: string; text?: Record<string, string | undefined> }>();
  const { i18n } = useTranslation();
  const text = data?.text?.[i18n.language] || data?.text?.ro || data?.text?.en || "";
  const short = text.length > 70 ? `${text.slice(0, 70)}…` : text;
  return <span>{[data?.year || `${i18n.language === "ro" ? "An" : "Year"} ${(rowNumber ?? 0) + 1}`, short].filter(Boolean).join(" · ")}</span>;
};
