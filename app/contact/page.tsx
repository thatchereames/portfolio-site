import { playfair } from '@/app/ui/fonts';
import { PageShell } from '@/app/ui/page-shell';
import { Sketch } from '@/app/ui/paper/sketch';
import { Paper, Sticker, Tape } from '@/app/ui/paper/materials';

const rows = [
  {
    label: 'Email',
    href: 'mailto:thatcher.eames@gmail.com',
    text: 'thatcher.eames@gmail.com',
    external: false,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/thatchereames/',
    text: 'linkedin.com/in/thatchereames',
    external: true,
  },
];

export default function Contact() {
  return (
    <PageShell title='Contact Me'>
      {/* The icons are drawn on the page around the card, not on it */}
      <div className='relative max-w-2xl'>
        <Paper
          variant='index'
          className='rotate-1'
          sheetClassName='p-6 sm:p-8 md:p-12'
          attachments={
            <>
              <Tape className='tape-top-left' color='rose' />
              <Tape className='tape-top-right' color='rose' />
              <Sticker
                name='letter'
                size='lg'
                decorative
                className='absolute -bottom-12 -left-3 sm:-bottom-10 sm:-left-10 -rotate-12'
              />
            </>
          }
        >
          <div className='space-y-6'>
            {rows.map((r) => (
              <div key={r.label} className='min-w-0'>
                <h2 className={`${playfair.className} rule-red font-semibold pb-1 mb-2 text-2xl sm:text-3xl text-[#171a21]`}>
                  {r.label}
                </h2>
                <p className='font-medium text-lg sm:text-xl md:text-2xl'>
                  <a
                    href={r.href}
                    {...(r.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className='underline break-all sm:break-normal hover:opacity-75 transition-opacity'
                  >
                    {r.text}
                  </a>
                </p>
              </div>
            ))}
          </div>
        </Paper>

        {/* Beside each row on sm+, a row under the card on phones */}
        <div className='mt-12 flex justify-end gap-8 pr-4 sm:mt-0 sm:pr-0 sm:absolute sm:top-6 sm:bottom-6 sm:-right-24 md:-right-28 sm:flex-col sm:justify-around sm:gap-0'>
          <Sketch name='email' className='rotate-6' />
          <Sketch name='linkedin' className='-rotate-6' />
        </div>
      </div>

      <p className='mt-16 sm:mt-20 text-sm text-[#141111]/60'>
        Stickers:{' '}
        <a
          href='https://googlefonts.github.io/noto-emoji-animation/'
          target='_blank'
          rel='noreferrer'
          className='underline hover:opacity-75'
        >
          Noto Emoji
        </a>{' '}
        by Google, licensed{' '}
        <a
          href='https://creativecommons.org/licenses/by/4.0/'
          target='_blank'
          rel='noreferrer'
          className='underline hover:opacity-75'
        >
          CC BY 4.0
        </a>
        .
      </p>
    </PageShell>
  );
}
