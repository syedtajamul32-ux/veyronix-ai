import { useState } from 'react'

const rules = [
  [/ship|deliver/i, 'Sample answer: orders leave within 2 working days.'],
  [/return|refund|exchange/i, 'Sample answer: unused items can be returned within 14 days.'],
  [/hour|open|time/i, 'Sample answer: the store is open 10 am to 7 pm, Monday to Saturday.'],
  [/tent|jacket|boot|price/i, 'Sample answer: our team can help you choose. Tell us the trip and season.'],
]
const fallback = 'I do not know that one. In a live setup I would hand this chat to a person on the team.'

export default function Chat() {
  const [log, setLog] = useState([['bot', 'Hello, this is the Northpeak demo assistant. Ask about delivery, returns or opening hours.']])
  const [text, setText] = useState('')
  const send = (q) => {
    const value = q.trim()
    if (!value) return
    setLog((l) => [...l, ['you', value], ['bot', rules.find(([r]) => r.test(value))?.[1] ?? fallback]])
    setText('')
  }
  return (
    <div className="bg-[#0f2a24] p-4 sm:p-10">
      <div className="mx-auto max-w-xl border border-[#2f6a5b] bg-[#0a1d19]">
        <p className="border-b border-[#2f6a5b] p-4 font-display text-xl font-bold">Northpeak Help Assistant</p>
        <ul aria-live="polite" className="h-80 space-y-3 overflow-y-auto p-4" ref={(el) => el && (el.scrollTop = el.scrollHeight)}>
          {log.map(([who, t], i) => <li key={i} className={`w-fit max-w-[85%] px-3 py-2 ${who === 'you' ? 'ml-auto bg-[#2f6a5b]' : 'bg-[#143830]'}`}><span className="sr-only">{who === 'you' ? 'You' : 'Assistant'}: </span>{t}</li>)}
        </ul>
        <div className="flex flex-wrap gap-2 px-4">{['Delivery time?', 'Can I return it?', 'Opening hours?'].map((q) => <button type="button" key={q} onClick={() => send(q)} className="cursor-pointer border border-[#2f6a5b] px-3 py-2 text-sm">{q}</button>)}</div>
        <form className="flex gap-2 p-4" onSubmit={(e) => { e.preventDefault(); send(text) }}>
          <input aria-label="Your question" className="field" maxLength={200} value={text} onChange={(e) => setText(e.target.value)} />
          <button className="btn bg-[#bfe8d4] text-[#0a1d19]">Send</button>
        </form>
      </div>
      <p className="mx-auto mt-3 max-w-xl text-sm">This demo uses fixed rules, not an AI model. Nothing you type leaves your browser.</p>
    </div>
  )
}
