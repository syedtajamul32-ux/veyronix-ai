import { matchPath, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'

// Code-split pages that never suspend once preloaded. The server and the client both preload the
// current route first, so the HTML is complete (no streamed inline scripts) and hydration matches.
const all = []
function page(loader) {
  let Loaded, promise
  const preload = () => (promise ??= loader().then((m) => { Loaded = m.default }))
  const Page = (props) => { if (!Loaded) throw preload(); return <Loaded {...props} /> }
  Page.preload = preload
  all.push(Page)
  return Page
}

const Services = page(() => import('./pages/Services'))
const ServiceDetail = page(() => import('./pages/ServiceDetail'))
const Pricing = page(() => import('./pages/Pricing'))
const About = page(() => import('./pages/About'))
const HowWeWork = page(() => import('./pages/HowWeWork'))
const Demos = page(() => import('./pages/Demos'))
const DemoView = page(() => import('./pages/DemoView'))
const Reviews = page(() => import('./pages/Reviews'))
const Contact = page(() => import('./pages/Contact'))
const FAQ = page(() => import('./pages/FAQ'))
const Blog = page(() => import('./pages/Blog'))
const BlogPost = page(() => import('./pages/BlogPost'))
const NotFound = page(() => import('./pages/NotFound'))
const Privacy = page(() => import('./pages/Legal/Privacy'))
const Terms = page(() => import('./pages/Legal/Terms'))
const Refund = page(() => import('./pages/Legal/Refund'))
const Cookies = page(() => import('./pages/Legal/Cookies'))

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="about" element={<About />} />
        <Route path="how-we-work" element={<HowWeWork />} />
        <Route path="demos" element={<Demos />} />
        <Route path="demos/:slug" element={<DemoView />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="refund-policy" element={<Refund />} />
        <Route path="cookie-policy" element={<Cookies />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

const patterns = [['/services', Services], ['/services/:slug', ServiceDetail], ['/pricing', Pricing], ['/about', About], ['/how-we-work', HowWeWork], ['/demos', Demos], ['/demos/:slug', DemoView], ['/reviews', Reviews], ['/blog', Blog], ['/blog/:slug', BlogPost], ['/faq', FAQ], ['/contact', Contact], ['/privacy-policy', Privacy], ['/terms', Terms], ['/refund-policy', Refund], ['/cookie-policy', Cookies]]
export const preloadAll = () => Promise.all(all.map((p) => p.preload()))
export const preloadFor = (pathname) => (patterns.find(([p]) => matchPath(p, pathname))?.[1] ?? NotFound).preload()
