// Writes one HTML file per route with real content and meta tags, plus sitemap.xml and robots.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'

const { render, allPaths, getMeta, metaTags, config } = await import('../dist-ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

for (const url of [...allPaths, '/404']) {
  const meta = getMeta(url)
  const head = [
    `<title>${esc(meta.title)}</title>`,
    ...metaTags(meta).map(([tag, a]) => `<${tag} ${Object.entries(a).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} data-seo>`),
    `<script type="application/ld+json" data-seo>${meta.jsonLd}</script>`,
  ].join('\n    ')
  const body = await render(url)
  const attr = url === '/404' ? '' : ` data-path="${url}"`
  const html = template.replace('<!--head-->', () => head).replace('<div id="root"></div>', () => `<div id="root"${attr}>${body}</div>`)
  const file = url === '/' ? 'dist/index.html' : url === '/404' ? 'dist/404.html' : `dist${url}/index.html`
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, html)
}

const robots = ['User-agent: *', 'Allow: /']
if (config.siteUrl) {
  const urls = allPaths.map((p) => `  <url><loc>${esc(config.siteUrl + p)}</loc></url>`).join('\n')
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  robots.push(`Sitemap: ${config.siteUrl}/sitemap.xml`)
} else {
  console.warn('\n! VITE_SITE_URL is not set: canonical URLs and sitemap.xml were skipped. Set it before launch.\n')
}
await writeFile('dist/robots.txt', robots.join('\n') + '\n')
await rm('dist-ssr', { recursive: true, force: true })
console.log(`Prerendered ${allPaths.length + 1} pages.`)
