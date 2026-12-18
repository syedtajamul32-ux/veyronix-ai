import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/config'
import { getService } from '../data/services'

export function formatPrice(value, currency) {
  if (value == null) return 'Custom quote'
  const fmt = (n) => new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n)
  return Array.isArray(value) ? `${fmt(value[0])} – ${fmt(value[1])}` : fmt(value)
}

export const quoteMessage = (plan) => `Hi Veyronix, I'm interested in the ${getService(plan.categoryId).title} - ${plan.name}. Please share more details.`

export default function PricingCard({ plan, currency }) {
  const price = plan.price[currency]
  return (
    <article className={`panel cut flex h-full flex-col p-6 ${plan.recommended ? '!border-violet' : ''}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pr-4">
        <h3>{plan.name}</h3>
        {plan.recommended && <span className="bg-violet px-2 py-0.5 text-xs font-bold text-night">Recommended</span>}
      </div>
      <p className="mt-2 text-mute">{plan.description}</p>
      <p className="mt-5 font-display text-4xl leading-none">{formatPrice(price, currency)}</p>
      <p className="text-sm text-mute">{plan.billing === 'monthly' ? 'Billed monthly' : 'One-time project'}. Delivery: {plan.delivery}</p>
      <ul className="ticks my-5 space-y-1.5">{plan.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <a href={whatsappLink(quoteMessage(plan))} target="_blank" rel="noopener noreferrer" className={`btn mt-auto ${plan.recommended ? 'btn-primary' : 'btn-ghost'}`}>
        <MessageCircle size={17} aria-hidden="true" /> {plan.cta}
      </a>
    </article>
  )
}
