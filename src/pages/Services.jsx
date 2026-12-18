import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import Icon from '../components/Icon'
import CTA from '../components/CTA'
import { Reveal } from '../components/Scroll3D'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <PageHeader title="Services">Nine service categories, from a first website to the software that runs your operations.</PageHeader>
      <div className="wrap section !pt-12">
        <nav aria-label="Jump to a service" className="mb-8 flex flex-wrap gap-2">
          {services.map((s) => <Link key={s.slug} to={{ hash: s.slug }} className="border border-line px-3 py-2 text-sm hover:border-violet">{s.short}</Link>)}
        </nav>
        {services.map((s) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-h`} className="border-b border-line py-12">
            <Reveal>
              <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr_1fr]">
                <div>
                  <Icon name={s.icon} size={38} strokeWidth={1.4} className="text-violet" />
                  <h2 id={`${s.slug}-h`} className="mt-4 !text-4xl">{s.title}</h2>
                  <p className="mt-3 text-mute">{s.description}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button to={`/services/${s.slug}`}>View {s.short} details</Button>
                    <Button to={`/contact?service=${s.slug}`} variant="ghost">Enquire</Button>
                  </div>
                </div>
                <div><h3 className="mb-3 !text-xl">What is included</h3><ul className="ticks space-y-1">{s.features.map((f) => <li key={f}>{f}</li>)}</ul></div>
                <div>
                  <h3 className="mb-3 !text-xl">Benefits</h3><ul className="ticks space-y-1">{s.benefits.map((f) => <li key={f}>{f}</li>)}</ul>
                  <h3 className="mt-6 mb-2 !text-xl">Suited to</h3><p className="text-mute">{s.customers.join(', ')}</p>
                </div>
              </div>
            </Reveal>
          </section>
        ))}
      </div>
      <CTA />
    </>
  )
}
