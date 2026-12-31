import type { ReactNode } from 'react';
import { playfair } from '@/app/ui/fonts';

/**
 * Shared frame for inner pages so every title starts at the same x/y.
 * Deliberately has no z-index: lifted materials inside must be able to
 * rise above the global paper overlay.
 */
export function PageShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className='w-full min-h-dvh flex justify-center px-4 sm:px-6 md:px-8'>
      <div className='w-full max-w-4xl pt-24 sm:pt-28 md:pt-32 pb-20 sm:pb-28'>
        <h1
          className={`${playfair.className} mb-10 sm:mb-14 text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#171a21]`}
        >
          {title}
        </h1>
        {children}
      </div>
    </div>
  );
}
