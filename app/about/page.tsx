import { PageShell } from '@/app/ui/page-shell';
import { Sketch, type SketchName } from '@/app/ui/paper/sketch';
import { Sticker } from '@/app/ui/paper/materials';

// Tech stack, drawn on the page under the skills paragraph.
const skillSketches: { name: SketchName; alt: string; tilt: string }[] = [
  { name: 'sql', alt: 'SQL', tilt: '-rotate-3' },
  { name: 'nextjs', alt: 'Next.js', tilt: 'rotate-3' },
  { name: 'cplusplus', alt: 'C++', tilt: '-rotate-2' },
  { name: 'java', alt: 'Java', tilt: 'rotate-2' },
  { name: 'python', alt: 'Python', tilt: '-rotate-3' },
];

export default function About() {
  return (
    <PageShell title='About Me'>
      <div className='text-xl md:text-2xl font-medium leading-relaxed text-[#141111]/90 space-y-10 sm:space-y-12'>
        {/* USC: emblem drawn beside the text, a grad cap stuck on its corner */}
        <div className='flow-root'>
          <div className='relative w-fit mx-auto sm:mx-0 sm:float-right sm:ml-8 mb-6 sm:mb-2 sm:mt-1'>
            <Sketch name='trojan' alt='USC Trojan' className='rotate-3' />
            <Sticker name='gradcap' size='md' className='absolute -top-4 -right-5 rotate-12' />
          </div>
          <p>
            I&apos;m a current Master&apos;s Student at the University of Southern California. Studying <span className='marker-highlight'>Computer Science</span> with an emphasis in Data Systems & Analysis.
          </p>
        </div>

        {/* UCSD */}
        <div className='flow-root'>
          <div className='w-fit mx-auto sm:mx-0 sm:float-left sm:mr-8 mb-6 sm:mb-2 sm:mt-1'>
            <Sketch name='triton' alt='UCSD Triton' className='-rotate-3' />
          </div>
          <p>
            I earned a Bachelor of Science degree in Mathematics and Computer Science from the University of California San Diego.
          </p>
        </div>

        {/* Skills */}
        <div>
          <p>
            My skills include Object-Oriented Programming, Agile Methodologies, <span className='marker-highlight'>SQL Data Bases</span>, Next.js, Typescript, C/C++, Java, Python, and HTML. I&apos;m an <span className='marker-highlight'>eager learner</span> always wanting to push the bounds of my knowledge.
          </p>
          <ul
            aria-label='Languages and tools'
            className='mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-5 sm:gap-x-9'
          >
            {skillSketches.map((s) => (
              <li key={s.name}>
                <Sketch name={s.name} alt={s.alt} className={s.tilt} />
              </li>
            ))}
            <li>
              <Sticker name='laptop' size='md' className='-rotate-6' />
            </li>
          </ul>
        </div>

        {/* Interests: network sticker beside the text, Quikturn drawn below */}
        <div className='flow-root'>
          <div className='flex justify-center sm:block sm:float-left sm:mr-7 mb-5 sm:mb-1 sm:mt-1'>
            <Sticker name='network' size='lg' className='-rotate-6' />
          </div>
          <p>
            Currently I&apos;m interested in furthering my knowledge of data storage and process, <span className='marker-highlight'>interpretable machine learning</span> and the education of computer science. I am obtaining this knowledge through my university courses, fall internship at Quikturn, and some independent reading.
          </p>
          <div className='mt-5 flex justify-center sm:justify-end'>
            <Sketch name='quikturn' alt='Quikturn' className='-rotate-3' />
          </div>
        </div>

        {/* Outdoors */}
        <div className='flow-root'>
          <div className='flex justify-center sm:block sm:float-right sm:ml-8 mb-5 sm:mb-1 sm:mt-1'>
            <div className='flex items-end gap-3'>
              <Sticker name='eagle' size='lg' className='rotate-6' />
              <Sticker name='camping' size='md' className='-rotate-6 translate-y-2' />
            </div>
          </div>
          <p>
            Beyond the classroom and the terminal, I love getting outside. Being an <span className='marker-highlight'>Eagle Scout</span> has pushed me to explore nature. I&apos;m always going for runs, hiking, taking backpacking trips, and spending time at the park.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
