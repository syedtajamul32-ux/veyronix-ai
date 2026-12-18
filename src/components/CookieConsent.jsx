import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { loadAllowed, optional, readConsent, saveConsent } from '../lib/consent'

export const openCookieSettings = () => dispatchEvent(new Event('open-cookie-settings'))

const info = {
  necessary: 'Needed for the site to work and to remember this choice. Always on.',
  analytics: 'Helps us understand which pages are useful.',
  functional: 'Remembers optional preferences and features.',
  marketing: 'Measures advertising and shows relevant offers.',
}
const none = { analytics: false, functional: false, marketing: false }

export default function CookieConsent() {
  const [view, setView] = useState(null) // null | 'banner' | 'settings'
  const [choice, setChoice] = useState(none)
  const panel = useRef(null)

  useEffect(() => {
    const saved = readConsent()
    if (saved) loadAllowed(saved); else setView('banner')
    const open = () => { setChoice({ ...none, ...readConsent() }); setView('settings') }
    addEventListener('open-cookie-settings', open)
    return () => removeEventListener('open-cookie-settings', open)
  }, [])
  useEffect(() => { if (view === 'settings') panel.current?.focus() }, [view])

  const save = (next) => {
    const before = readConsent()
    const saved = saveConsent(next)
    setView(null)
    // Withdrawn consent: reload so already running scripts are removed.
    if (document.querySelector('script[data-consent]') && optional.some((k) => before?.[k] && !saved[k])) location.reload()
    else loadAllowed(saved)
  }

  if (!view) return null
  return (
    <div ref={panel} role="dialog" aria-label="Cookie settings" tabIndex={-1}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-h-[80dvh] max-w-2xl overflow-y-auto border border-ink bg-[#f9f6ee] p-5 shadow-2xl shadow-black/30 sm:p-6">
      <h2 className="!text-2xl">{view === 'settings' ? 'Cookie preferences' : 'Your cookie choice'}</h2>
      <p className="mt-2 text-sm text-mute">We use necessary storage to run the site. Optional categories stay off unless you allow them. Read the <Link to="/cookie-policy" className="link">Cookie Policy</Link>.</p>
      {view === 'settings' && (
        <ul className="mt-4 divide-y divide-line">
          {['necessary', ...optional].map((k) => (
            <li key={k}>
              <label className="flex items-start justify-between gap-4 py-3">
                <span><span className="block font-semibold capitalize">{k}</span><span className="text-sm text-mute">{info[k]}</span></span>
                <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-violet" disabled={k === 'necessary'} checked={k === 'necessary' || choice[k]}
                  onChange={(e) => setChoice({ ...choice, [k]: e.target.checked })} />
              </label>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <button type="button" className="btn btn-ghost" onClick={() => save(none)}>Reject optional</button>
        <button type="button" className="btn btn-ghost" onClick={() => save({ analytics: true, functional: true, marketing: true })}>Accept all</button>
        {view === 'settings'
          ? <button type="button" className="btn btn-primary" onClick={() => save(choice)}>Save preferences</button>
          : <button type="button" className="btn btn-ghost" onClick={() => { setChoice(none); setView('settings') }}>Customize</button>}
      </div>
    </div>
  )
}
