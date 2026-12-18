import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/inter-tight'
import '@fontsource-variable/jetbrains-mono'
import './styles/globals.css'
import App, { preloadFor } from './App'

const root = document.getElementById('root')

const app = (
  <StrictMode>
    <BrowserRouter basename="/veyronix-ai">
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Prerendered pages are hydrated; dev server and unknown URLs render from scratch.
const path = location.pathname
  .replace(/^\/veyronix-ai/, '')
  .replace(/\/+$/, '') || '/'

preloadFor(path).catch(() => {}).then(() => {
  if (root.dataset.path === path) {
    startTransition(() => {
      hydrateRoot(root, app)
    })
  } else {
    createRoot(root).render(app)
  }
})