"use client";

import { createContext, useContext } from "react";

export type NotFoundCopy = { locale: string; title: string[]; body: string; back: string };

const Copy = createContext<NotFoundCopy | null>(null);

export function NotFoundText({ value, children }: { value: NotFoundCopy; children: React.ReactNode }) {
  return <Copy.Provider value={value}>{children}</Copy.Provider>;
}

export const useNotFoundText = () => useContext(Copy);
