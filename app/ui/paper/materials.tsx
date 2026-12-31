import Image from 'next/image';
import type { ReactNode, CSSProperties } from 'react';
import { Texture } from './texture';

/* ------------------------------------------------------------------ */
/* Tape                                                                */
/* ------------------------------------------------------------------ */

export type TapeColor = 'clear' | 'mustard' | 'sage' | 'rose' | 'blue';

export function Tape({
  className = 'tape-top-center',
  color = 'clear',
}: {
  className?: string;
  color?: TapeColor;
}) {
  return <span aria-hidden='true' className={`tape tape-${color} ${className}`} />;
}

/* ------------------------------------------------------------------ */
/* Paper: index cards and scraps                                       */
/* ------------------------------------------------------------------ */

type PaperVariant = 'index' | 'lined' | 'graph' | 'kraft';

/** Deterministic jagged edge so a scrap tears the same way every render. */
function tornClip(edge: 'top' | 'bottom', seed: number) {
  let t = seed;
  const rand = () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
  const steps = 28;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = ((i / steps) * 100).toFixed(2);
    const d = (rand() * 5 + (i % 2) * 1.5).toFixed(1);
    pts.push(edge === 'top' ? `${x}% ${d}px` : `${x}% calc(100% - ${d}px)`);
  }
  return edge === 'top'
    ? `polygon(${pts.join(', ')}, 100% 100%, 0 100%)`
    : `polygon(0 0, 100% 0, ${pts.reverse().join(', ')})`;
}

/**
 * A lifted sheet of paper. It sits above the global paper overlay and
 * carries its own paper texture, so the grain rotates with the sheet.
 * `attachments` (tape, stickers) render outside the torn clip-path.
 */
export function Paper({
  variant = 'index',
  torn,
  seed = 7,
  className = '',
  sheetClassName = '',
  attachments,
  children,
  as: Tag = 'div',
}: {
  variant?: PaperVariant;
  torn?: 'top' | 'bottom';
  seed?: number;
  className?: string;
  sheetClassName?: string;
  attachments?: ReactNode;
  children: ReactNode;
  as?: 'div' | 'article' | 'section';
}) {
  const style: CSSProperties | undefined = torn
    ? { clipPath: tornClip(torn, seed) }
    : undefined;

  return (
    <Tag className={`paper ${torn ? 'paper-torn' : ''} lifted ${className}`}>
      <div className={`paper-sheet paper-${variant} ${sheetClassName}`} style={style}>
        {children}
        <Texture variant='paper' />
      </div>
      {attachments}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Photo                                                               */
/* ------------------------------------------------------------------ */

export function Photo({
  src,
  alt,
  width,
  height,
  sizes,
  className = '',
  tape = <Tape />,
  attachments,
  preload,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  tape?: ReactNode;
  attachments?: ReactNode;
  preload?: boolean;
}) {
  return (
    <figure className={`physical-photo lifted ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        preload={preload}
        className='w-full h-auto object-cover'
      />
      <Texture variant='photo' />
      {tape}
      {attachments}
    </figure>
  );
}

export { Sticker, type StickerName } from './sticker';
