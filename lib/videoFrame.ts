import path from "path";
import fs from "fs/promises";
import { execFile } from "child_process";
import { promisify } from "util";
import ffmpegPath from "ffmpeg-static";

const run = promisify(execFile);

export const frameDir = path.resolve(process.cwd(), "uploads", "frames");

const g = globalThis as typeof globalThis & {
  __ofrandaFrames?: Map<string, Promise<string>>;
};
const memo = (g.__ofrandaFrames ??= new Map());

const sourceFile = (url: string) => {
  const clean = decodeURIComponent(url.split("?")[0]);
  if (clean.startsWith("/api/media/file/")) return path.resolve(process.cwd(), "uploads", path.basename(clean));
  if (clean.startsWith("/media/")) return path.resolve(process.cwd(), "public", "media", path.basename(clean));
  return "";
};

const make = async (url: string, width: number): Promise<string> => {
  const file = sourceFile(url);
  if (!file || !ffmpegPath) return "";
  try {
    const { size } = await fs.stat(file);
    const name = `f1-${size}-${width}-${path.basename(file)}`.replace(/\.[^.]+$/, "").replace(/[^\w.-]+/g, "_") + ".jpg";
    const out = path.join(frameDir, name);
    try {
      await fs.access(out);
      return `/frame/${name}`;
    } catch {}
    await fs.mkdir(frameDir, { recursive: true });
    const tmp = `${out}.${process.pid}.tmp.jpg`;
    await run(ffmpegPath, ["-v", "error", "-y", "-i", file, "-frames:v", "1", "-vf", `scale='min(${width},iw)':-2`, "-q:v", "3", tmp], { timeout: 30000 });
    await fs.rename(tmp, out);
    return `/frame/${name}`;
  } catch {
    return "";
  }
};

export const videoFrame = (url: string, width = 1920) => {
  if (!url) return Promise.resolve("");
  const key = `${width}-${url}`;
  if (!memo.has(key)) {
    const p = make(url, width);
    memo.set(key, p);
    p.then((v) => {
      if (!v) memo.delete(key);
    });
  }
  return memo.get(key)!;
};
