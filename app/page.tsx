import Image from 'next/image';
import Link from 'next/link';
import { signature, newsCycle, playfair } from '@/app/ui/fonts';
import { Sketch, type SketchName } from '@/app/ui/paper/sketch';
import { Paper, Photo, Sticker, Tape } from '@/app/ui/paper/materials';

/*
 * Scroll-free landing page, laid out as a desk:
 *   row 1  space for the nav
 *   row 2  name + portrait (sized by viewport height so it always fits)
 *   row 3  desk: to-do scrap, "currently" card, flowchart, taped photo
 *
 * Doodles are drawn straight on the page in the margins around row 2.
 *
 * The desk pieces are staggered with translate (which doesn't take up
 * layout height) so the page stays scroll-free. Sketches go on the page or
 * on paper, never on stickers.
 */
// Positions are relative to the name + portrait row.
const doodles: { name: SketchName; className: string }[] = [
  { name: 'integral', className: 'hidden md:block left-[2%] top-[8%] xl:left-[4%] xl:top-[5%] -rotate-6' },
  { name: 'tree', className: 'hidden lg:block left-0 xl:left-[3%] top-[62%] rotate-3' },
  { name: 'shoe', className: 'hidden md:block [@media(height<42rem)]:hidden left-[30%] lg:left-[42%] bottom-[6%] lg:bottom-[12%] xl:bottom-[5%] -rotate-6' },
  { name: 'python', className: 'right-0 top-[28%] md:hidden lg:block lg:top-[32%] xl:right-[3%] xl:top-[27%] -rotate-6' },
];

export default function Home() {
  return (
    <div className='home-ink scrolless relative h-dvh w-full overflow-hidden grid grid-rows-[auto_minmax(0,1fr)_auto] px-4 sm:px-6 md:px-10 lg:px-14 pb-6 sm:pb-8 md:pb-10'>
      <div aria-hidden='true' className='h-24 lg:h-28' />

      {/* Name + portrait */}
      <section className='relative min-h-0 flex flex-col-reverse md:flex-row items-center justify-center gap-1 sm:gap-3 md:gap-4 lg:gap-10'>
        <div
          aria-hidden='true'
          className='absolute inset-0 mx-auto max-w-[100rem] pointer-events-none [@media(height<36rem)]:hidden'
        >
          {doodles.map((d) => (
            <Sketch key={d.name} name={d.name} className={`absolute ${d.className}`} />
          ))}
        </div>

        <div className='relative text-center select-none'>
          <h2
            className={`${newsCycle.className} text-xl sm:text-2xl md:text-xl lg:text-2xl text-[#141111]/80 tracking-wide mb-1 sm:mb-2`}
          >
            hi, my name is
          </h2>
          <h1
            className={`${signature.className} text-[#171a21] whitespace-nowrap leading-[0.9] antialiased text-[min(15vw,9dvh,5.8rem)] md:text-[min(8.5vw,13dvh,7.5rem)] -mt-1 md:-mt-2`}
          >
            Thatcher Eames
          </h1>
        </div>

        <Image
          src='/profile-new.webp'
          width={1400}
          height={1968}
          preload
          sizes='(max-width: 768px) 260px, 340px'
          alt='Sketch of Thatcher'
          className='ink h-[min(32dvh,22rem)] md:h-[min(44dvh,30rem)] w-auto max-w-none'
        />
      </section>

      {/* Desk */}
      <section
        aria-label='Desk'
        className='relative w-full max-w-7xl mx-auto flex items-end justify-center sm:justify-between gap-4 pt-8 md:pt-6'
      >
        {/* To-do list on a torn scrap of lined paper */}
        <Paper
          variant='lined'
          torn='top'
          seed={3}
          className='hidden sm:block shrink-0 -rotate-3 translate-y-1'
          sheetClassName='px-3 pt-5 pb-3 lg:px-4 lg:pt-6'
          attachments={
            <>
              <Tape className='tape-top-left' color='sage' />
              <Sticker name='coffee' size='md' className='absolute -right-5 -top-7 rotate-6' />
            </>
          }
        >
          <Sketch
            name='todolist'
            alt='To-do list: database updates, read for bookclub, algorithms practice, evening run'
          />
        </Paper>

        {/* What I'm up to: a lifted index card */}
        <Paper
          variant='index'
          className='shrink min-w-0 w-[min(52vw,15rem)] sm:w-[15rem] lg:w-[16.5rem] rotate-2 -translate-y-3 sm:-translate-y-8'
          sheetClassName='px-3.5 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4'
          attachments={
            <>
              <Tape className='tape-top-left' color='mustard' />
              <Sticker
                name='gradcap'
                size='md'
                className='absolute -top-6 -right-4 sm:-right-6 rotate-12'
              />
            </>
          }
        >
          <h3
            className={`${playfair.className} rule-red pb-1 mb-2 text-base sm:text-lg font-semibold text-[#171a21]`}
          >
            Currently
          </h3>
          <ul className='space-y-1 text-[0.8rem] sm:text-[0.95rem] leading-snug text-[#141111]/90'>
            <li>M.S. Computer Science @ USC</li>
            <li>Fall intern @ Quikturn</li>
            <li>Off hours: running &amp; hiking</li>
          </ul>
        </Paper>

        {/* Login flowchart on graph paper, higher up the desk */}
        <Paper
          variant='graph'
          className='hidden xl:block shrink-0 rotate-1 -translate-y-14'
          sheetClassName='px-4 py-3'
          attachments={
            <>
              <Tape color='blue' />
              <Sticker name='laptop' size='md' className='absolute -left-9 -bottom-7 -rotate-12' />
            </>
          }
        >
          <Sketch name='loginflowchart' alt='Login flowchart sketch' />
        </Paper>

        <Photo
          src='/mojodojo.webp'
          alt='Mojo Dojo Multiply running on a desk monitor'
          width={1600}
          height={1200}
          sizes='(max-width: 640px) 38vw, (max-width: 768px) 30vw, 240px'
          className='rotate-3 shrink-0 w-[38vw] sm:w-[30vw] md:w-[min(19vw,15rem,26dvh)] translate-y-1'
          attachments={
            <Link
              href='/contact'
              aria-label='Contact Thatcher'
              className='absolute -bottom-6 -left-6 sm:-left-9 z-20 -rotate-12 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141111]'
            >
              <Sticker name='letter' size='md' decorative className='' />
            </Link>
          }
        />
      </section>
    </div>
  );
}
