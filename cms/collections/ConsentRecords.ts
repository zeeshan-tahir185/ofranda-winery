import type { CollectionConfig } from "payload";
import { l } from "../fields";
import { locales } from "../../lib/content";

const choices = ["all", "essential", "custom"] as const;

const csvCell = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;

export const ConsentRecords: CollectionConfig = {
  slug: "consent-records",
  labels: { singular: l("Cookie consent", "Consimțământ cookie"), plural: l("Cookie consent", "Consimțământ cookie") },
  defaultSort: "-createdAt",
  admin: {
    group: l("Settings", "Setări"),
    useAsTitle: "choice",
    defaultColumns: ["createdAt", "choice", "analytics", "marketing", "locale"],
    description: l(
      "Every choice made in the cookie banner, stored anonymously: no name, e-mail or IP address. The summary and the export are above the list.",
      "Fiecare alegere făcută în bannerul cookie, păstrată anonim: fără nume, e-mail sau adresă IP. Rezumatul și exportul sunt deasupra listei.",
    ),
    pagination: { defaultLimit: 50 },
    components: { beforeList: ["/cms/admin/ConsentStats#ConsentStats"] },
  },
  access: {
    create: ({ req }) => !req.user,
    read: ({ req }) => Boolean(req.user),
    update: () => false,
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (operation !== "create") return data;
        const choice = choices.includes(data?.choice) ? data.choice : "custom";
        const analytics = choice === "all" ? true : choice === "essential" ? false : data?.analytics === true;
        const marketing = choice === "all" ? true : choice === "essential" ? false : data?.marketing === true;
        const locale = (locales as readonly string[]).includes(data?.locale) ? data.locale : "";
        return { choice, analytics, marketing, locale };
      },
    ],
  },
  endpoints: [
    {
      path: "/export",
      method: "get",
      handler: async (req) => {
        if (!req.user) return Response.json({ error: "Unauthorized" }, { status: 401 });
        const res = await req.payload.find({ collection: "consent-records", limit: 0, pagination: false, sort: "createdAt", depth: 0, req });
        const head = ["date", "choice", "analytics", "marketing", "language"];
        const rows = res.docs.map((d) => {
          const r = d as unknown as { createdAt: string; choice: string; analytics?: boolean; marketing?: boolean; locale?: string };
          return [r.createdAt, r.choice, r.analytics ? "yes" : "no", r.marketing ? "yes" : "no", r.locale ?? ""];
        });
        const csv = [head, ...rows].map((r) => r.map(csvCell).join(",")).join("\r\n");
        return new Response("﻿" + csv, {
          headers: {
            "content-type": "text/csv; charset=utf-8",
            "content-disposition": `attachment; filename="ofranda-cookie-consent-${new Date().toISOString().slice(0, 10)}.csv"`,
          },
        });
      },
    },
  ],
  fields: [
    {
      name: "choice",
      type: "select",
      required: true,
      label: l("Choice", "Alegere"),
      options: [
        { label: l("Accepted all", "A acceptat toate"), value: "all" },
        { label: l("Rejected non-essential", "A refuzat neesențiale"), value: "essential" },
        { label: l("Own selection", "Selecție proprie"), value: "custom" },
      ],
    },
    { name: "analytics", type: "checkbox", label: l("Analytics", "Analiză") },
    { name: "marketing", type: "checkbox", label: l("Marketing", "Marketing") },
    { name: "locale", type: "text", label: l("Language", "Limba") },
  ],
};
