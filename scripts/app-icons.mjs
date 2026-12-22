#!/usr/bin/env node
/**
 * The icons a phone or desktop shows when the app is added to a home screen
 * or installed, drawn from the app's mark:
 *
 *   src/app/apple-icon.png            180 px, iOS (rounds the corners itself)
 *   public/app-icons/icon-192.png     Android and desktop installs
 *   public/app-icons/icon-512.png     the same, large (splash screens, stores)
 *   public/app-icons/icon-maskable-512.png  Android's round and squircle masks:
 *                                     the mark stays inside the safe circle
 *
 * `src/app/manifest.ts` lists the public ones; Next.js links apple-icon.png
 * from its file convention. Run it again after changing the mark:
 *
 *   npm run icons
 *   npm run icons -- --mark public/brand/mark.svg --background "#101014"
 *
 * The mark is trimmed to what it draws, so the padding inside its SVG does not
 * matter. Keep --background in step with the manifest's background_color.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import sharp from "sharp";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const { values } = parseArgs({
  options: {
    mark: { type: "string", default: "public/trademarks/icon-dark.svg" },
    background: { type: "string", default: "#000000" },
    out: { type: "string", default: "." },
  },
});

if (!/^#[0-9a-f]{6}$/i.test(values.background)) {
  console.error(`--background must be a hex colour like #000000, got ${values.background}`);
  process.exit(1);
}

/** How much of the tile the mark's longer side fills on a plain icon. */
const FILL = 0.64;
/** Maskable icons: the mark's corners stay inside this circle (the spec's safe zone is 80%). */
const SAFE_DIAMETER = 0.76;

const markFile = resolve(ROOT, values.mark);
const out = resolve(ROOT, values.out);

const { data: trimmed, info } = await sharp(readFileSync(markFile), { density: 600 })
  .trim()
  .png()
  .toBuffer({ resolveWithObject: true });

async function tile(size, maskable) {
  const scale = maskable
    ? (SAFE_DIAMETER * size) / Math.hypot(info.width, info.height)
    : (FILL * size) / Math.max(info.width, info.height);
  const width = Math.max(1, Math.round(info.width * scale));
  const height = Math.max(1, Math.round(info.height * scale));
  const mark = await sharp(trimmed).resize(width, height).png().toBuffer();
  return sharp({
    create: { width: size, height: size, channels: 4, background: values.background },
  })
    .composite([
      { input: mark, left: Math.round((size - width) / 2), top: Math.round((size - height) / 2) },
    ])
    .png()
    .toBuffer();
}

const files = [
  ["src/app/apple-icon.png", 180, false],
  ["public/app-icons/icon-192.png", 192, false],
  ["public/app-icons/icon-512.png", 512, false],
  ["public/app-icons/icon-maskable-512.png", 512, true],
];

for (const [path, size, maskable] of files) {
  const target = join(out, path);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, await tile(size, maskable));
  console.log(`  ${path}`);
}
