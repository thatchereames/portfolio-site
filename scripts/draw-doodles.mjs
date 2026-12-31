// Draws the landing-page doodles as pen strokes and writes them to
// public/doodles/<name>.svg.
//
// Each stroke wobbles slightly, varies in pressure and tapers at the ends,
// and straight lines overshoot their corners, to sit alongside the scanned
// sketches in public/. Output is deterministic.
//
// Usage: node scripts/draw-doodles.mjs
// Paste the printed sizes into SKETCHES in app/ui/paper/sketch.tsx.
import { mkdir, writeFile } from 'node:fs/promises';

const OUT = new URL('../public/doodles/', import.meta.url);
const PEN = 5.5;
const PAD = 8;

function rng(seed) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Catmull-Rom through the points. */
function smooth(pts) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b, c, d] = [pts[i - 1] ?? pts[i], pts[i], pts[i + 1], pts[i + 2] ?? pts[i + 1]];
    for (let k = 0; k < 12; k++) {
      const t = k / 12;
      out.push([0, 1].map((n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t
        + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t
        + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t)));
    }
  }
  out.push(pts.at(-1));
  return out;
}

/** Evenly spaced points along a polyline. */
function resample(pts, step) {
  const at = [0];
  for (let i = 1; i < pts.length; i++) {
    at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  const len = at.at(-1);
  const n = Math.max(3, Math.round(len / step));
  const out = [];
  let j = 1;
  for (let i = 0; i <= n; i++) {
    const s = (i / n) * len;
    while (j < pts.length - 1 && at[j] < s) j++;
    const t = (s - at[j - 1]) / (at[j] - at[j - 1] || 1);
    out.push([0, 1].map((k) => pts[j - 1][k] + (pts[j][k] - pts[j - 1][k]) * t));
  }
  return { pts: out, len };
}

function drawing(seed) {
  const rand = rng(seed);
  const paths = [];
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  let ink = 0;
  let length = 0;

  function pen(raw, { w = PEN, wobble = 1.3 } = {}) {
    const { pts, len } = resample(raw, 9);
    const ph = [rand(), rand(), rand(), rand()].map((r) => r * Math.PI * 2);
    const left = [];
    const right = [];
    pts.forEach(([x, y], i) => {
      const s = (i / (pts.length - 1)) * len;
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const [nx, ny] = [-(b[1] - a[1]) / d, (b[0] - a[0]) / d];
      const off = wobble * (Math.sin(s / 41 + ph[0]) + 0.5 * Math.sin(s / 17 + ph[1]));
      const lift = Math.min(1, 0.45 + Math.min(s, len - s) / 22);
      const half = (w / 2) * lift * (1 + 0.13 * Math.sin(s / 33 + ph[2]) + 0.07 * Math.sin(s / 13 + ph[3]));
      const [cx, cy] = [x + nx * off, y + ny * off];
      left.push([cx + nx * half, cy + ny * half]);
      right.push([cx - nx * half, cy - ny * half]);
      ink += 2 * half * (len / pts.length);
    });
    length += len;
    const ring = [...left, ...right.reverse()];
    for (const [x, y] of ring) {
      box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], y);
      box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], y);
    }
    paths.push(ring);
  }

  const api = {
    curve: (pts, o) => pen(smooth(pts), o),
    /** Straight line that runs a little past both ends. */
    line: (x1, y1, x2, y2, { over = 7, ...o } = {}) => {
      const d = Math.hypot(x2 - x1, y2 - y1);
      const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
      const [p, q] = [over * (0.4 + rand()), over * (0.4 + rand())];
      const bow = (rand() - 0.5) * d * 0.025;
      pen(smooth([
        [x1 - ux * p, y1 - uy * p],
        [(x1 + x2) / 2 - uy * bow, (y1 + y2) / 2 + ux * bow],
        [x2 + ux * q, y2 + uy * q],
      ]), o);
    },
    /** Corners stay sharp because every side is its own line. */
    poly: (pts, o) => pts.slice(1).forEach((p, i) => api.line(...pts[i], ...p, o)),
    /** Closed by hand: the end drifts past the start. */
    loop: (cx, cy, rx, ry = rx, o) => {
      const from = rand() * Math.PI * 2;
      const n = 14;
      pen(smooth(Array.from({ length: n + 2 }, (_, i) => {
        const a = from + (i / n) * Math.PI * 2;
        const k = 1 + (i / n - 0.5) * 0.09;
        return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
      })), { wobble: 0.8, ...o });
    },
    dot: (x, y, r = 4) => pen([[x - r, y], [x, y + 1], [x + r, y]], { w: r * 2.4, wobble: 0 }),
    /** Parallel shading lines between two edges. */
    hatch: (a, b, c, d, n, o) => {
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0.5 : i / (n - 1);
        const mix = (p, q) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
        api.line(...mix(a, b), ...mix(c, d), { over: 5, w: PEN * 0.72, ...o });
      }
    },
    svg() {
      const [w, h] = [box[2] - box[0] + PAD * 2, box[3] - box[1] + PAD * 2].map(Math.ceil);
      const f = ([x, y]) => `${(x - box[0] + PAD).toFixed(1)} ${(y - box[1] + PAD).toFixed(1)}`;
      const d = paths.map((ring) => {
        const mid = (i) => {
          const [p, q] = [ring[i % ring.length], ring[(i + 1) % ring.length]];
          return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        };
        return `M${f(mid(0))}${ring.map((_, i) => `Q${f(ring[(i + 1) % ring.length])} ${f(mid(i + 1))}`).join('')}Z`;
      });
      return {
        w, h, stroke: ink / length,
        text: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="#0b0b0b">${d.map((p) => `<path d="${p}"/>`).join('')}</svg>\n`,
      };
    },
  };
  return api;
}

const DOODLES = {
  // Ridge line with snow caps and two pines
  mountains(p) {
    p.poly([[40, 400], [215, 130], [330, 300]]);
    p.poly([[262, 400], [450, 60], [680, 400]]);
    p.poly([[163, 212], [192, 232], [212, 200], [238, 226], [262, 200]], { over: 2 });
    p.poly([[392, 165], [424, 198], [452, 156], [484, 196], [524, 170]], { over: 2 });
    p.hatch([470, 215], [555, 330], [520, 290], [600, 385], 5);
    p.hatch([228, 250], [262, 330], [252, 285], [282, 362], 3);
    p.curve([[0, 404], [180, 398], [400, 407], [600, 399], [760, 405]]);
    for (const [x, y, s] of [[95, 404, 1], [668, 404, 1.25]]) {
      p.line(x, y - 118 * s, x, y + 6, { over: 3 });
      for (const [dy, r] of [[98, 17], [72, 27], [44, 37]]) {
        p.curve([[x - r * s, y - (dy - 22) * s], [x - r * 0.4 * s, y - (dy - 6) * s], [x, y - (dy + 8) * s], [x + r * 0.4 * s, y - (dy - 6) * s], [x + r * s, y - (dy - 22) * s]]);
      }
    }
    p.loop(610, 92, 34);
  },

  // Binary search tree with the search path shaded
  tree(p) {
    const R = 31;
    const nodes = [[250, 40], [125, 160], [375, 160], [55, 285], [190, 285], [310, 285], [445, 285]];
    for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) {
      const [[x1, y1], [x2, y2]] = [nodes[a], nodes[b]];
      const d = Math.hypot(x2 - x1, y2 - y1);
      const [ux, uy] = [(x2 - x1) / d, (y2 - y1) / d];
      p.line(x1 + ux * R, y1 + uy * R, x2 - ux * R, y2 - uy * R, { over: 3 });
    }
    nodes.forEach(([x, y]) => p.loop(x, y, R));
    for (const i of [0, 2, 5]) {
      const [x, y] = nodes[i];
      p.hatch([x - 22, y + 2], [x + 2, y + 22], [x - 2, y - 22], [x + 22, y - 2], 4, { over: 1 });
    }
  },

  // Paper plane that has just done a loop
  plane(p) {
    p.poly([[470, 95], [700, 10], [600, 215], [553, 130], [470, 95]], { over: 5 });
    p.line(553, 130, 700, 10, { over: 2 });
    p.poly([[553, 130], [548, 205], [578, 172]], { over: 3 });
    const trail = resample(smooth([[505, 185], [440, 250], [340, 270], [265, 215], [290, 140], [360, 150], [365, 235], [280, 310], [150, 325], [10, 270]]), 6).pts;
    for (let i = 0; i + 5 < trail.length; i += 9) p.curve([trail[i], trail[i + 2], trail[i + 5]], { wobble: 0.3 });
  },

  // Scatter plot with a fitted line
  plot(p) {
    p.line(40, 10, 40, 300, { over: 12 });
    p.line(40, 300, 400, 300, { over: 12 });
    p.poly([[24, 28], [40, 2], [57, 27]], { over: 1 });
    p.poly([[386, 284], [414, 300], [387, 317]], { over: 1 });
    p.line(68, 262, 372, 62);
    for (const [x, y] of [[92, 215], [122, 258], [150, 178], [186, 214], [214, 132], [246, 178], [276, 96], [312, 134], [340, 52], [362, 104]]) {
      p.line(x - 7, y - 7, x + 7, y + 7, { over: 1 });
      p.line(x - 7, y + 7, x + 7, y - 7, { over: 1 });
    }
  },

  // Integral of f(x) dx
  integral(p) {
    p.curve([[92, 22], [78, 4], [58, 14], [52, 60], [50, 130], [44, 196], [26, 216], [6, 202]]);
    p.curve([[178, 62], [164, 50], [150, 62], [146, 100], [140, 160], [128, 182]]);
    p.line(122, 104, 172, 101, { over: 2 });
    p.curve([[214, 62], [196, 90], [195, 130], [212, 164]]);
    p.curve([[232, 90], [246, 92], [256, 134], [274, 136]]);
    p.line(272, 90, 232, 138, { over: 2 });
    p.curve([[290, 60], [308, 90], [308, 132], [288, 166]]);
    p.curve([[392, 96], [370, 88], [352, 106], [356, 132], [376, 136], [394, 116]]);
    p.curve([[402, 44], [397, 90], [394, 126], [406, 138]]);
    p.curve([[428, 90], [442, 92], [452, 134], [470, 136]]);
    p.line(468, 90, 428, 138, { over: 2 });
  },

  // Running shoe at speed
  shoe(p) {
    p.curve([[118, 60], [112, 110], [104, 160], [106, 196]]);
    p.curve([[118, 60], [140, 78], [172, 80], [204, 52]]);
    p.curve([[204, 52], [240, 100], [290, 132], [350, 142], [404, 158], [424, 196]]);
    p.curve([[98, 198], [180, 204], [240, 196], [320, 204], [432, 198]]);
    p.curve([[98, 198], [92, 222], [110, 234], [200, 232], [250, 224], [330, 236], [410, 232], [436, 216], [432, 198]]);
    p.hatch([218, 92], [288, 146], [244, 70], [312, 122], 4, { over: 2 });
    p.curve([[150, 186], [186, 150], [236, 140], [262, 150]]);
    p.curve([[176, 192], [210, 164], [250, 160], [286, 172]]);
    p.curve([[352, 146], [340, 172], [346, 198]]);
    p.line(8, 100, 78, 98);
    p.line(30, 146, 84, 145);
    p.line(0, 192, 70, 190);
  },

  braces(p) {
    p.curve([[62, 4], [38, 10], [36, 50], [32, 74], [8, 86], [32, 98], [36, 122], [38, 162], [62, 170]]);
    p.curve([[176, 4], [200, 10], [202, 50], [206, 74], [230, 86], [206, 98], [202, 122], [200, 162], [176, 170]]);
    p.dot(92, 92, 5);
    p.dot(119, 91, 5);
    p.dot(146, 93, 5);
  },

  cube(p) {
    p.poly([[10, 62], [120, 60], [122, 172], [11, 174], [10, 62]]);
    p.poly([[58, 12], [170, 10], [172, 122]]);
    p.line(10, 62, 58, 12);
    p.line(120, 60, 170, 10);
    p.line(122, 172, 172, 122);
    p.hatch([130, 66], [130, 150], [164, 32], [164, 114], 5, { over: 0 });
  },

  spark(p) {
    p.line(45, 4, 45, 88, { over: 2 });
    p.line(4, 46, 88, 45, { over: 2 });
    p.line(24, 24, 66, 67, { over: 0 });
    p.line(66, 24, 24, 67, { over: 0 });
  },
};

await mkdir(OUT, { recursive: true });
let seed = 11;
for (const [name, draw] of Object.entries(DOODLES)) {
  const p = drawing(seed++);
  draw(p);
  const { w, h, stroke, text } = p.svg();
  await writeFile(new URL(`${name}.svg`, OUT), text);
  console.log(`${name}: { src: '/doodles/${name}.svg', width: ${w}, height: ${h}, stroke: ${stroke.toFixed(2)} }, // ${(text.length / 1024).toFixed(0)}KB`);
}
