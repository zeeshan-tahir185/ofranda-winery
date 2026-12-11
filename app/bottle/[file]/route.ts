import path from "path";
import fs from "fs/promises";
import { bottleDir, shareCard } from "@/lib/bottle";

const send = (data: Buffer, type: string) =>
  new Response(new Uint8Array(data), { headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable" } });

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const name = path.basename(decodeURIComponent(file));
  try {
    const share = name.match(/^og-([\w.-]+)\.jpg$/);
    if (share) return send(await shareCard(share[1]), "image/jpeg");
    if (!/^[\w.-]+\.png$/.test(name)) return new Response(null, { status: 404 });
    return send(await fs.readFile(path.join(bottleDir, name)), "image/png");
  } catch {
    return new Response(null, { status: 404 });
  }
}
