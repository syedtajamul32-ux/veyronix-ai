// Shared server-side checks for the form endpoints (Vercel functions, Web Request/Response).
const hits = new Map() // Best-effort limit per server instance. Add your host's firewall limit for a hard cap.
const WINDOW = 10 * 60 * 1000
const MAX = 5

const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export const clean = (value, max, multiline = false) =>
  String(typeof value === 'string' ? value : '')
    .replace(multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, ' ')
    .trim()
    .slice(0, max)

export function handle(validate) {
  return async (request) => {
    if (request.method !== 'POST') return reply(405, { error: 'Method not allowed.' })
    const allowed = process.env.ALLOWED_ORIGIN
    if (!allowed || !process.env.RESEND_API_KEY || !process.env.MAIL_FROM) return reply(503, { error: 'Form delivery is not configured yet.' })
    if (request.headers.get('origin') !== allowed) return reply(403, { error: 'Request not allowed.' })
    if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, { error: 'Unsupported request.' })

    const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
    const now = Date.now()
    const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW)
    if (recent.length >= MAX) return reply(429, { error: 'Too many messages. Try again in a few minutes.' })
    if (hits.size > 5000) hits.clear()
    hits.set(ip, [...recent, now])

    let data
    try {
      const raw = await request.text()
      if (raw.length > 8000) return reply(413, { error: 'Message is too long.' })
      data = JSON.parse(raw)
    } catch { return reply(400, { error: 'Invalid request.' }) }
    if (!data || typeof data !== 'object') return reply(400, { error: 'Invalid request.' })
    if (data.website) return reply(400, { error: 'The message could not be sent.' }) // honeypot

    const result = validate(data)
    if (result.error) return reply(422, { error: result.error })

    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        // Plain text only, so submitted content is never interpreted as HTML.
        body: JSON.stringify({ from: process.env.MAIL_FROM, to: process.env.MAIL_TO || 'veyronixai07@gmail.com', subject: result.subject, text: result.text, ...(result.replyTo && { reply_to: result.replyTo }) }),
        signal: AbortSignal.timeout(8000),
      })
      if (!res.ok) throw new Error(`Mail provider returned ${res.status}`)
    } catch (err) {
      console.error(err.message)
      return reply(502, { error: 'The message could not be sent.' })
    }
    return reply(200, { ok: true })
  }
}
