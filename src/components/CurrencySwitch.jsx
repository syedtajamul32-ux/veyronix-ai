import { currencies } from '../data/pricing'
import { setCurrency, useCurrency } from '../lib/currency'

export default function CurrencySwitch() {
  const [currency] = useCurrency()
  return (
    <div role="group" aria-label="Choose currency" className="inline-flex border border-ink">
      {Object.values(currencies).map((c) => (
        <button key={c.code} type="button" aria-pressed={currency === c.code} onClick={() => setCurrency(c.code)}
          className={`min-h-11 cursor-pointer px-4 text-left transition-colors ${currency === c.code ? 'bg-ink text-night' : 'hover:bg-navy'}`}>
          <span className="block text-xs leading-tight opacity-70">{c.label}</span>
          <span className="block font-semibold leading-tight">{c.code} {c.symbol}</span>
        </button>
      ))}
    </div>
  )
}
