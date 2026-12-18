import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../data/config'
import { formatPrice, getCategory, quoteMessage } from '../data/pricing'
import { tiltHandlers } from '../lib/motion'

export default function PricingCard({ plan, currency }) {
  const monthly = getCategory(plan.categoryId).billing === 'monthly'
  return (
    <article className={`tilt panel cut relative flex h-full flex-col p-6 ${plan.popular ? '!border-ink shadow-[6px_6px_0_var(--color-violet)]' : ''}`} {...tiltHandlers}>
      <div className="flex flex-wrap items-start justify-between gap-2 pr-5">
        <h3>{plan.name}</h3>
        {plan.popular && <span className="meta bg-violet px-2 py-0.5 font-medium text-white">Most Popular</span>}
      </div>
      {plan.maintains && <p className="meta mt-2 text-mute">For: {plan.maintains}</p>}
      <p className="mt-3 text-mute">{plan.description}</p>
      <div className="mt-5 border-t border-line pt-4">
        {!monthly && <p className="meta text-mute">Starting from</p>}
        <p className="font-display text-5xl leading-none">
          {formatPrice(plan, currency)}
          {monthly && <span className="font-sans text-base text-mute"> /month</span>}
        </p>
        <p className="meta mt-2 text-mute">{monthly ? 'Monthly plan, billed in advance' : 'One-time project'}</p>
      </div>
      <p className="mt-4 text-sm"><span className="font-semibold">{monthly ? 'Includes' : `Typical delivery: ${plan.delivery}`}</span></p>
      <ul className="ticks mt-2 mb-6 space-y-1.5 text-[.95rem]">{plan.features.map((f) => <li key={f}>{f}</li>)}</ul>
      {!monthly && <p className="mb-4 text-sm text-mute">50% advance, 50% on delivery.</p>}
      <a href={whatsappLink(quoteMessage(plan, currency))} target="_blank" rel="noopener noreferrer" className={`btn mt-auto ${plan.popular ? 'btn-primary' : 'btn-ghost'}`}>
        <MessageCircle size={17} aria-hidden="true" /> {plan.cta}
      </a>
    </article>
  )
}
