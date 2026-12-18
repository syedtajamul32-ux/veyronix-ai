import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import CTA from '../components/CTA'
import ServiceCard from '../components/ServiceCard'
import PricingCard from '../components/PricingCard'
import { HeroStack, Particles } from '../components/HeroVisual'
import { Parallax, Reveal, Scene, ScrollText } from '../components/Scroll3D'
import { services } from '../data/services'
import { plans } from '../data/pricing'
import CurrencySwitch from '../components/CurrencySwitch'
import { useCurrency } from '../lib/currency'
import { demos } from '../data/demos'
import { stages } from '../data/process'
import { tiltHandlers, useMotionLevel } from '../lib/motion'

const Scene3D = lazy(() => import('../components/Scene3D'))

const reasons = [
  ['Built around your business', 'We start from how you sell and serve customers, then choose the technology.'],
  ['Scope and price agreed first', 'You see what is included, the timeline and the payment split before work begins.'],
  ['Honest about AI', 'We say where AI helps, where it can be wrong and where a person should stay in charge.'],
  ['Direct contact', 'Reach us on WhatsApp or email from the first question to delivery.'],
]

const Head = ({ title, to, link, children }) => (
  <Reveal className="rule mb-12 flex flex-wrap items-end justify-between gap-5 pt-6">
    <div><h2 className="max-w-2xl">{title}</h2>{children && <p className="lead mt-4">{children}</p>}</div>
    {to && <Link to={to} className="link inline-flex items-center gap-2 font-semibold">{link} <ArrowRight size={16} aria-hidden="true" /></Link>}
  </Reveal>
)

export default function Home() {
  const level = useMotionLevel()
  const [currency] = useCurrency()
  const [failed, setFailed] = useState(false)
  const [gl, setGl] = useState(false)
  const fail = useCallback(() => setFailed(true), [])
  useEffect(() => { import('../components/Scene3D').then((m) => setGl(m.webglSupported())) }, [])
  const real3d = level > 0 && gl && !failed
  return (
    <>
      {real3d && <Suspense fallback={null}><Scene3D onFail={fail} /></Suspense>}
      <Scene enter={false}>
        <section className="relative flex min-h-[min(100svh,60rem)] items-center overflow-hidden pt-28 pb-20">
          <Parallax speed={50} className="pointer-events-none absolute -top-60 -left-60"><div className="aura" /></Parallax>
          <Parallax speed={-60} className="pointer-events-none absolute -right-72 top-20"><div className="aura blue" /></Parallax>
          <div className="grid-floor" aria-hidden="true" />
          <Particles />
          <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <p className="rise meta mb-7 inline-flex items-center gap-2.5 border border-ink px-3 py-1.5 font-medium">
                <span className="pulse-dot" aria-hidden="true" /> BUILDING THE FUTURE WITH AI
              </p>
              <h1 className="rise" style={{ animationDelay: '.08s' }}>AI-Powered Solutions for a Smarter Business.</h1>
              <p className="lead rise mt-6" style={{ animationDelay: '.16s' }}>We design and build websites, intelligent AI systems, automation, and custom software that help businesses operate smarter, grow faster, and stay ahead.</p>
              <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '.24s' }}>
                <Button to="/services">Explore Our Services</Button>
                <Button to="/contact" variant="ghost">Discuss Your Project</Button>
              </div>
              <ul className="rise mt-12 grid max-w-2xl gap-x-6 gap-y-3 sm:grid-cols-3" style={{ animationDelay: '.32s' }}>
                {['Worldwide Project Delivery', 'Solutions Built Around Your Business', 'Transparent Project Pricing'].map((t) => (
                  <li key={t} className="rule pt-3 text-sm leading-snug text-mute">{t}</li>
                ))}
              </ul>
            </div>
            {real3d ? <div className="hidden lg:block" aria-hidden="true" /> : <HeroStack />}
          </div>
        </section>
      </Scene>

      <Scene id="about">
        <section className="section">
          <div className="wrap">
            <ScrollText className="max-w-4xl font-display text-[clamp(1.9rem,4.2vw,3.6rem)] leading-[1.08]"
              text="Veyronix AI is a technology agency that turns a business problem into something that works: a website that brings enquiries, an assistant that answers them, and the software behind both." />
            <Link to="/about" className="link mt-8 inline-block font-semibold">About Veyronix AI</Link>
          </div>
        </section>
      </Scene>

      <Scene id="services">
        <section className="section">
          <div className="wrap">
            <Head title="Nine ways we can help" to="/services" link="All services">Pick one, or combine them as your business grows.</Head>
            <div className="grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => <Reveal key={s.slug} delay={(i % 3) * 90}><ServiceCard service={s} /></Reveal>)}
            </div>
          </div>
        </section>
      </Scene>

      <Scene id="why">
        <section className="section relative overflow-hidden">
          <Parallax speed={90} className="pointer-events-none absolute -left-80 top-0"><div className="aura" /></Parallax>
          <div className="wrap relative grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div className="lg:sticky lg:top-32 lg:self-start"><h2>Why choose us</h2><p className="lead mt-4">A working relationship where you know what is happening and what it costs.</p></div>
            <ul>
              {reasons.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 60} className="border-t border-line py-7">
                  <h3>{t}</h3><p className="mt-2 max-w-xl text-mute">{d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      </Scene>

      <Scene id="process">
        <section className="section">
          <div className="wrap">
            <Head title="How we work" to="/how-we-work" link="The full process">Six stages, in order, with your approval between them.</Head>
            <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {stages.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={(i % 3) * 90} className="border-t-2 border-line py-6">
                  <span className="font-display text-6xl text-violet">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3">{t}</h3><p className="mt-2 text-mute">{d}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      </Scene>

      <Scene id="projects">
        <section className="section">
          <div className="wrap">
            <Head title="Featured demo projects" to="/demos" link="All demos">These are demonstrations built to show what is possible. They are not client work.</Head>
            <div className="grid gap-6 lg:grid-cols-3">
              {demos.map((d, i) => (
                <Parallax key={d.slug} speed={[18, 46, 28][i % 3]}>
                  <article className="tilt panel relative h-full" {...tiltHandlers}>
                    <Link to={`/demos/${d.slug}`} className="block">
                      <img src={d.image} alt={`Screenshot of the ${d.name} demo`} width="960" height="600" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                      <div className="p-5"><p className="text-sm text-mute">Demo. {d.category}</p><h3 className="mt-1">{d.name}</h3></div>
                    </Link>
                  </article>
                </Parallax>
              ))}
            </div>
          </div>
        </section>
      </Scene>

      <Scene id="pricing">
        <section className="section">
          <div className="wrap">
            <Head title="Website plans with clear prices" to="/pricing" link="All services and plans">Starting prices. The final cost depends on your requirements.</Head>
            <div className="mb-8"><CurrencySwitch /></div>
            <div className="grid gap-5 lg:grid-cols-3">
              {plans.filter((p) => p.visible && ['Landing Page', 'Business Website', 'Premium Website'].includes(p.name)).map((p, i) => <Reveal key={p.id} delay={i * 100}><PricingCard plan={p} currency={currency} /></Reveal>)}
            </div>
          </div>
        </section>
      </Scene>

      <Scene><CTA /></Scene>
    </>
  )
}
