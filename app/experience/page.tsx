import { playfair } from '@/app/ui/fonts';
import { PageShell } from '@/app/ui/page-shell';
import { Sketch, type SketchName } from '@/app/ui/paper/sketch';
import { Paper, Sticker, Tape, type StickerName, type TapeColor } from '@/app/ui/paper/materials';

type ExperienceItem = {
  title: string;
  place: string;
  dates: string;
  description: string;
  /** Drawn at the top of the card as its letterhead. */
  letterhead?: { name: SketchName; alt: string };
  /** Tools and schools, drawn on the page beside the card. */
  tools: { name: SketchName; alt: string }[];
  /** Stuck on the card's corner. */
  sticker: StickerName;
  tape: TapeColor;
};

// Most recent first.
const experiences: ExperienceItem[] = [
  {
    title: 'Full Stack AI Product Engineering Intern',
    place: 'Quikturn, New York',
    dates: 'Aug 2026 – present',
    description:
      'Consolidated backend analytics into one logging system with TypeScript on Cloudflare Workers, so support can trace client issues in one place. Extended the internal Model Context Protocol (MCP) to connect more systems.',
    letterhead: { name: 'quikturn', alt: 'Quikturn' },
    tools: [],
    sticker: 'network',
    tape: 'blue',
  },
  {
    title: 'Financial Software & Database Internship',
    place: 'Related Companies, New York',
    dates: 'Jun – Aug 2026',
    description:
      'Resolved 10–15 IT tickets a week in the financial SQL database behind $70B+ in real estate assets. Mapped 20+ external systems for a migration spanning 2,000+ property LLCs.',
    letterhead: { name: 'related', alt: 'Related Companies' },
    tools: [{ name: 'sql', alt: 'SQL' }],
    sticker: 'chart',
    tape: 'mustard',
  },
  {
    title: 'Curriculum Developer & Instructor',
    place: 'CS Foreach, UC San Diego',
    dates: 'Oct 2022 – Jun 2026',
    description:
      'Designed 10+ workshops in Python, machine learning, APIs and web development, and taught 100+ students at 10+ schools.',
    tools: [{ name: 'triton', alt: 'UCSD Triton' }],
    sticker: 'laptop',
    tape: 'clear',
  },
  {
    title: 'VP Coding Instructor',
    place: 'Ember Coding Lab, Del Mar',
    dates: 'May 2025 – Jun 2026',
    description:
      'Taught K-12 students computer science with Roblox Studio and Trinket, coaching small groups and stepping in one-on-one as needed.',
    letterhead: { name: 'ember', alt: 'Ember' },
    tools: [{ name: 'python', alt: 'Python' }],
    sticker: 'bulb',
    tape: 'sage',
  },
  {
    title: 'Web App Development Team Lead',
    place: 'CSE 110, UC San Diego',
    dates: 'Sep – Dec 2025',
    description:
      'Led a 5-person Agile team on a TypeScript educational fighting game across 3 sprints, 300+ commits, and 14+ stand-ups.',
    tools: [],
    sticker: 'compass',
    tape: 'rose',
  },
  {
    title: 'Computer Science Teaching Assistant',
    place: 'La Jolla Elementary, with Professor Paul Cao',
    dates: 'Mar – Jun 2025',
    description:
      'Helped teach Scratch and the fundamentals of computer science, gave feedback on lessons, and sometimes led the class.',
    tools: [],
    sticker: 'books',
    tape: 'blue',
  },
  {
    title: 'Area Director',
    place: 'Camp Loll, Scouting America',
    dates: 'Summers, 2022 – 2024',
    description:
      'Led a team of up to 10 instructors serving about 150 students a day. Improved teaching and scheduling so a staff of 4 could serve as many participants as 8 had.',
    letterhead: { name: 'mountains', alt: '' },
    tools: [],
    sticker: 'camping',
    tape: 'sage',
  },
];

