import Image from 'next/image';
import type { CSSProperties } from 'react';

/*
 * Die-cut stickers in the style of old field-guide and luggage labels:
 * dark linework over flat, muted inks that match the tape colors.
 *
 * Art lives in public/stickers/<name>.svg. Every file shares a 96-unit
 * viewBox, a 2.6 outline and the same palette; keep to those when adding one.
 *
 * Stickers never carry hand-drawn sketches: ink only goes on the page.
 */
export const STICKERS = {
  gradcap: 'Graduation cap',
  laptop: 'Laptop',
  coffee: 'Mug of coffee',
  eagle: 'Bald eagle',
  network: 'Neural network diagram',
  books: 'Stack of books',
  bulb: 'Light bulb',
  chart: 'Bar chart report',
  compass: 'Compass',
  letter: 'Sealed letter',
  camping: 'Tent among pine trees',
  trophy: 'Trophy',
  nib: 'Fountain pen nib',
} as const;

export type StickerName = keyof typeof STICKERS;
export type StickerSize = 'sm' | 'md' | 'lg';

export function Sticker({
  name,
  size = 'md',
  className = '',
  decorative = false,
}: {
  name: StickerName;
  size?: StickerSize;
  className?: string;
  /** Hide from assistive tech when the sticker only repeats nearby text. */
  decorative?: boolean;
}) {
  const src = `/stickers/${name}.svg`;

  return (
    <span
      className={`sticker sticker-${size} ${className}`}
      style={{ '--art': `url(${src})` } as CSSProperties}
    >
      <span className='sticker-cut'>
        <Image
          src={src}
          alt={decorative ? '' : STICKERS[name]}
          width={192}
          height={192}
          unoptimized
          draggable={false}
        />
      </span>
      <span aria-hidden='true' className='sticker-gloss' />
    </span>
  );
}
