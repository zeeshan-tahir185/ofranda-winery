import path from "path";
import fs from "fs/promises";
import { frameDir } from "@/lib/videoFrame";

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const name = path.basename(decodeURIComponent(file));
  if (!/^[\w.-]+\.jpg$/.test(name)) return new Response(null, { status: 404 });
  try {
    const data = await fs.readFile(path.join(frameDir, name));
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
