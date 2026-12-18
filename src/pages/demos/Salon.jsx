import { useEffect, useState } from 'react'
import SalonChair from '../../components/SalonChair'

const services = [
  { name: 'Haircut and styling', price: '₹350', time: '45 min' },
  { name: 'Hair spa', price: '₹900', time: '60 min' },
  { name: 'Facial', price: '₹1,200', time: '75 min' },
  { name: 'Manicure', price: '₹500', time: '40 min' },
]
const slots = ['11:00', '12:30', '14:00', '15:30', '17:00', '18:30']
const ink = '#14110f', gold = '#c79a4b', cream = '#f2ead8'

const chip = (on) => `border px-3 py-2 text-left text-sm transition-colors ${on ? 'border-[#c79a4b] bg-[#c79a4b] text-[#14110f]' : 'border-[#f2ead8]/30 hover:border-[#c79a4b]'}`

export default function Salon() {
  const [leather, setLeather] = useState('oxblood')
  const [days, setDays] = useState([])
  const [f, setF] = useState({ service: 0, day: 0, time: slots[0], name: '', phone: '' })
  const [message, setMessage] = useState('')
  const [err, setErr] = useState('')
  // Dates depend on today, so they are filled in after the page loads.
  useEffect(() => {
    const out = [], d = new Date()
    while (out.length < 6) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) out.push({ iso: d.toISOString().slice(0, 10), label: d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) }) }
    setDays(out)
  }, [])
  const set = (k, v) => { setF((p) => ({ ...p, [k]: v })); setMessage(''); setErr('') }
  const sv = services[f.service]

  const submit = (e) => {
    e.preventDefault()
    const name = f.name.trim(), phone = f.phone.replace(/[^\d+]/g, '')
    if (!name) return setErr('Enter your name.')
    if (phone.replace(/\D/g, '').length < 10) return setErr('Enter a phone number with at least 10 digits.')
    if (!days.length) return setErr('Pick a day.')
    setMessage(`Hello Mira & Co., I am ${name} (${phone}). I would like to book ${sv.name} on ${days[f.day].label} at ${f.time}.`)
  }

  return (
    <div style={{ background: ink, color: cream }}>
      <div className="grid md:grid-cols-[1.15fr_1fr]">
        <SalonChair upholstery={leather} onChange={setLeather} />
        <div className="flex flex-col justify-center gap-5 p-6 sm:p-10">
          <p className="font-display text-5xl sm:text-6xl">Mira &amp; Co.</p>
          <p className="max-w-sm opacity-80">Hair and skin care by appointment. Turn the chair, pick a leather, then book a slot below. This salon is made up for the demo.</p>
          <ul>{services.map((s) => (
            <li key={s.name} className="flex items-baseline justify-between gap-4 border-b border-[#f2ead8]/20 py-3">
              <span>{s.name} <span className="text-sm opacity-60">{s.time}</span></span><span className="font-semibold" style={{ color: gold }}>{s.price}</span>
            </li>))}
          </ul>
        </div>
      </div>

      <form onSubmit={submit} className="grid gap-8 border-t border-[#f2ead8]/15 p-6 sm:p-10 lg:grid-cols-2" noValidate>
        <div className="grid content-start gap-6">
          <fieldset><legend className="mb-2 text-sm opacity-70">1. Service</legend>
            <div className="grid grid-cols-2 gap-2">{services.map((s, i) => <button type="button" key={s.name} aria-pressed={f.service === i} className={chip(f.service === i)} onClick={() => set('service', i)}>{s.name}<br /><span className="opacity-70">{s.price}</span></button>)}</div>
          </fieldset>
          <fieldset><legend className="mb-2 text-sm opacity-70">2. Day</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{days.map((d, i) => <button type="button" key={d.iso} aria-pressed={f.day === i} className={chip(f.day === i)} onClick={() => set('day', i)}>{d.label}</button>)}</div>
          </fieldset>
          <fieldset><legend className="mb-2 text-sm opacity-70">3. Time</legend>
            <div className="grid grid-cols-3 gap-2">{slots.map((t) => <button type="button" key={t} aria-pressed={f.time === t} className={chip(f.time === t)} onClick={() => set('time', t)}>{t}</button>)}</div>
          </fieldset>
        </div>
        <div className="grid content-start gap-4">
          <label className="text-sm opacity-90">Your name<input className="field mt-1 !bg-transparent !text-[#f2ead8]" maxLength={60} autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} /></label>
          <label className="text-sm opacity-90">Phone<input className="field mt-1 !bg-transparent !text-[#f2ead8]" type="tel" inputMode="tel" maxLength={20} autoComplete="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} /></label>
          <div className="border border-[#f2ead8]/20 p-4 text-sm"><p className="opacity-70">Your booking</p><p className="mt-1 text-lg">{sv.name}, {days[f.day]?.label ?? ''} at {f.time}</p><p style={{ color: gold }}>{sv.price}, about {sv.time}</p></div>
          <button className="btn" style={{ background: gold, color: ink }}>Prepare booking message</button>
          <p role="alert" className="text-sm text-[#ff9b8a]">{err}</p>
          <p role="status" className="text-sm">{message && <>Message ready. This is a demo, so nothing is sent: “{message}”</>}</p>
        </div>
      </form>
    </div>
  )
}
