import PageHeader from '../components/PageHeader'
import CTA from '../components/CTA'
import { Reveal } from '../components/Scroll3D'
import { config } from '../data/config'

const blocks = [
  ['Our mission', 'To give businesses practical technology they can understand, afford and use every day.'],
  ['Our vision', 'A world where a small business can work with the same quality of digital tools as a large one.'],
  ['Our approach', 'Understand the problem, agree a scope, build the smallest useful version well, then improve it with real feedback.'],
  ['What makes us different', 'Services chosen around your business, pricing discussed before work starts, and plain answers about what technology and AI can and cannot do.'],
]

export default function About() {
  return (
    <>
      <PageHeader title="About Veyronix AI">{config.tagline}</PageHeader>
      <div className="wrap section">
        <p className="max-w-3xl font-display text-3xl leading-[1.1] sm:text-5xl">{config.description}</p>
        <div className="mt-16">
          {blocks.map(([t, d]) => (
            <Reveal key={t} className="grid gap-3 border-t border-line py-9 md:grid-cols-[18rem_1fr]"><h2 className="!text-3xl">{t}</h2><p className="lead">{d}</p></Reveal>
          ))}
        </div>
        <Reveal className="panel cut mt-12 flex flex-col gap-7 p-8 sm:flex-row sm:items-center">
          <div aria-hidden="true" className="grid h-28 w-28 shrink-0 place-items-center border border-violet font-display text-5xl">TR</div>
          <div>
            <h2>{config.founder}</h2>
            <p className="mt-1 font-semibold text-violet">Founder of Veyronix AI</p>
            <p className="lead mt-3">{config.founder} founded Veyronix AI as a technology-focused business that builds practical digital solutions for businesses.</p>
          </div>
        </Reveal>
      </div>
      <CTA />
    </>
  )
}
