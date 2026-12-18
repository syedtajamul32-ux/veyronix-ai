import { Parallax } from './Scroll3D'

export default function PageHeader({ title, children }) {
  return (
    <header className="relative overflow-hidden border-b border-line/60 pt-36 pb-16 sm:pt-44 sm:pb-20">
      <div className="grid-floor" aria-hidden="true" />
      <Parallax speed={40} className="pointer-events-none absolute -top-72 -right-60"><div className="aura" /></Parallax>
      <div className="wrap relative">
        <h1 className="rise max-w-4xl !text-[clamp(3rem,7vw,6rem)]">{title}</h1>
        {children && <div className="lead rise mt-5" style={{ animationDelay: '.1s' }}>{children}</div>}
      </div>
    </header>
  )
}