const awards = [
  {
    name: 'Adams National Eagle Scout Project of the Year',
    detail:
      'Raised $16,000+ to plan and install the Riverdale Outdoor Fitness Park, coordinating 400+ volunteer hours from 30+ people.',
  },
  { name: 'Eagle Scout', detail: 'The highest award in Scouting.' },
  { name: 'Outstanding Teacher Award', detail: 'Four years teaching computer science at UC San Diego.' },
  { name: 'Kiwanis Freedom Leadership Award', detail: 'For leadership and devotion.' },
];

// Small alternating tilts so the stack reads as hand-placed cards.
const cardTilts = ['-rotate-1', 'rotate-[0.6deg]', '-rotate-[0.4deg]', 'rotate-1'];
const inkTilts = ['rotate-3', '-rotate-3', 'rotate-2', '-rotate-2'];
const stickerTilts = ['rotate-12', '-rotate-6', 'rotate-6', '-rotate-12'];

export default function Experience() {
  return (
    <PageShell title='Experience'>
      <ol className='space-y-14 sm:space-y-16'>
        {experiences.map((exp, idx) => (
          <li key={exp.title}>
            <div className='grid lg:grid-cols-[minmax(0,1fr)_10rem] items-center gap-y-5'>
              <Paper
                as='article'
                variant='index'
                className={cardTilts[idx % cardTilts.length]}
                sheetClassName='px-5 pt-6 pb-8 sm:px-8 sm:pt-8 sm:pb-9'
                attachments={
                  <>
                    <Tape color={exp.tape} />
                    <Sticker
                      name={exp.sticker}
                      size='md'
                      className={`absolute -bottom-5 -right-3 sm:-right-5 ${stickerTilts[idx % stickerTilts.length]}`}
                    />
                  </>
                }
              >
                {exp.letterhead && (
                  <Sketch
                    name={exp.letterhead.name}
                    alt={exp.letterhead.alt}
                    className='mb-4 -rotate-2'
                  />
                )}
                <h2
                  className={`${playfair.className} rule-red pb-2 mb-2 text-2xl md:text-3xl font-semibold text-[#171a21]`}
                >
                  {exp.title}
                </h2>
                <p className='mb-3 sm:mb-4 flex flex-wrap justify-between gap-x-6 text-base md:text-lg text-[#141111]/75'>
                  <span>{exp.place}</span>
                  <span>{exp.dates}</span>
                </p>
                <p className='text-xl md:text-2xl font-medium leading-relaxed text-[#141111]/90'>
                  {exp.description}
                </p>
              </Paper>

              {/* Tools drawn on the page: below the card on phones, beside it on desktop */}
              {exp.tools.length > 0 && <div className='flex lg:flex-col items-center justify-start lg:justify-center gap-6 pl-2 lg:pl-8'>
                {exp.tools.map((t, i) => (
                  <Sketch
                    key={t.name}
                    name={t.name}
                    alt={t.alt}
                    className={inkTilts[(idx + i) % inkTilts.length]}
                  />
                ))}
              </div>}
            </div>
          </li>
        ))}
      </ol>

      <section className='mt-20 sm:mt-24 lg:mr-40'>
        <h2 className={`${playfair.className} mb-8 text-3xl sm:text-4xl font-bold tracking-tight text-[#171a21]`}>
          Awards
        </h2>
        <Paper
          variant='index'
          className='rotate-[0.5deg]'
          sheetClassName='px-5 py-7 sm:px-8 sm:py-9'
          attachments={
            <>
              <Tape color='mustard' />
              <Sticker name='eagle' size='lg' className='absolute -top-9 -right-2 sm:-right-6 rotate-6' />
            </>
          }
        >
          <ul className='space-y-6'>
            {awards.map((a) => (
              <li key={a.name}>
                <h3 className={`${playfair.className} pr-14 text-xl md:text-2xl font-semibold text-[#171a21]`}>{a.name}</h3>
                <p className='mt-1 text-lg md:text-xl font-medium leading-relaxed text-[#141111]/90'>{a.detail}</p>
              </li>
            ))}
          </ul>
        </Paper>
      </section>
    </PageShell>
  );
}

