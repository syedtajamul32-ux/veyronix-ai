import { useState } from 'react'

const stages = ['New', 'Contacted', 'Proposal', 'Won']
const start = [
  { id: 1, name: 'Sample lead: bakery website', value: 18000, stage: 0 },
  { id: 2, name: 'Sample lead: clinic booking', value: 42000, stage: 0 },
  { id: 3, name: 'Sample lead: school portal', value: 90000, stage: 1 },
  { id: 4, name: 'Sample lead: gym app', value: 65000, stage: 2 },
  { id: 5, name: 'Sample lead: store chatbot', value: 24000, stage: 3 },
]
const money = (n) => `₹${n.toLocaleString('en-IN')}`

export default function Pipeline() {
  const [leads, setLeads] = useState(start)
  const move = (id, by) => setLeads(leads.map((l) => (l.id === id ? { ...l, stage: l.stage + by } : l)))
  return (
    <div className="bg-[#101418] p-4 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-2xl font-bold">Ledgerline Pipeline</p>
        <p className="text-[#d99100]" role="status">Won: {money(leads.filter((l) => l.stage === 3).reduce((a, l) => a + l.value, 0))}</p>
        <button type="button" className="cursor-pointer border border-white/30 px-3 py-2 text-sm" onClick={() => setLeads(start)}>Reset sample data</button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stages.map((s, i) => (
          <section key={s} aria-label={s} className="bg-[#1a2027] p-3">
            <h2 className="!text-xl">{s} ({leads.filter((l) => l.stage === i).length})</h2>
            {leads.filter((l) => l.stage === i).map((l) => (
              <div key={l.id} className="mt-3 border-l-4 border-[#ffd166] bg-[#242c35] p-3 text-sm">
                <p>{l.name}</p><p className="font-semibold">{money(l.value)}</p>
                <div className="mt-2 flex gap-2">
                  <button type="button" disabled={i === 0} onClick={() => move(l.id, -1)} className="min-h-9 cursor-pointer border border-white/30 px-3 disabled:opacity-30">Back</button>
                  <button type="button" disabled={i === 3} onClick={() => move(l.id, 1)} className="min-h-9 cursor-pointer border border-white/30 px-3 disabled:opacity-30">Advance</button>
                </div>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
