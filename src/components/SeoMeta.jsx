import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getMeta, metaTags } from '../lib/seo'

// Keeps <head> correct during client-side navigation. The build prerenders the same tags.
export default function SeoMeta() {
  const { pathname } = useLocation()
  useEffect(() => {
    const meta = getMeta(pathname)
    document.title = meta.title
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    for (const [tag, attrs] of [...metaTags(meta), ['script', { type: 'application/ld+json' }]]) {
      const el = document.createElement(tag)
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v))
      if (tag === 'script') el.textContent = meta.jsonLd
      el.setAttribute('data-seo', '')
      document.head.appendChild(el)
    }
  }, [pathname])
  return null
}
