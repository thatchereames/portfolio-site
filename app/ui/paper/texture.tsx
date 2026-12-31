import type { CSSProperties } from 'react';
import {
  TILE,
  FILM_TILE,
  GRAIN_URL,
  FIBERS_URL,
  FILM_URL,
  PAPER_TEXTURE_OPACITY,
} from './textures';

type Variant = 'paper' | 'photo';

const layer =
  'pointer-events-none absolute inset-0 z-3 rounded-[inherit]';

function Layer({ style, className = '' }: { style: CSSProperties; className?: string }) {
  return <span aria-hidden='true' className={`${layer} ${className}`} style={style} />;
}

/**
 * A texture mask that lives *inside* a lifted object, so it rotates and
 * scrolls with it. The parent must be positioned and isolated (the
 * material components handle this).
 *
 * - paper:   same grain + fibers as the global overlay
 * - photo:   fine film grain + a soft print sheen
 * (Stickers have their own gloss, masked to the art: see sticker.tsx.)
 */
export function Texture({ variant = 'paper' }: { variant?: Variant }) {
  if (variant === 'paper') {
    return (
      <>
        <Layer
          className='mix-blend-overlay'
          style={{
            backgroundImage: GRAIN_URL,
            backgroundSize: `${TILE}px ${TILE}px`,
            opacity: PAPER_TEXTURE_OPACITY,
          }}
        />
        <Layer
          className='mix-blend-overlay'
          style={{
            backgroundImage: FIBERS_URL,
            backgroundSize: `${TILE}px ${TILE}px`,
            opacity: PAPER_TEXTURE_OPACITY,
          }}
        />
      </>
    );
  }

  return (
    <>
      <Layer
        className='mix-blend-overlay'
        style={{
          backgroundImage: FILM_URL,
          backgroundSize: `${FILM_TILE}px ${FILM_TILE}px`,
          opacity: 0.16,
        }}
      />
      <Layer
        className='mix-blend-soft-light'
        style={{
          backgroundImage:
            'linear-gradient(118deg, rgb(255 255 255 / 0) 28%, rgb(255 255 255 / 0.55) 44%, rgb(255 255 255 / 0) 58%)',
        }}
      />
    </>
  );
}
