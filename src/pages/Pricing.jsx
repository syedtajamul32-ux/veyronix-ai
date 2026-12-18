import { useEffect, useRef, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { useLocation } from 'react-router'
import PageHeader from '../components/PageHeader'
import PricingCard from '../components/PricingCard'
import CurrencySwitch from '../components/CurrencySwitch'
import Button from '../components/Button'
import { whatsappLink } from '../data/config'
import { categories, customQuoteMessage, plans, pricingNotes } from '../data/pricing'
import { useCurrency } from '../lib/currency'

const groups = [
  ['development', 'Development', 'One-time projects'],
  ['monthly', 'Monthly', 'Billed every month, separate from development'],
]

export default function Pricing() {
  const [currency] = useCurrency()
  const [active, setActive] = useState(categories[0].id)
  const tabs = useRef({})
  const { hash } = useLocation()

  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1))
    if (categories.some((c) => c.id === id)) setActive(id)
  }, [hash])

  const select = (id, focus) => {
    setActive(id)
    history.replaceState(null, '', `#${id}`)
    if (focus) tabs.current[id]?.focus()
  }
  const onKey = (e, i) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); select(categories[e.key === 'Home' ? 0 : categories.length - 1].id, true) }
    else if (step) { e.preventDefault(); select(categories[(i + step + categories.length) % categories.length].id, true) }
  }

  const category = categories.find((c) => c.id === active)
  const list = plans.filter((p) => p.visible && p.categoryId === active)
  const monthly = category.billing === 'monthly'

  return (
    <>
      <PageHeader title="Pricing">Clear starting prices for every service. Pick your currency and a category.</PageHeader>

      <div className="sticky top-[4.5rem] z-30 border-b border-line bg-night/92 backdrop-blur-md">
        <div className="wrap flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:gap-6">
          <CurrencySwitch />
          <div role="tablist" aria-label="Service category" className="-mx-1 flex min-w-0 flex-1 items-end gap-5 overflow-x-auto px-1 pb-1">
            {groups.map(([g, label]) => (
              <div key={g} className="flex shrink-0 items-end gap-1">
                <span className="meta mr-1 hidden self-center text-mute xl:block">{label}</span>
                {categories.map((c, i) => c.group === g && (
                  <button key={c.id} ref={(el) => (tabs.current[c.id] = el)} role="tab" id={`tab-${c.id}`} type="button" aria-selected={active === c.id} aria-controls={`panel-${c.id}`}
                    tabIndex={active === c.id ? 0 : -1} onClick={() => select(c.id)} onKeyDown={(e) => onKey(e, i)}
                    className={`min-h-11 shrink-0 cursor-pointer border-b-2 px-3 text-[.95rem] whitespace-nowrap transition-colors ${active === c.id ? 'border-violet font-semibold text-ink' : 'border-transparent text-mute hover:text-ink'}`}>
                    {c.tab}
                  </button>
                ))}
                {g === 'development' && <span aria-hidden="true" className="mx-1 mb-2 h-6 w-px self-center bg-line" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap section !pt-12">
        <div key={active} id={`panel-${active}`} role="tabpanel" aria-labelledby={`tab-${active}`} className="rise scroll-mt-48">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="meta mb-3 inline-block border border-ink px-2 py-0.5">{monthly ? 'Monthly plans' : 'Development, one-time project'}</p>
              <h2>{category.name}</h2>
              <p className="lead mt-3">{category.blurb}</p>
            </div>
            <Button href={whatsappLink(customQuoteMessage(category, currency))} variant="ghost"><MessageCircle size={17} aria-hidden="true" /> Custom Quote</Button>
          </div>
          {monthly && category.id === 'maintenance' && <p className="panel mb-8 p-5">Maintenance and support are charged monthly and are separate from the one-time development price. Each plan lists what it includes and its limits.</p>}
          {!monthly && <p className="panel mb-8 p-5">{pricingNotes.main}</p>}
          <div className={`grid gap-5 sm:grid-cols-2 ${list.length === 7 || list.length === 5 ? 'lg:grid-cols-3' : list.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {list.map((p) => <PricingCard key={p.id} plan={p} currency={currency} />)}
          </div>
          <div className="rule mt-10 flex flex-wrap items-center justify-between gap-4 pt-6">
            <p className="max-w-xl text-mute">Need something that is not listed, or a different scope? Tell us what you need and we will prepare a custom quote.</p>
            <Button href={whatsappLink(customQuoteMessage(category, currency))}>Custom Quote on WhatsApp</Button>
          </div>
        </div>

        <section className="mt-24">
          <h2>How pricing works</h2>
          <dl className="mt-8">
            {pricingNotes.points.map(([t, d]) => <div key={t} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[18rem_1fr]"><dt className="font-semibold">{t}</dt><dd className="text-mute">{d}</dd></div>)}
          </dl>
          <h3 className="mt-14 mb-2">Charged separately unless a proposal says otherwise</h3>
          <dl>{pricingNotes.recurring.map(([t, d]) => <div key={t} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[18rem_1fr]"><dt className="font-semibold">{t}</dt><dd className="text-mute">{d}</dd></div>)}</dl>
        </section>
      </div>
    </>
  )
}
