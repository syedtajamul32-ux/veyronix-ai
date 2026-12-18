import { useState } from 'react'

const items = [['Haircut and styling', '₹350'], ['Hair spa', '₹900'], ['Facial', '₹1,200'], ['Manicure', '₹500']]

export default function Salon() {
  const [form, setForm] = useState({ service: items[0][0], time: '11:00', name: '' })
  const [message, setMessage] = useState('')
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setMessage('') }
  return (
    <div className="bg-[#f6efe9] p-5 text-[#2b1d24] sm:p-10">
      <p className="font-display text-4xl font-bold sm:text-6xl">Mira &amp; Co.</p>
      <p className="mt-2 max-w-md">Hair and skin care, by appointment. This business is made up for the demo.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <ul>{items.map(([n, p]) => <li key={n} className="flex justify-between gap-4 border-b border-[#2b1d24]/20 py-3"><span>{n}</span><span className="font-semibold">{p}</span></li>)}</ul>
        <form className="grid content-start gap-3 bg-[#2b1d24] p-5 text-[#f6efe9]" onSubmit={(e) => { e.preventDefault(); setMessage(`Hello, I am ${form.name.trim()}. I would like to book ${form.service} at ${form.time}.`) }}>
          <label>Service<select className="field mt-1" value={form.service} onChange={set('service')}>{items.map(([n]) => <option key={n}>{n}</option>)}</select></label>
          <label>Time<select className="field mt-1" value={form.time} onChange={set('time')}>{['11:00', '13:00', '15:00', '17:00'].map((t) => <option key={t}>{t}</option>)}</select></label>
          <label>Your name<input className="field mt-1" required pattern=".*\S.*" maxLength={60} value={form.name} onChange={set('name')} /></label>
          <button className="btn bg-[#e8a9a0] text-[#2b1d24]">Prepare booking message</button>
          <p role="status">{message && <>Message ready (demo, nothing is sent): “{message}”</>}</p>
        </form>
      </div>
    </div>
  )
}
