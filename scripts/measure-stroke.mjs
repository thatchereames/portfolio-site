// Measures the average stroke width of a sketch in source pixels.
//   node scripts/measure-stroke.mjs email trojan ...
// stroke ≈ (alpha-weighted ink area) ÷ (centerline length after thinning).
// Paste the result into SKETCHES in app/ui/paper/sketch.tsx.
import sharp from 'sharp';

function thin(img, w, h) {
  const P = (x, y) => img[y * w + x];
  let changed = true;
  while (changed) {
    changed = false;
    for (let step = 0; step < 2; step++) {
      const del = [];
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          if (!P(x, y)) continue;
          const p = [P(x, y - 1), P(x + 1, y - 1), P(x + 1, y), P(x + 1, y + 1),
            P(x, y + 1), P(x - 1, y + 1), P(x - 1, y), P(x - 1, y - 1)];
          const B = p.reduce((a, b) => a + b, 0);
          if (B < 2 || B > 6) continue;
          let A = 0;
          for (let k = 0; k < 8; k++) if (!p[k] && p[(k + 1) % 8]) A++;
          if (A !== 1) continue;
          if (step === 0 ? p[0] * p[2] * p[4] || p[2] * p[4] * p[6]
                         : p[0] * p[2] * p[6] || p[0] * p[4] * p[6]) continue;
          del.push(y * w + x);
        }
      }
      for (const i of del) img[i] = 0;
      if (del.length) changed = true;
    }
  }
}

for (const name of process.argv.slice(2)) {
  const { data, info } = await sharp(`public/${name}.webp`)
    .ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const bin = new Uint8Array(w * h);
  let area = 0;
  for (let i = 0; i < w * h; i++) {
    const a = data[i * c + 3] / 255;
    area += a;
    if (a > 0.5) bin[i] = 1;
  }
  thin(bin, w, h);
  let len = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      if (!bin[i]) continue;
      len += 0.5 * (bin[i + 1] + bin[i - 1] + bin[i + w] + bin[i - w])
        + 0.5 * Math.SQRT2 * (bin[i + w + 1] + bin[i + w - 1] + bin[i - w + 1] + bin[i - w - 1]);
    }
  }
  console.log(`${name}: { width: ${w}, height: ${h}, stroke: ${(area / len).toFixed(2)} }`);
}
