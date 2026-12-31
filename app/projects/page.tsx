import { playfair } from '@/app/ui/fonts';
import { PageShell } from '@/app/ui/page-shell';
import { Paper, Photo, Sticker, Tape, type StickerName, type TapeColor } from '@/app/ui/paper/materials';

type Project = {
  name: string;
  links: { label: string; href: string }[];
  points: string[];
  photo: { src: string; alt: string };
  sticker: StickerName;
  tape: TapeColor;
};

const projects: Project[] = [
  {
    name: 'Mojo Dojo Multiply',
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/thatchereames/mojo-dojo-multiply' },
      { label: 'Hosted Site', href: 'https://main.d1txqz2pehfgs1.amplifyapp.com/' },
    ],
    points: [
      'Developed in a software team of 5',
      'Organized using Agile Methodologies',
      'TypeScript with Konva visuals',
      'JSON/local-storage persistence',
      'Played by 15+ people outside the class',
    ],
    photo: { src: '/mojodojo.webp', alt: 'Mojo Dojo Multiply Screenshot' },
    sticker: 'trophy',
    tape: 'mustard',
  },
  {
    name: 'Personal Portfolio Site',
    links: [
      { label: 'GitHub Repo', href: 'https://github.com/thatchereames/portfolio-site' },
      { label: 'Hosted Site', href: 'https://thatchereames.com/' },
    ],
    points: [
      'Rebuilt from Ruby on Rails to Next.js',
      'Coded in React and TypeScript',
      'Utilizes Motion library',
      'Hosted using AWS Amplify',
    ],
    photo: { src: '/portfolio.webp', alt: 'Portfolio Site Screenshot' },
    sticker: 'nib',
    tape: 'sage',
  },
];

// Projects without a photo or public link.
const builds: { name: string; detail: string; tape: TapeColor }[] = [
  {
    name: 'Custom Unix Shell',
    detail: 'A shell written in C with process management, built-in commands, batch mode and history.',
    tape: 'blue',
  },
  {
    name: 'Self-Hosted Dev Server',
    detail: 'A headless Ubuntu machine set up with systemd, SSH keys, port forwarding and dynamic DNS.',
    tape: 'rose',
  },
];

export default function Projects() {
  return (
    <PageShell title='Projects'>
      <div className='flex flex-col gap-16 sm:gap-20 md:gap-24'>
        {projects.map((p, idx) => {
          const flip = idx % 2 === 1;
          return (
            <div
              key={p.name}
              className={`grid grid-cols-1 items-center gap-10 sm:gap-12 ${
                flip
                  ? 'md:grid-cols-[minmax(240px,0.85fr)_minmax(0,1.15fr)]'
                  : 'md:grid-cols-[minmax(0,1.15fr)_minmax(240px,0.85fr)]'
              }`}
            >
              <Paper
                as='article'
                variant='index'
                className={`${flip ? 'md:order-2 rotate-[0.6deg]' : '-rotate-[0.6deg]'}`}
                sheetClassName='p-5 sm:p-7 md:p-9'
                attachments={<Tape color={p.tape} className={flip ? 'tape-top-right' : 'tape-top-left'} />}
              >
                <h2
                  className={`${playfair.className} rule-red font-semibold pb-2 mb-3 text-2xl sm:text-3xl md:text-4xl text-[#171a21]`}
                >
                  {p.name}
                </h2>
                <div className='flex flex-wrap gap-4 underline pb-4 font-bold text-base sm:text-lg md:text-xl text-[#141111]'>
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target='_blank'
                      rel='noreferrer'
                      className='hover:opacity-75 transition-opacity'
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
                <ul className='list-disc pl-5 sm:pl-6 font-bold space-y-2 text-base sm:text-lg md:text-xl lg:text-2xl text-[#141111]/95'>
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </Paper>

              <Photo
                src={p.photo.src}
                alt={p.photo.alt}
                width={1600}
                height={1200}
                sizes='(max-width: 768px) 90vw, 400px'
                className={`mx-auto w-full max-w-sm sm:max-w-md md:max-w-none ${
                  flip ? 'md:order-1 -rotate-2' : 'rotate-2'
                }`}
                attachments={
                  <Sticker
                    name={p.sticker}
                    size='lg'
                    className={`absolute -bottom-8 ${
                      flip ? '-right-2 sm:-right-7 rotate-12' : '-left-2 sm:-left-7 -rotate-12'
                    }`}
                  />
                }
              />
            </div>
          );
        })}
      </div>

      <div className='mt-20 sm:mt-24 grid gap-12 md:grid-cols-2'>
        {builds.map((b, idx) => (
          <Paper
            key={b.name}
            as='article'
            variant='graph'
            className={idx % 2 ? 'rotate-1' : '-rotate-1'}
            sheetClassName='h-full px-5 pt-8 pb-7 sm:px-7'
            attachments={<Tape color={b.tape} />}
          >
            <h2 className={`${playfair.className} mb-2 text-2xl sm:text-3xl font-semibold text-[#171a21]`}>{b.name}</h2>
            <p className='text-lg md:text-xl font-medium leading-relaxed text-[#141111]/90'>{b.detail}</p>
          </Paper>
        ))}
      </div>
    </PageShell>
  );
}
