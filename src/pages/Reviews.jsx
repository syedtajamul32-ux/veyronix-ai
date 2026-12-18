import { useState } from 'react'
import { Star } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Field, { Honeypot } from '../components/Field'
import { reviews } from '../data/reviews'
import { formatDate } from '../data/blog'
import { config, whatsappLink } from '../data/config'
import { postForm } from '../lib/forms'

const Stars = ({ rating }) => (
  <p className="flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} aria-hidden="true" className={n <= rating ? 'fill-[#d99100] text-[#d99100]' : 'text-line'} />)}</p>
)
const empty = { name: '', rating: 0, text: '', website: '' }

export default function Reviews() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const ready = !!config.formsEndpoint

  async function submit(e) {
    e.preventDefault()
    const found = {}
    if (v.name.trim().length < 2) found.name = 'Enter your name.'
    if (!v.rating) found.rating = 'Choose a star rating.'
    if (v.text.trim().length < 20) found.text = 'Write at least 20 characters.'
    setErrors(found)
    if (Object.keys(found).length) return setStatus('Check the highlighted fields.')
    if (!ready) {
      window.open(whatsappLink(`Review for Veyronix AI\nName: ${v.name.trim()}\nRating: ${v.rating}/5\n${v.text.trim()}`), '_blank', 'noopener,noreferrer')
      return setStatus('WhatsApp should open with your review. Press send there. We check it before anything is published.')
    }
    setStatus('Sending…')
    try {
      await postForm('review', v)
      setV(empty)
      setStatus('Review received. It will appear only after we verify and approve it.')
    } catch (err) { setStatus(err.message) }
  }

  return (
    <>
      <PageHeader title="Reviews">Only reviews from verified clients are published, after moderation.</PageHeader>
      <div className="wrap section grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          {reviews.length === 0 ? (
            <div className="panel cut p-8"><h2 className="!text-3xl">No published reviews yet</h2><p className="mt-3 text-mute">We would rather show nothing than something invented. If you have worked with us, yours could be the first.</p></div>
          ) : reviews.map((r) => (
            <article key={r.name + r.date} className="panel cut mb-5 p-6"><Stars rating={r.rating} /><p className="mt-3">{r.text}</p><p className="mt-4 text-sm text-mute">{r.name}, <time dateTime={r.date}>{formatDate(r.date)}</time></p></article>
          ))}
        </div>
        <form noValidate onSubmit={submit} className="panel grid content-start gap-5 p-6">
          <h2 className="!text-3xl">Write a review</h2>
          <Field id="name" label="Your name" maxLength={80} value={v.name} error={errors.name} onChange={(e) => setV({ ...v, name: e.target.value })} />
          <fieldset aria-describedby={errors.rating ? 'rating-error' : undefined}>
            <legend className="label">Rating</legend>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n} className="grid h-11 w-11 cursor-pointer place-items-center has-focus-visible:outline-2 has-focus-visible:outline-blue">
                  <input type="radio" name="rating" className="sr-only" checked={v.rating === n} onChange={() => setV({ ...v, rating: n })} />
                  <Star aria-hidden="true" className={n <= v.rating ? 'fill-[#d99100] text-[#d99100]' : 'text-mute'} /><span className="sr-only">{n} stars</span>
                </label>
              ))}
            </div>
            {errors.rating && <p className="error" id="rating-error">{errors.rating}</p>}
          </fieldset>
          <Field id="text" label="Your review" as="textarea" rows={5} maxLength={800} value={v.text} error={errors.text} onChange={(e) => setV({ ...v, text: e.target.value })} />
          <Honeypot value={v.website} onChange={(e) => setV({ ...v, website: e.target.value })} />
          <p className="text-sm text-mute">The date is recorded when we receive it.</p>
          <button className="btn btn-primary">{ready ? 'Submit for moderation' : 'Send on WhatsApp'}</button>
          <p role="status" className="text-mute">{status}</p>
        </form>
      </div>
    </>
  )
}
