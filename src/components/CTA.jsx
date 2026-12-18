import { MessageCircle } from 'lucide-react'
import Button from './Button'
import { whatsappLink } from '../data/config'

export default function CTA({ title = 'Tell us what you want to build.', text = 'Share the problem, the audience and your budget. We will reply with an honest next step.' }) {
  return (
    <section className="section">
      <div className="wrap panel cut overflow-hidden px-6 py-14 text-center sm:px-12" style={{ '--cut': '44px' }}>
        <div className="grid-floor" aria-hidden="true" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl">{title}</h2>
          <p className="lead mx-auto mt-4">{text}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/contact">Start a project enquiry</Button>
            <Button href={whatsappLink()} variant="ghost"><MessageCircle size={17} aria-hidden="true" /> WhatsApp us</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
