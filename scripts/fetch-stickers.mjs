// Downloads sticker art and writes small static copies (one frame each).
//
// Source: Google Noto Emoji, licensed CC BY 4.0
// https://googlefonts.github.io/noto-emoji-animation/
//
// Writes public/stickers/<name>.webp at 192px.
//
// Usage: node scripts/fetch-stickers.mjs
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { STICKER_CODEPOINTS, STICKER_FRAMES } from './sticker-list.mjs';

const OUT = new URL('../public/stickers/', import.meta.url);
const SIZE = 192;

await mkdir(OUT, { recursive: true });

await Promise.all(Object.entries(STICKER_CODEPOINTS).map(async ([name, code]) => {
  const url = `https://fonts.gstatic.com/s/e/notoemoji/latest/${code}/512.webp`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name}: ${res.status} ${url}`);
  const src = Buffer.from(await res.arrayBuffer());

  const { pages } = await sharp(src, { animated: true }).metadata();
  const page = Math.floor((STICKER_FRAMES[name] ?? 0) * pages);
  const still = await sharp(src, { page })
    .resize(SIZE, SIZE)
    .webp({ quality: 88 })
    .toBuffer();

  await writeFile(new URL(`${name}.webp`, OUT), still);
  console.log(`${name.padEnd(10)} ${(still.length / 1024).toFixed(0)}KB`);
}));
