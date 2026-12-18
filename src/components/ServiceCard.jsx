import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import Icon from './Icon'
import { tiltHandlers } from '../lib/motion'

export default function ServiceCard({ service }) {
  return (
    <article className="tilt panel relative h-full" {...tiltHandlers}>
      <Link to={`/services/${service.slug}`} className="flex h-full flex-col p-6">
        <Icon name={service.icon} size={30} strokeWidth={1.5} className="text-violet" />
        <h3 className="mt-5">{service.title}</h3>
        <p className="mt-2 text-mute">{service.description}</p>
        <div className="more"><div>
          <ul className="ticks space-y-1 pt-4 text-sm">{service.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
        </div></div>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 font-semibold text-violet">View {service.short} <ArrowRight size={16} aria-hidden="true" /></span>
      </Link>
    </article>
  )
}
