import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { MessageCircle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Field, { Honeypot } from '../components/Field'
import Icon from '../components/Icon'
import { config, instagramLink, mailLink, whatsappLink } from '../data/config'
import { getService, services } from '../data/services'
import { isEmail, postForm } from '../lib/forms'

const budgets = ['Not sure yet', 'Under ₹10,000 / $200', '₹10,000–25,000 / $200–500', '₹25,000–75,000 / $500–1,500', '₹75,000–1,50,000 / $1,500–3,000', 'Above ₹1,50,000 / $3,000']
const empty = { name: '', email: '', business: '', service: '', budget: budgets[0], description: '', website: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!isEmail(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.'
  if (!v.service) e.service = 'Choose a service.'
  if (v.description.trim().length < 20) e.description = 'Describe the project in at least 20 characters.'
  return e
}

export default function Contact() {
  const [params] = useSearchParams()
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const ready = !!config.formsEndpoint

  useEffect(() => {
    const s = params.get('service')
    if (s && getService(s)) setV((old) => ({ ...old, service: s }))
  }, [params])

  const bind = (k) => ({ value: v[k], error: errors[k], onChange: (e) => setV({ ...v, [k]: e.target.value }) })
  const message = () => [
    'Hi Veyronix, I would like to discuss a project.', `Name: ${v.name.trim()}`, `Email: ${v.email.trim()}`,
    v.business.trim() && `Business: ${v.business.trim()}`, `Service: ${getService(v.service)?.title ?? (v.service || 'Not chosen')}`,
    `Budget: ${v.budget}`, `Project: ${v.description.trim()}`,
  ].filter(Boolean).join('\n')

  const subject = () => `Project enquiry: ${getService(v.service)?.title ?? 'Veyronix AI'}`
  const valid = () => {
    const found = validate(v)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus({ type: 'error', text: 'Check the highlighted fields.' })
      document.getElementById(Object.keys(found)[0])?.focus()
      return false
    }
    return true
  }
  // Opens the visitor's own mail app, Gmail on the web, or WhatsApp with the enquiry already written.
  function open(channel) {
    if (!valid()) return
    const body = message().replace('Hi Veyronix, I would like to discuss a project.', 'Hello Veyronix AI,')
    if (channel === 'gmail') window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(config.email)}&su=${encodeURIComponent(subject())}&body=${encodeURIComponent(body)}`, '_blank', 'noopener,noreferrer')
    else if (channel === 'mail') window.location.href = `mailto:${config.email}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body)}`
    else window.open(whatsappLink(message()), '_blank', 'noopener,noreferrer')
    setStatus({ type: 'info', text: 'Your message is ready. It reaches us only after you press send in that app.' })
  }

  async function submit(e) {
    e.preventDefault()
    if (!ready) return open('mail')
    if (!valid()) return
    setStatus({ type: 'info', text: 'Sending…' })
    try {
      await postForm('contact', v)
      setV(empty)
      setStatus({ type: 'ok', text: 'Enquiry sent. We will reply to your email address.' })
    } catch (err) {
      setStatus({ type: 'error', text: `${err.message} Please use email or WhatsApp instead.` })
    }
  }

  return (
    <>
      <PageHeader title="Contact us">Tell us about the project. The more specific you are, the more useful our reply.</PageHeader>
      <div className="wrap section grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <form noValidate onSubmit={submit} className="panel cut grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          <Field id="name" label="Name" autoComplete="name" maxLength={80} {...bind('name')} />
          <Field id="email" label="Email" type="email" autoComplete="email" maxLength={120} {...bind('email')} />
          <Field id="business" label="Business name (optional)" autoComplete="organization" maxLength={120} {...bind('business')} />
          <Field id="service" label="Service" as="select" {...bind('service')}>
            <option value="">Choose a service</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            <option value="other">Something else</option>
          </Field>
          <div className="sm:col-span-2"><Field id="budget" label="Project budget" as="select" {...bind('budget')}>{budgets.map((b) => <option key={b}>{b}</option>)}</Field></div>
          <div className="sm:col-span-2"><Field id="description" label="Project description" as="textarea" rows={6} maxLength={1500} {...bind('description')} /></div>
          <Honeypot value={v.website} onChange={bind('website').onChange} />
          <p className="text-sm text-mute sm:col-span-2">We use these details to reply to you. See the <Link className="link" to="/privacy-policy">Privacy Policy</Link>.</p>
          {ready && <button type="submit" className="btn btn-primary sm:col-span-2">Send enquiry</button>}
          <div className="grid gap-3 sm:col-span-2 sm:grid-cols-3">
            <button type="button" className={`btn ${ready ? 'btn-ghost' : 'btn-primary'}`} onClick={() => open('gmail')}><Icon name="mail" size={18} /> Open in Gmail</button>
            <button type="button" className="btn btn-ghost" onClick={() => open('mail')}><Icon name="mail" size={18} /> Send by email</button>
            <button type="button" className="btn btn-ghost" onClick={() => open('wa')}><Icon name="whatsapp" size={18} /> WhatsApp</button>
          </div>
          <p className="text-sm text-mute sm:col-span-2">Write to us directly at <a className="link" href={mailLink}>{config.email}</a>.</p>
          <p role="status" className={`sm:col-span-2 ${status.type === 'error' ? 'text-[#b3173f]' : status.type === 'ok' ? 'text-[#14703f]' : 'text-mute'}`}>{status.text}</p>
        </form>
        <aside>
          <h2 className="!text-3xl">Reach us directly</h2>
          <ul className="mt-5">
            {[['whatsapp', 'WhatsApp', config.whatsappDisplay, whatsappLink()], ['mail', 'Business email', config.email, mailLink], ['instagram', 'Instagram', `@${config.instagram}`, instagramLink]].map(([icon, label, text, href]) => (
              <li key={label} className="border-t border-line py-5">
                <a href={href} target={icon === 'mail' ? undefined : '_blank'} rel="noopener noreferrer" className="flex items-center gap-4 hover:text-violet">
                  <Icon name={icon} className="shrink-0 text-violet" /><span className="min-w-0"><span className="block text-sm text-mute">{label}</span><span className="block font-semibold break-all">{text}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-ghost mt-4 w-full" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> Start a WhatsApp chat</a>
        </aside>
      </div>
    </>
  )
}
