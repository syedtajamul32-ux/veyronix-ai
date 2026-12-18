import assert from 'node:assert/strict'
import { test } from 'node:test'
import { POST as contact } from '../api/contact.js'
import { POST as review } from '../api/review.js'

const good = { name: 'Test Person', email: 't@example.com', service: 'ai-agents', budget: 'x', description: 'A description long enough to pass.' }
let n = 0
const req = (body, origin = 'https://site.test', ip = `10.0.0.${n++}`) =>
  new Request('https://site.test/api/contact', { method: 'POST', headers: { origin, 'content-type': 'application/json', 'x-real-ip': ip }, body: typeof body === 'string' ? body : JSON.stringify(body) })
const sent = []
globalThis.fetch = async (_, init) => { sent.push(JSON.parse(init.body)); return new Response('{}') }

test('reports not configured instead of faking success', async () => {
  delete process.env.RESEND_API_KEY
  assert.equal((await contact(req(good))).status, 503)
})

test('validation, origin, honeypot and delivery', async () => {
  Object.assign(process.env, { RESEND_API_KEY: 'test', MAIL_FROM: 'a@site.test', ALLOWED_ORIGIN: 'https://site.test' })
  assert.equal((await contact(req(good, 'https://evil.test'))).status, 403)
  assert.equal((await contact(req('not json'))).status, 400)
  assert.equal((await contact(req({ ...good, email: 'nope' }))).status, 422)
  assert.equal((await contact(req({ ...good, website: 'spam' }))).status, 400)
  assert.equal((await review(req({ name: 'Ab', rating: 9, text: 'x'.repeat(30) }))).status, 422)
  assert.equal((await contact(req(good))).status, 200)
  assert.equal(sent.at(-1).reply_to, 't@example.com')
  assert.equal(sent.at(-1).html, undefined)
})

test('rate limit', async () => {
  const codes = []
  for (let i = 0; i < 6; i++) codes.push((await contact(req(good, 'https://site.test', '9.9.9.9'))).status)
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429])
})

test('provider failure is not reported as success', async () => {
  globalThis.fetch = async () => new Response('', { status: 500 })
  assert.equal((await contact(req(good))).status, 502)
})
