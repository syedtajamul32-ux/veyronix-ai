import { config } from '../data/config'

const KEY = 'veyronix-consent-v1'
export const optional = ['analytics', 'functional', 'marketing']

export function readConsent() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY))
    return value && typeof value === 'object' ? value : null
  } catch { return null }
}

export function saveConsent(choice) {
  const value = { necessary: true, ...Object.fromEntries(optional.map((k) => [k, !!choice[k]])), date: new Date().toISOString() }
  try { localStorage.setItem(KEY, JSON.stringify(value)) } catch { /* storage blocked: choice lasts for this visit */ }
  return value
}

// The only place optional third-party scripts are ever added.
export function loadAllowed(consent) {
  for (const category of optional) {
    if (!consent?.[category]) continue
    for (const src of config.trackingScripts[category]) {
      if (document.querySelector(`script[data-consent][src="${src}"]`)) continue
      const s = document.createElement('script')
      s.src = src; s.async = true; s.dataset.consent = category
      document.head.appendChild(s)
    }
  }
}
