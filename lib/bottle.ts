import path from "path";
import fs from "fs/promises";
import sharp from "sharp";

export const bottleDir = path.resolve(process.cwd(), "uploads", "bottles");

type Trimmed = { src: string; width: number; height: number } | null;

const g = globalThis as typeof globalThis & { __ofrandaBottles?: Map<string, Promise<Trimmed>> };
const memo = (g.__ofrandaBottles ??= new Map());

const cutOut = async (file: string) => {
  const opaque = !(await sharp(file).metadata()).hasAlpha;
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  if (opaque) {
    const light = (i: number) => Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]);
    const seen = new Uint8Array(width * height);
    const stack: number[] = [];
    const push = (i: number) => {
      if (!seen[i] && light(i) > 215) {
        seen[i] = 1;
        stack.push(i);
      }
    };
    for (let x = 0; x < width; x++) push(x), push((height - 1) * width + x);
    for (let y = 0; y < height; y++) push(y * width), push(y * width + width - 1);
    while (stack.length) {
      const i = stack.pop()!;
      const x = i % width;
      data[i * 4 + 3] = Math.round(Math.max(0, Math.min(255, ((245 - light(i)) * 255) / 30)));
      if (x > 0) push(i - 1);
      if (x < width - 1) push(i + 1);
      if (i >= width) push(i - width);
      if (i < width * (height - 1)) push(i + width);
    }
  }
  let left = width, top = height, right = -1, bottom = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] > 40) {
        if (x < left) left = x;
        if (x > right) right = x;
        if (y < top) top = y;
        if (y > bottom) bottom = y;
      }
    }
  }
  const img = sharp(data, { raw: { width, height, channels: 4 } });
  const box = right < 0 ? { left: 0, top: 0, width, height } : { left, top, width: right - left + 1, height: bottom - top + 1 };
  const out = await img.extract(box).png().toBuffer();
  return { data: out, width: box.width, height: box.height };
};

const make = async (filename: string, version: string): Promise<Trimmed> => {
  const name = `c1-${version}-${filename}`.replace(/\.[^.]+$/, "").replace(/[^\w.-]+/g, "_") + ".png";
  const out = path.join(bottleDir, name);
  try {
    const m = await sharp(out).metadata();
    if (m.width && m.height) return { src: `/bottle/${name}`, width: m.width, height: m.height };
  } catch {}
  try {
    const cut = await cutOut(path.resolve(process.cwd(), "uploads", path.basename(filename)));
    await fs.mkdir(bottleDir, { recursive: true });
    await fs.writeFile(out, cut.data);
    return { src: `/bottle/${name}`, width: cut.width, height: cut.height };
  } catch {
    return null;
  }
};

export const trimBottle = (filename: string, version: string) => {
  const key = `${version}-${filename}`;
  if (!memo.has(key)) memo.set(key, make(filename, version));
  return memo.get(key)!;
};

export const shareCard = async (name: string) => {
  const out = path.join(bottleDir, `og-${name}.jpg`);
  try {
    return await fs.readFile(out);
  } catch {}
  const bottle = await sharp(path.join(bottleDir, `${name}.png`)).resize({ width: 1000, height: 570, fit: "inside" }).png().toBuffer();
  const backdrop = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="g" cx="0.5" cy="0.5" r="0.62"><stop offset="0" stop-color="#6b4f38"/><stop offset="0.55" stop-color="#35271e"/><stop offset="1" stop-color="#1e1916"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>',
  );
  const card = await sharp(backdrop).composite([{ input: bottle, gravity: "centre" }]).jpeg({ quality: 88 }).toBuffer();
  await fs.writeFile(out, card);
  return card;
};
