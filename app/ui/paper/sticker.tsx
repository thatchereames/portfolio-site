import Image from 'next/image';
import type { CSSProperties } from 'react';

/*
 * Die-cut vinyl stickers with animated art.
 *
 * Art: Google Noto Emoji, CC BY 4.0
 * (https://googlefonts.github.io/noto-emoji-animation/), self-hosted in
 * public/stickers by scripts/fetch-stickers.mjs. Stickers are static: only
 * the first frame of each animation is kept.
 *
 * Stickers never carry hand-drawn sketches: ink only goes on the page.
 */
export const STICKERS = {
  wave: 'Waving hand',
  gradcap: 'Graduation cap',
  laptop: 'Laptop',
  rocket: 'Rocket',
  coffee: 'Hot coffee',
  eagle: 'Eagle',
  brain: 'Brain',
  books: 'Stack of books',
  bulb: 'Light bulb',
  chart: 'Chart trending up',
  handshake: 'Handshake',
  letter: 'Love letter',
  camping: 'Tent at a campsite',
  trophy: 'Trophy',
  star: 'Star',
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
  const src = `/stickers/${name}.webp`;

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
