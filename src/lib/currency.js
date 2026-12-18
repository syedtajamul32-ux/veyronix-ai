import { useSyncExternalStore } from 'react'

// Shared currency choice for every pricing view. Starts as INR so server and first client render match.
let current = 'INR'
let chosen = false
const listeners = new Set()
const emit = () => listeners.forEach((l) => l())

export function setCurrency(code, byUser = true) {
  if (byUser) chosen = true
  if (code === current) return
  current = code
  emit()
}

// Visitors outside India start on USD unless they have already picked one.
export function detectCurrency() {
  if (chosen) return
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || ''
    if (!/^Asia\/(Calcutta|Kolkata)$/.test(zone)) setCurrency('USD', false)
  } catch { /* keep INR */ }
}

export const useCurrency = () => [
  useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb) }, () => current, () => 'INR'),
  setCurrency,
]
