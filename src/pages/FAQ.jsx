import { useState } from 'react'
import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { faqs } from '../data/faq'

export default function FAQ() {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const list = faqs.filter((f) => `${f.category} ${f.question} ${f.answer}`.toLowerCase().includes(needle))
  return (
    <>
      <PageHeader title="Frequently asked questions">Search, or open any question below.</PageHeader>
      <div className="wrap section !max-w-3xl">
        <input type="search" aria-label="Search questions" placeholder="Search questions, for example: domain" className="field mb-4" value={q} onChange={(e) => setQ(e.target.value)} />
        <p role="status" className="mb-4 text-sm text-mute">{list.length} {list.length === 1 ? 'question' : 'questions'}</p>
        {list.map((f) => (
          <details key={f.question} className="group border-b border-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-2xl [&::-webkit-details-marker]:hidden">
              <span><span className="block font-sans text-sm font-normal text-mute">{f.category}</span>{f.question}</span>
              <Plus aria-hidden="true" className="shrink-0 text-violet transition-transform group-open:rotate-45" />
            </summary>
            <p className="pb-5 text-mute">{f.answer}</p>
          </details>
        ))}
        {!list.length && <p>No match. <Link to="/contact" className="link">Ask us directly</Link>.</p>}
      </div>
    </>
  )
}
