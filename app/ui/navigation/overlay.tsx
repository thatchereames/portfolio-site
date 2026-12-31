"use client";

import { motion, useScroll, useTransform } from 'motion/react';
import {
  TILE,
  GRAIN_URL,
  FIBERS_URL,
  PAPER_TEXTURE_OPACITY,
} from '@/app/ui/paper/textures';

// Global paper mask for everything drawn directly on the page (z-50).
// Lifted objects (z-60, see .lifted in globals.css) sit above this and
// carry their own <Texture /> so it rotates with them.
export default function PaperOverlay() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => (-v % TILE));

  return (
    <div className='pointer-events-none fixed inset-0 z-50 overflow-hidden'>
      <motion.div
        style={{
          y,
          height: `calc(100% + ${TILE}px)`,
          backgroundImage: GRAIN_URL,
          backgroundSize: `${TILE}px ${TILE}px`,
          opacity: PAPER_TEXTURE_OPACITY,
        }}
        className='absolute inset-x-0 top-0 mix-blend-overlay'
      />
      <motion.div
        style={{
          y,
          height: `calc(100% + ${TILE}px)`,
          backgroundImage: FIBERS_URL,
          backgroundSize: `${TILE}px ${TILE}px`,
          opacity: PAPER_TEXTURE_OPACITY,
        }}
        className='absolute inset-x-0 top-0 mix-blend-overlay'
      />
    </div>
  );
}
