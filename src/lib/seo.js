import { config } from '../data/config'
import { services, getService } from '../data/services'
import { posts } from '../data/blog'
import { demos } from '../data/demos'

const page = (title, description) => ({ title, description })
const staticPages = {
  '/': page('Veyronix AI | Websites, AI solutions and business software', 'Websites, AI chatbots, automation and custom software built around your business. Worldwide project delivery by Veyronix AI.'),
  '/services': page('Services | Veyronix AI', 'Nine services: websites, chatbots, automation, AI agents, apps, SaaS, CRM, HRM and social media management.'),
  '/pricing': page('Pricing | Veyronix AI', 'Starting prices in INR and USD for websites, apps, chatbots, AI agents, automation, CRM, HRM, SaaS, social media and monthly maintenance.'),
  '/about': page('About | Veyronix AI', 'Veyronix AI is a technology agency founded by Tajamul Reyaz, building practical digital solutions for businesses.'),
  '/how-we-work': page('How We Work | Veyronix AI', 'Discovery, planning, design, development, testing and delivery: the six stages of a Veyronix AI project.'),
  '/demos': page('Demo projects | Veyronix AI', 'Try demonstration projects: a booking website, a help assistant and a sales pipeline.'),
  '/reviews': page('Reviews | Veyronix AI', 'Read verified client reviews of Veyronix AI or submit your own for moderation.'),
  '/blog': page('Blog | Veyronix AI', 'Practical notes on websites, AI and automation for business owners.'),
  '/faq': page('FAQ | Veyronix AI', 'Answers about services, pricing, payments, timelines, hosting, domains, revisions and refunds.'),
  '/contact': page('Contact | Veyronix AI', 'Tell Veyronix AI about your project by form, WhatsApp, email or Instagram.'),
  '/privacy-policy': page('Privacy Policy | Veyronix AI', 'How Veyronix AI handles the information you share.'),
  '/terms': page('Terms and Conditions | Veyronix AI', 'Terms for using this website and engaging Veyronix AI.'),
  '/refund-policy': page('Refund Policy | Veyronix AI', 'How refunds are handled for Veyronix AI projects.'),
  '/cookie-policy': page('Cookie Policy | Veyronix AI', 'What this website stores in your browser and how to change your choice.'),
}

export const allPaths = [
  ...Object.keys(staticPages),
  ...services.map((s) => `/services/${s.slug}`),
  ...posts.map((p) => `/blog/${p.slug}`),
  ...demos.map((d) => `/demos/${d.slug}`),
]

export function getMeta(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const [, section, slug] = path.split('/')
  let meta = staticPages[path], crumbs = [], extra = [], type = 'website', image = '/images/og.jpg'
  const s = section === 'services' && slug && getService(slug)
  const p = section === 'blog' && posts.find((x) => x.slug === slug)
  const d = section === 'demos' && demos.find((x) => x.slug === slug)
  if (s) {
    meta = page(`${s.title} | Veyronix AI`, s.description)
    crumbs = [['Services', '/services'], [s.title, path]]
    extra = [{ '@type': 'Service', name: s.title, description: s.description, areaServed: 'Worldwide', provider: { '@type': 'Organization', name: config.name } }]
  } else if (p) {
    meta = page(`${p.title} | Veyronix AI`, p.excerpt)
    crumbs = [['Blog', '/blog'], [p.title, path]]
    type = 'article'
    extra = [{ '@type': 'BlogPosting', headline: p.title, datePublished: p.date, description: p.excerpt, author: { '@type': 'Organization', name: config.name } }]
  } else if (d) {
    meta = page(`${d.name} demo | Veyronix AI`, d.description)
    crumbs = [['Demos', '/demos'], [d.name, path]]
  } else if (meta && path !== '/') crumbs = [[meta.title.split(' | ')[0], path]]

  const notFound = !meta
  meta ??= page('Page not found | Veyronix AI', 'This page does not exist.')
  const abs = (u) => (config.siteUrl ? config.siteUrl + u : u)
  const graph = [
    { '@type': 'Organization', name: config.name, description: config.description, email: config.email, founder: { '@type': 'Person', name: config.founder }, sameAs: [`https://www.instagram.com/${config.instagram}/`], ...(config.siteUrl && { url: config.siteUrl }) },
    ...extra,
  ]
  if (crumbs.length) graph.push({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...crumbs].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(u) })) })

  return {
    ...meta, type, notFound,
    canonical: config.siteUrl && !notFound ? config.siteUrl + (path === '/' ? '/' : path) : '',
    image: abs(image),
    jsonLd: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c'),
  }
}

export function metaTags(m) {
  return [
    ['meta', { name: 'description', content: m.description }],
    ['meta', { property: 'og:title', content: m.title }],
    ['meta', { property: 'og:description', content: m.description }],
    ['meta', { property: 'og:type', content: m.type }],
    ['meta', { property: 'og:site_name', content: config.name }],
    ['meta', { property: 'og:image', content: m.image }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: m.title }],
    ['meta', { name: 'twitter:description', content: m.description }],
    ['meta', { name: 'twitter:image', content: m.image }],
    ...(m.canonical ? [['link', { rel: 'canonical', href: m.canonical }], ['meta', { property: 'og:url', content: m.canonical }]] : []),
    ...(m.notFound ? [['meta', { name: 'robots', content: 'noindex' }]] : []),
  ]
}
