import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router'
import App, { preloadAll } from './App'
export { allPaths, getMeta, metaTags } from './lib/seo'
export { config } from './data/config'

export async function render(url) {
  await preloadAll()
  const { prelude } = await prerender(<StaticRouter location={url}><App /></StaticRouter>, { progressiveChunkSize: Infinity })
  return new Response(prelude).text()
}
