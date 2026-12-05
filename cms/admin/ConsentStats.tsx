import { getPayload } from "payload";
import config from "@payload-config";

type Rec = { createdAt: string; choice: "all" | "essential" | "custom"; analytics?: boolean; marketing?: boolean };

const pct = (n: number, total: number) => (total ? `${Math.round((n / total) * 100)}%` : "–");

const box: React.CSSProperties = { border: "1px solid var(--theme-elevation-150)", borderRadius: 6, padding: "14px 16px", minWidth: 150, flex: "1 1 150px" };
const big: React.CSSProperties = { fontSize: 26, fontWeight: 600, lineHeight: 1.2 };
const small: React.CSSProperties = { fontSize: 12, opacity: 0.7, marginTop: 4 };
const cell: React.CSSProperties = { padding: "6px 10px", borderBottom: "1px solid var(--theme-elevation-100)", textAlign: "right" };

export async function ConsentStats({ i18n }: { i18n?: { language?: string } }) {
  const ro = i18n?.language === "ro";
  const payload = await getPayload({ config });
  const res = await payload.find({ collection: "consent-records", limit: 0, pagination: false, depth: 0, sort: "createdAt", overrideAccess: true });
  const docs = res.docs as unknown as Rec[];
  const total = docs.length;
  const count = (f: (r: Rec) => boolean) => docs.filter(f).length;
  const all = count((r) => r.choice === "all");
  const rejected = count((r) => r.choice === "essential");
  const custom = count((r) => r.choice === "custom");
  const analytics = count((r) => Boolean(r.analytics));
  const marketing = count((r) => Boolean(r.marketing));

  const months = new Map<string, Rec[]>();
  for (const r of docs) {
    const key = r.createdAt.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), r]);
  }
  const rows = [...months.entries()].sort(([a], [b]) => b.localeCompare(a));

  const T = ro
    ? { title: "Statistici consimțământ cookie", total: "Alegeri în total", all: "Au acceptat toate", rejected: "Au refuzat neesențiale", custom: "Selecție proprie", analytics: "Acceptă analiza", marketing: "Acceptă marketingul", month: "Luna", export: "Descarcă raportul (CSV)", note: "Datele sunt anonime. Pentru campanii de marketing folosiți doar vizitatorii care au acceptat marketingul." }
    : { title: "Cookie consent statistics", total: "Choices in total", all: "Accepted all", rejected: "Rejected non-essential", custom: "Own selection", analytics: "Allow analytics", marketing: "Allow marketing", month: "Month", export: "Download report (CSV)", note: "The data is anonymous. For marketing campaigns, only use visitors who allowed marketing." };

  return (
    <div style={{ margin: "0 0 28px", padding: "0 var(--gutter-h)" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        <h3 style={{ margin: 0 }}>{T.title}</h3>
        <a className="btn btn--style-secondary btn--size-small" href="/api/consent-records/export" style={{ margin: 0 }}>
          {T.export}
        </a>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <div style={box}>
          <div style={big}>{total}</div>
          <div style={small}>{T.total}</div>
        </div>
        <div style={box}>
          <div style={big}>{pct(all, total)}</div>
          <div style={small}>
            {T.all} ({all})
          </div>
        </div>
        <div style={box}>
          <div style={big}>{pct(rejected, total)}</div>
          <div style={small}>
            {T.rejected} ({rejected})
          </div>
        </div>
        <div style={box}>
          <div style={big}>{pct(custom, total)}</div>
          <div style={small}>
            {T.custom} ({custom})
          </div>
        </div>
        <div style={box}>
          <div style={big}>{pct(analytics, total)}</div>
          <div style={small}>
            {T.analytics} ({analytics})
          </div>
        </div>
        <div style={box}>
          <div style={big}>{pct(marketing, total)}</div>
          <div style={small}>
            {T.marketing} ({marketing})
          </div>
        </div>
      </div>
      {rows.length > 0 && (
        <table style={{ width: "100%", marginTop: 16, borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              <th style={{ ...cell, textAlign: "left" }}>{T.month}</th>
              <th style={cell}>{T.total}</th>
              <th style={cell}>{T.all}</th>
              <th style={cell}>{T.rejected}</th>
              <th style={cell}>{T.custom}</th>
              <th style={cell}>{T.analytics}</th>
              <th style={cell}>{T.marketing}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([month, list]) => {
              const n = list.length;
              const c = (f: (r: Rec) => boolean) => list.filter(f).length;
              return (
                <tr key={month}>
                  <td style={{ ...cell, textAlign: "left" }}>{month}</td>
                  <td style={cell}>{n}</td>
                  <td style={cell}>{pct(c((r) => r.choice === "all"), n)}</td>
                  <td style={cell}>{pct(c((r) => r.choice === "essential"), n)}</td>
                  <td style={cell}>{pct(c((r) => r.choice === "custom"), n)}</td>
                  <td style={cell}>{pct(c((r) => Boolean(r.analytics)), n)}</td>
                  <td style={cell}>{pct(c((r) => Boolean(r.marketing)), n)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      <p style={{ ...small, marginTop: 12 }}>{T.note}</p>
    </div>
  );
}
