import { playfair } from '@/app/ui/fonts';
import { PageShell } from '@/app/ui/page-shell';
import { Sketch, type SketchName } from '@/app/ui/paper/sketch';
import { Paper, Sticker, Tape, type StickerName, type TapeColor } from '@/app/ui/paper/materials';

type ExperienceItem = {
  title: string;
  description: string;
  /** Company wordmark, drawn as the card's letterhead. */
  wordmark?: { name: SketchName; alt: string };
  /** Tools and schools, drawn on the page beside the card. */
  tools: { name: SketchName; alt: string }[];
  /** Stuck on the card's corner. */
  sticker: StickerName;
  tape: TapeColor;
};

const experiences: ExperienceItem[] = [
  {
    title: 'Financial Software & Database Internship',
    description:
      'Summer internship at Related Companies working on their JD Edwards financial software and SQL databases.',
    wordmark: { name: 'related', alt: 'Related Companies' },
    tools: [{ name: 'sql', alt: 'SQL' }],
    sticker: 'chart',
    tape: 'mustard',
  },
  {
    title: 'Web App Development Team Lead',
    description:
      'Led a 5-person Agile team on a TypeScript educational fighting game across 3 sprints, 300+ commits, and 14+ stand-ups.',
    tools: [{ name: 'triton', alt: 'UCSD Triton' }],
    sticker: 'handshake',
    tape: 'clear',
  },
  {
    title: 'VP Coding Instructor',
    description:
      'Educate young learners in varying Computer Science subjects and encouraged future involvement.',
    wordmark: { name: 'ember', alt: 'Ember' },
    tools: [{ name: 'python', alt: 'Python' }],
    sticker: 'bulb',
    tape: 'sage',
  },
  {
    title: 'Computer Science Teaching Assistant',
    description:
      'Assisted university professor in the education of young academics in the fundamentals of computer science.',
    tools: [
      { name: 'cplusplus', alt: 'C++' },
      { name: 'java', alt: 'Java' },
    ],
    sticker: 'books',
    tape: 'rose',
  },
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
                {exp.wordmark && (
                  <Sketch
                    name={exp.wordmark.name}
                    alt={exp.wordmark.alt}
                    className='mb-4 -rotate-2'
                  />
                )}
                <h2
                  className={`${playfair.className} rule-red pb-2 mb-3 sm:mb-4 text-2xl md:text-3xl font-semibold text-[#171a21]`}
                >
                  {exp.title}
                </h2>
                <p className='text-xl md:text-2xl font-medium leading-relaxed text-[#141111]/90'>
                  {exp.description}
                </p>
              </Paper>

              {/* Tools drawn on the page: below the card on phones, beside it on desktop */}
              <div className='flex lg:flex-col items-center justify-start lg:justify-center gap-6 pl-2 lg:pl-8'>
                {exp.tools.map((t, i) => (
                  <Sketch
                    key={t.name}
                    name={t.name}
                    alt={t.alt}
                    className={inkTilts[(idx + i) % inkTilts.length]}
                  />
                ))}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
