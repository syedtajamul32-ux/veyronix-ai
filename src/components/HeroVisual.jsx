import { useEffect, useRef } from 'react'
import { m, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { Bot, CalendarCheck, Workflow } from 'lucide-react'
import { useMotionLevel } from '../lib/motion'

/* Light particle field. Draws only while on screen and the tab is visible. */
export function Particles() {
  const ref = useRef(null)
  const level = useMotionLevel()
  useEffect(() => {
    if (!level) return
    const canvas = ref.current, ctx = canvas.getContext('2d')
    let w = 0, h = 0, frame = 0, visible = true
    const dots = Array.from({ length: level === 2 ? 60 : 24 }, () => ({ x: Math.random(), y: Math.random(), z: 0.25 + Math.random() * 0.75 }))
    const size = () => { w = canvas.width = canvas.offsetWidth; h = canvas.height = canvas.offsetHeight }
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        d.y -= 0.00035 * d.z
        if (d.y < 0) d.y = 1
        ctx.fillStyle = `rgba(19,18,14,${d.z * 0.45})`
        ctx.fillRect(d.x * w, d.y * h, d.z * 2.4, d.z * 2.4)
      }
      frame = requestAnimationFrame(draw)
    }
    const run = () => { cancelAnimationFrame(frame); if (visible && !document.hidden) draw() }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run() })
    size(); io.observe(canvas)
    addEventListener('resize', size)
    document.addEventListener('visibilitychange', run)
    return () => { cancelAnimationFrame(frame); io.disconnect(); removeEventListener('resize', size); document.removeEventListener('visibilitychange', run) }
  }, [level])
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}

/* Exploded 3D stack: website, assistant and automation layers. Illustrative only. */
export function HeroStack() {
  const level = useMotionLevel()
  const px = useMotionValue(0), py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 60, damping: 18 }), sy = useSpring(py, { stiffness: 60, damping: 18 })
  const { scrollY } = useScroll()
  const rotateY = useTransform(() => -24 + sx.get() * 12)
  const rotateX = useTransform(() => 14 - sy.get() * 10)
  const spread = useTransform(scrollY, [0, 600], [60, 130])
  const front = useTransform(() => (level ? spread.get() : 60))
  const back = useTransform(front, (v) => -v)

  useEffect(() => {
    if (level !== 2) return
    const move = (e) => { px.set(e.clientX / innerWidth - 0.5); py.set(e.clientY / innerHeight - 0.5) }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [level, px, py])

  return (
    <div aria-hidden="true" className="relative mx-auto h-[23rem] w-full max-w-[34rem] select-none sm:h-[30rem]" style={{ perspective: 1200 }}>
      <m.div className="absolute inset-x-[9%] top-[17%] h-[62%]" style={{ rotateX: level ? rotateX : 14, rotateY: level ? rotateY : -24, transformStyle: 'preserve-3d' }}>
        {/* back layer: automation */}
        <m.div className="plane cut p-4" style={{ z: back }}>
          <p className="flex items-center gap-2 text-sm font-semibold"><Workflow size={16} className="text-blue" /> Follow-up workflow</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-[0.7rem] text-mute">
            {['New enquiry', 'Send reply', 'Remind team'].map((t) => <span key={t} className="border border-line p-2">{t}</span>)}
          </div>
        </m.div>
        {/* middle layer: website */}
        <m.div className="plane cut p-4" style={{ z: 0 }}>
          <div className="mb-4 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 bg-line" />)}</div>
          <div className="h-4 w-3/5 bg-ink/90" /><div className="mt-2 h-4 w-2/5 bg-ink/90" />
          <div className="mt-4 h-2 w-4/5 bg-mute/40" /><div className="mt-2 h-2 w-3/5 bg-mute/40" />
          <div className="mt-5 h-8 w-28 bg-gradient-to-r from-violet to-blue" />
          <div className="mt-5 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-12 bg-line/60 sm:h-20" />)}</div>
        </m.div>
        {/* front layer: assistant */}
        <m.div className="absolute -right-[8%] -bottom-[16%] w-[62%]" style={{ z: front, transformStyle: 'preserve-3d' }}>
          <div className="float cut border border-violet bg-ink text-night p-3 text-xs shadow-2xl sm:p-4 sm:text-sm">
            <p className="mb-2 flex items-center gap-2 font-semibold"><Bot size={16} className="text-violet" /> Assistant</p>
            <p className="ml-auto w-fit bg-blue/30 px-2 py-1">Can I book for Friday?</p>
            <p className="mt-2 w-fit bg-night px-2 py-1 text-mute">Yes. What time suits you?</p>
          </div>
        </m.div>
        <m.div className="absolute -left-[10%] -top-[12%]" style={{ z: front }}>
          <div className="float flex items-center gap-2 border border-line bg-night/90 px-3 py-2 text-xs sm:text-sm" style={{ animationDelay: '-3s' }}>
            <CalendarCheck size={16} className="text-violet" /> Reminder scheduled
          </div>
        </m.div>
      </m.div>
    </div>
  )
}
