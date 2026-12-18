import { Link } from 'react-router'
import Logo from './Logo'
import Icon from './Icon'
import { config, instagramLink, mailLink, whatsappLink } from '../data/config'
import { services } from '../data/services'
import { navLinks } from './Navbar'
import { openCookieSettings } from './CookieConsent'

const Column = ({ title, children }) => (
  <div>
    <h2 className="!text-xl !tracking-normal mb-4">{title}</h2>
    <ul className="space-y-2.5 text-mute [&_a:hover]:text-white [&_button:hover]:text-white">{children}</ul>
  </div>
)

export default function Footer() {
  return (
    <footer className="dark-zone relative overflow-hidden">
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 font-display text-lg">{config.tagline}</p>
          <p className="mt-2 max-w-sm text-mute">A digital technology agency building websites, AI solutions, automation and business software for clients worldwide.</p>
        </div>
        <Column title="Quick links">
          {navLinks.map(([l, to]) => <li key={to}><Link to={to}>{l}</Link></li>)}
          <li><Link to="/reviews">Reviews</Link></li>
          <li><Link to="/faq">FAQ</Link></li>
        </Column>
        <Column title="Services">
          {services.map((s) => <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.short}</Link></li>)}
        </Column>
        <Column title="Connect">
          {[['whatsapp', 'WhatsApp', whatsappLink()], ['mail', 'Email', mailLink], ['instagram', 'Instagram', instagramLink]].map(([icon, label, href]) => (
            <li key={label}><a href={href} target={icon === 'mail' ? undefined : '_blank'} rel="noopener noreferrer" className="inline-flex items-center gap-2"><Icon name={icon} size={17} />{label}</a></li>
          ))}
        </Column>
        <Column title="Legal">
          <li><Link to="/privacy-policy">Privacy Policy</Link></li>
          <li><Link to="/terms">Terms</Link></li>
          <li><Link to="/refund-policy">Refund Policy</Link></li>
          <li><Link to="/cookie-policy">Cookie Policy</Link></li>
          <li><button type="button" className="cursor-pointer text-left" onClick={openCookieSettings}>Cookie settings</button></li>
        </Column>
      </div>
      <div className="border-t border-line/60 pt-6 pb-24 sm:pb-6">
        <p className="wrap text-sm text-mute">© {config.copyrightYear} {config.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
