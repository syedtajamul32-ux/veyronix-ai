import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import PricingCard from '../components/PricingCard'
import Button from '../components/Button'
import { Reveal } from '../components/Scroll3D'
import { services } from '../data/services'
import { plans, pricingNotes } from '../data/pricing'
import { whatsappLink } from '../data/config'

const Toggle = ({ label, options, value, onChange }) => (
  <fieldset className="flex items-center gap-2">
    <legend className="sr-only">{label}</legend>
    {options.map(([v, text]) => (
      <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={`min-h-11 cursor-pointer border px-4 font-semibold ${value === v ? 'border-violet bg-violet text-night' : 'border-line'}`}>{text}</button>
    ))}
  </fieldset>
)

export default function Pricing() {
  const [currency, setCurrency] = useState('INR')
  const [billing, setBilling] = useState('all')
  const shown = plans.filter((p) => p.visible && (billing === 'all' || p.billing === billing))
  return (
    <>
      <PageHeader title="Pricing">Listed ranges for websites. A written quote for everything that depends on scope.</PageHeader>
      <div className="wrap section !pt-10">
        <div className="mb-10 flex flex-wrap justify-between gap-4">
          <Toggle label="Currency" value={currency} onChange={setCurrency} options={[['INR', 'INR ₹'], ['USD', 'USD $']]} />
          <Toggle label="Billing type" value={billing} onChange={setBilling} options={[['all', 'All'], ['one-time', 'One-time'], ['monthly', 'Monthly']]} />
        </div>
        <p className="panel mb-12 p-5">{pricingNotes.main}</p>
        {services.map((s) => {
          const group = shown.filter((p) => p.categoryId === s.slug)
          if (!group.length) return null
          return (
            <section key={s.slug} id={s.slug} className="mb-16">
              <h2 className="mb-6 !text-4xl">{s.title}</h2>
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{group.map((p) => <Reveal key={p.id}><PricingCard plan={p} currency={currency} /></Reveal>)}</div>
            </section>
          )
        })}
        <section className="panel cut p-7" style={{ '--cut': '36px' }}>
          <h2 className="!text-4xl">Need something else?</h2>
          <p className="lead mt-3">Describe it and we will prepare a custom quote.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button to="/contact">Request a custom quote</Button>
            <Button variant="ghost" href={whatsappLink("Hi Veyronix, I'm interested in a custom quote. Please share more details.")}>Get a Quote on WhatsApp</Button>
          </div>
        </section>
        <h2 className="mt-20 mb-6 !text-4xl">Recurring and third-party costs</h2>
        <dl>{pricingNotes.recurring.map(([t, d]) => <div key={t} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[16rem_1fr]"><dt className="font-semibold">{t}</dt><dd className="text-mute">{d}</dd></div>)}</dl>
      </div>
    </>
  )
}
