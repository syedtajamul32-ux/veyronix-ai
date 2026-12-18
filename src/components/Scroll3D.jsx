import { useEffect, useRef } from 'react'
import { m, useScroll, useSpring, useTransform } from 'framer-motion'
import { useMotionLevel } from '../lib/motion'

/* A section that rises out of depth as it enters and tilts backward as it leaves.
   The outer div is never transformed, so scroll measurement stays stable. */
export function Scene({ children, id, className = '', enter = true }) {
  const ref = useRef(null)
  const level = useMotionLevel()
  const inn = useScroll({ target: ref, offset: ['start end', 'start 55%'] }).scrollYProgress
  const out = useScroll({ target: ref, offset: ['end 65%', 'end start'] }).scrollYProgress
  const full = level === 2
  const rotateX = useTransform(() => (full ? (enter ? (1 - inn.get()) * -9 : 0) + out.get() * 11 : 0))
  const y = useTransform(() => (enter ? (1 - inn.get()) * (full ? 70 : 28) : 0))
  const scale = useTransform(() => (full ? 1 - out.get() * 0.06 : 1))
  const opacity = useTransform(() => Math.min(enter ? 0.25 + inn.get() * 0.75 : 1, 1 - out.get() * (full ? 0.65 : 0.25)))
  return (
    <div ref={ref} id={id} className={`scene relative ${className}`} style={{ perspective: 1400 }}>
      <m.div style={level ? { rotateX, y, scale, opacity, transformOrigin: '50% 100%' } : undefined}>{children}</m.div>
    </div>
  )
}

/* Moves at a different speed from the page. speed > 0 drifts up faster. */
export function Parallax({ children, speed = 60, className = '' }) {
  const ref = useRef(null)
  const level = useMotionLevel()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [speed, -speed])
  return (
    <div ref={ref} className={className}>
      <m.div style={level ? { y } : undefined} className="h-full">{children}</m.div>
    </div>
  )
}

/* One-off 3D entrance using CSS transitions and IntersectionObserver. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < innerHeight) return
    el.classList.add('rv-pre')
    let timer
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      el.classList.add('rv-in')
      el.classList.remove('rv-pre')
      timer = setTimeout(() => el.classList.remove('rv-in'), 900 + delay)
      io.disconnect()
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => { io.disconnect(); clearTimeout(timer); el.classList.remove('rv-pre', 'rv-in') }
  }, [delay])
  return <Tag ref={ref} className={className} style={{ '--delay': `${delay}ms` }}>{children}</Tag>
}

function Word({ progress, range, level, children }) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return <m.span style={level ? { opacity } : undefined}>{children} </m.span>
}

/* Text that lights up word by word with scroll. */
export function ScrollText({ text, className = '' }) {
  const ref = useRef(null)
  const level = useMotionLevel()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 55%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} level={level} range={[i / words.length, (i + 1) / words.length]}>{w}</Word>
      ))}
    </p>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return <m.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-violet to-blue" style={{ scaleX }} />
}
