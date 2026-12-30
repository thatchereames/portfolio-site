import Image from 'next/image';

/**
 * Every hand-drawn sketch, with the average stroke width (in source px)
 * measured from its alpha channel (ink area ÷ centerline length).
 *
 * A sketch is rendered at  width = --ink × (sourceWidth ÷ stroke),
 * so every sketch on the site draws with the same on-screen line weight
 * (--ink, set per breakpoint in globals.css). Size follows from the art:
 * small icons stay small, detailed emblems and wordmarks come out larger.
 *
 * Re-measure a new or edited sketch with:
 *   node scripts/measure-stroke.mjs <name>
 */
export const SKETCHES = {
  email: { src: '/email.webp', width: 300, height: 300, stroke: 5.29 },
  resume: { src: '/resume.webp', width: 350, height: 350, stroke: 7.91 },
  linkedin: { src: '/linkedin.webp', width: 300, height: 300, stroke: 6.85 },
  trojan: { src: '/trojan.webp', width: 570, height: 530, stroke: 4.77 },
  triton: { src: '/triton.webp', width: 445, height: 445, stroke: 4.28 },
  cplusplus: { src: '/cplusplus.webp', width: 370, height: 370, stroke: 5.37 },
  python: { src: '/python.webp', width: 440, height: 485, stroke: 6.21 },
  java: { src: '/java.webp', width: 580, height: 650, stroke: 5.17 },
  nextjs: { src: '/nextjs.webp', width: 365, height: 365, stroke: 5.24 },
  sql: { src: '/sql.webp', width: 755, height: 240, stroke: 5.92 },
  ember: { src: '/ember.webp', width: 1100, height: 380, stroke: 6.03 },
  related: { src: '/related.webp', width: 1850, height: 290, stroke: 6.18 },
  quikturn: { src: '/quikturn.webp', width: 1520, height: 315, stroke: 6.38 },
  todolist: { src: '/todolist.webp', width: 1070, height: 730, stroke: 6.33 },
  loginflowchart: { src: '/loginflowchart.webp', width: 1708, height: 600, stroke: 7.16 },
} as const;

export type SketchName = keyof typeof SKETCHES;

/** Largest --ink value in globals.css; used to pick a responsive source size. */
const MAX_INK = 1.3;

/** Size of a sketch in "ink units" (multiply by --ink for CSS px). */
export function inkUnits(name: SketchName) {
  const s = SKETCHES[name];
  return { w: s.width / s.stroke, h: s.height / s.stroke };
}

export function inkCalc(units: number) {
  return `calc(var(--ink) * ${units.toFixed(1)})`;
}

export function Sketch({
  name,
  alt = '',
  className = '',
}: {
  name: SketchName;
  alt?: string;
  className?: string;
}) {
  const s = SKETCHES[name];
  const { w } = inkUnits(name);

  return (
    <Image
      src={s.src}
      alt={alt}
      width={s.width}
      height={s.height}
      sizes={`${Math.ceil(w * MAX_INK)}px`}
      style={{ width: inkCalc(w) }}
      className={`ink h-auto max-w-none ${className}`}
    />
  );
}
