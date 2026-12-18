import { Link, useParams } from 'react-router'
import { MessageCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Button from '../components/Button'
import PricingCard from '../components/PricingCard'
import CTA from '../components/CTA'
import { Reveal } from '../components/Scroll3D'
import { getService, services } from '../data/services'
import { plans } from '../data/pricing'
import CurrencySwitch from '../components/CurrencySwitch'
import { useCurrency } from '../lib/currency'
import { whatsappLink } from '../data/config'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { slug } = useParams()
  const [currency] = useCurrency()
  const s = getService(slug)
  if (!s) return <NotFound />
  const own = plans.filter((p) => p.visible && p.categoryId === slug)
  return (
    <>
      <PageHeader title={s.title}><p>{s.description}</p></PageHeader>
      <div className="wrap section">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-mute"><Link to="/" className="link">Home</Link> / <Link to="/services" className="link">Services</Link> / <span aria-current="page">{s.title}</span></nav>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2>How we approach it</h2>
            <p className="lead mt-4">{s.detail}</p>
            {s.note && <p className="mt-5 border-l-2 border-violet pl-4 text-mute">{s.note}</p>}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to={`/contact?service=${s.slug}`}>Discuss your project</Button>
              <Button href={whatsappLink(`Hi Veyronix, I'm interested in ${s.title}. Please share more details.`)} variant="ghost"><MessageCircle size={17} aria-hidden="true" /> Ask on WhatsApp</Button>
            </div>
          </div>
          <Reveal className="panel cut p-7">
            <h3>Features</h3><ul className="ticks mt-3 space-y-1">{s.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <h3 className="mt-7">Benefits</h3><ul className="ticks mt-3 space-y-1">{s.benefits.map((f) => <li key={f}>{f}</li>)}</ul>
            <h3 className="mt-7">Suited to</h3><p className="mt-2 text-mute">{s.customers.join(', ')}</p>
          </Reveal>
        </div>
        <h2 className="mt-20 mb-6">{s.short} pricing</h2>
        <div className="mb-8"><CurrencySwitch /></div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{own.map((p) => <PricingCard key={p.id} plan={p} currency={currency} />)}</div>
        <p className="mt-8 text-mute">Monthly maintenance and support are priced separately. <Link to="/pricing#maintenance" className="link">See maintenance plans</Link>.</p>
        <h2 className="mt-20 mb-5 !text-3xl">Other services</h2>
        <ul className="flex flex-wrap gap-2">{services.filter((x) => x !== s).map((x) => <li key={x.slug}><Link to={`/services/${x.slug}`} className="block border border-line px-3 py-2 hover:border-violet">{x.title}</Link></li>)}</ul>
      </div>
      <CTA />
    </>
  )
}
