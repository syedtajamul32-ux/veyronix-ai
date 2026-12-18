import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { LazyMotion, domAnimation } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import CookieConsent from './CookieConsent'
import WhatsAppButton from './WhatsAppButton'
import SeoMeta from './SeoMeta'
import { ScrollProgress } from './Scroll3D'
import { detectCurrency } from '../lib/currency'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
    let tries = 0, frame
    const find = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
      else if (tries++ < 60) frame = requestAnimationFrame(find)
    }
    find()
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])
  return null
}

export default function Layout() {
  useEffect(() => { detectCurrency() }, [])
  return (
    <LazyMotion features={domAnimation} strict>
      <a href="#main" className="btn btn-primary fixed top-2 left-2 z-[80] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <SeoMeta />
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="relative z-10 min-h-screen overflow-x-clip">
        <Suspense fallback={<div className="wrap pt-40 text-mute" role="status">Loading…</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <CookieConsent />
    </LazyMotion>
  )
}
