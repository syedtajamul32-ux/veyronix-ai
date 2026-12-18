import { config } from '../data/config'

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

export async function postForm(path, data) {
  const res = await fetch(`${config.formsEndpoint}/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
  const body = await res.json().catch(() => null)
  // Success only when the server explicitly confirms it.
  if (!res.ok || body?.ok !== true) throw new Error(body?.error || 'The message could not be sent.')
}
