import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { AnimatePresence, m } from 'framer-motion'
import { Menu, MessageCircle, X } from 'lucide-react'
import Logo from './Logo'
import { whatsappLink } from '../data/config'

export const navLinks = [['Home', '/'], ['Services', '/services'], ['Pricing', '/pricing'], ['About', '/about'], ['How We Work', '/how-we-work'], ['Demos', '/demos'], ['Blog', '/blog'], ['Contact', '/contact']]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && setOpen(false)
    const wide = matchMedia('(min-width: 1180px)')
    const resize = () => wide.matches && setOpen(false)
    document.addEventListener('keydown', key)
    wide.addEventListener('change', resize)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); wide.removeEventListener('change', resize); document.body.style.overflow = '' }
  }, [open])

  const linkClass = ({ isActive }) => `relative py-2 transition-colors hover:text-ink ${isActive ? 'text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-violet' : 'text-mute'}`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-night/80 backdrop-blur-xl">
      <nav aria-label="Main" className="wrap flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />
        <ul className="hidden items-center gap-6 text-[0.95rem] min-[1180px]:flex">
          {navLinks.map(([label, to]) => <li key={to}><NavLink to={to} end={to === '/'} className={linkClass}>{label}</NavLink></li>)}
        </ul>
        <div className="flex items-center gap-2">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Contact us on WhatsApp" className="hidden h-11 w-11 place-items-center text-violet sm:grid"><MessageCircle aria-hidden="true" /></a>
          <Link to="/contact" className="btn btn-primary hidden !min-h-11 sm:inline-flex">Get Started</Link>
          <button type="button" className="grid h-11 w-11 place-items-center min-[1180px]:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <m.div id="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-night min-[1180px]:hidden">
            <ul className="wrap py-4 font-display text-2xl">
              {navLinks.map(([label, to]) => <li key={to}><NavLink to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block border-b border-line/60 py-3 ${isActive ? 'text-violet' : ''}`}>{label}</NavLink></li>)}
            </ul>
            <div className="wrap grid gap-3 pb-10">
              <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-primary">Get Started</Link>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><MessageCircle size={18} aria-hidden="true" /> WhatsApp us</a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
