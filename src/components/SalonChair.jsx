import { useEffect, useRef, useState } from 'react'
import { useMotionLevel } from '../lib/motion'
import { UPHOLSTERY } from '../lib/chair3d'

/* Live 3D salon chair. Drag or use the arrow keys to turn it. three.js loads only when this mounts.
   Visitors with reduced motion or a low-power device get the still image and a button to load the 3D view. */
export default function SalonChair({ upholstery, onChange }) {
  const level = useMotionLevel()
  const [forced, setForced] = useState(false)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const ref = useRef(null), api = useRef({})
  const on = (level > 0 || forced) && !failed

  useEffect(() => {
    if (!on) return
    let dead = false, stop = () => {}
    ;(async () => {
      const [T, { RoundedBoxGeometry: RB }, lib] = await Promise.all([import('three'), import('three/examples/jsm/geometries/RoundedBoxGeometry.js'), import('../lib/chair3d')])
      if (dead) return
      const canvas = ref.current
      let r
      try { r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true }) } catch { setFailed(true); return }
      r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.15
      const sc = new T.Scene(); sc.environment = lib.studioEnv(T, r)
      const cam = new T.PerspectiveCamera(30, 1, 0.1, 50)
      const key = new T.DirectionalLight('#fff4e0', 2.2); key.position.set(3, 5, 4); sc.add(key)
      const warm = new T.PointLight('#ffb86b', 18, 12); warm.position.set(-2.5, 2.6, 2); sc.add(warm)
      sc.add(lib.buildSet(T))
      const chair = lib.buildChair(T, RB, upholstery); sc.add(chair)
      api.current.set = chair.userData.setUpholstery
      let yaw = -0.55, vel = 0, drag = false, lx = 0, last = performance.now(), raf = 0, seen = true
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
      const size = () => { const w = canvas.clientWidth, h = canvas.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; const d = w / h < 1 ? 6.4 : 4.7; cam.position.set(d * 0.45, d * 0.36, d * 0.9); cam.lookAt(0, 1.05, 0); cam.updateProjectionMatrix() }
      size(); const ro = new ResizeObserver(size); ro.observe(canvas)
      const down = (e) => { drag = true; lx = e.clientX; canvas.setPointerCapture(e.pointerId) }
      const move = (e) => { if (!drag) return; vel = (e.clientX - lx) * 0.008; yaw += vel; lx = e.clientX }
      const up = () => { drag = false }
      const key_ = (e) => { if (e.key === 'ArrowLeft') yaw -= 0.15; if (e.key === 'ArrowRight') yaw += 0.15 }
      canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('keydown', key_)
      const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) { last = performance.now(); loop() } }); io.observe(canvas)
      const loop = () => {
        cancelAnimationFrame(raf); if (!seen || dead) return
        const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now
        if (!drag) { vel *= 0.94; yaw += vel; if (!calm) yaw += dt * 0.35 }
        chair.rotation.y = yaw; r.render(sc, cam); raf = requestAnimationFrame(loop)
      }
      loop(); setReady(true)
      stop = () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); r.dispose(); sc.traverse((o) => { o.geometry?.dispose(); o.material?.dispose?.() }) }
    })().catch(() => setFailed(true))
    return () => { dead = true; stop() }
  }, [on])

  useEffect(() => { api.current.set?.(upholstery) }, [upholstery])

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#14110f] sm:aspect-[16/11]">
      <img src="/images/demo-salon-booking.jpg" alt="A leather salon chair in front of a round gold-framed mirror" width="1200" height="750" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`} />
      {on && <canvas ref={ref} tabIndex={0} role="img" aria-label="3D salon chair. Drag, or use the left and right arrow keys, to turn it." className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing" />}
      {!on && !failed && <button type="button" className="btn absolute bottom-4 left-4 bg-[#c79a4b] text-[#14110f]" onClick={() => setForced(true)}>Load 3D chair</button>}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#14110f]/80 p-2 text-[#f2ead8]" role="group" aria-label="Chair upholstery">
        <span className="px-1 text-sm">Leather</span>
        {Object.entries(UPHOLSTERY).map(([k, u]) => (
          <button key={k} type="button" aria-pressed={upholstery === k} aria-label={u.name} title={u.name} onClick={() => onChange(k)}
            className={`h-7 w-7 rounded-full border-2 ${upholstery === k ? 'border-[#c79a4b]' : 'border-transparent'}`} style={{ background: u.color, boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.35)' }} />
        ))}
      </div>
    </div>
  )
}
