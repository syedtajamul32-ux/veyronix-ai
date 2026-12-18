import { useEffect, useRef } from 'react'
import { useMotionLevel } from '../lib/motion'

/* One WebGL scene for the whole homepage. A chrome object follows the visitor down the page
   and changes form with each section: mark, knot, lattice, rings.
   three.js is imported inside the effect so it is its own chunk and never runs on the server. */
export const webglSupported = () => {
  try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false }
}

// Section ids the scene reacts to, in page order. Hero is the top of the page.
const SECTIONS = ['about', 'services', 'why', 'process', 'projects', 'pricing']
const SIDE = [0.52, -0.97, 0.97, -0.97, 0.97, -0.97, 0.97] // x as a fraction of half the view width

export default function Scene3D({ onFail }) {
  const ref = useRef(null)
  const level = useMotionLevel()

  useEffect(() => {
    if (!level) return
    let stop = () => {}, dead = false
    ;(async () => {
      const THREE = await import('three')
      if (dead) return
      const canvas = ref.current
      let renderer
      try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: level === 2 }) } catch { onFail?.(); return }
      renderer.setPixelRatio(Math.min(devicePixelRatio, level === 2 ? 2 : 1.25))
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1
      const scene = new THREE.Scene()
      const pmrem = new THREE.PMREMGenerator(renderer)
      // A small studio: soft grey dome, bright strip lights and dark flags. Gives metal real contrast.
      const studio = new THREE.Scene()
      const dome = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true }))
      const pos = dome.geometry.attributes.position, cols = []
      for (let i = 0; i < pos.count; i++) { const v = (pos.getY(i) / 20 + 1) / 2; cols.push(0.2 + 0.5 * v, 0.19 + 0.48 * v, 0.17 + 0.42 * v) }
      dome.geometry.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); studio.add(dome)
      const strip = (w, h, x, y, z, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c, c, c), side: THREE.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m) }
      strip(14, 2.2, 0, 12, 4, 9); strip(2.5, 14, -13, 2, 3, 7); strip(2.5, 14, 13, 0, -3, 5); strip(10, 1.5, 0, -9, 8, 3)
      strip(5, 16, 8, 3, 12, 0.02); strip(4, 12, -9, -2, -10, 0.02)
      scene.environment = pmrem.fromScene(studio, 0.02).texture
      const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50); camera.position.z = 7
      const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(3, 4, 5); scene.add(key)

      const chrome = new THREE.MeshPhysicalMaterial({ color: 0xe8e5dc, metalness: 1, roughness: 0.04, iridescence: 0.45, iridescenceIOR: 1.5, envMapIntensity: 1.7 })
      const dark = new THREE.MeshPhysicalMaterial({ color: 0x15140f, metalness: 0.6, roughness: 0.18, clearcoat: 1, envMapIntensity: 1.2 })
      const signal = new THREE.MeshPhysicalMaterial({ color: 0x2433ff, metalness: 0.25, roughness: 0.12, clearcoat: 1, envMapIntensity: 1.1 })
      const lineMat = new THREE.LineBasicMaterial({ color: 0x13120e, transparent: true, opacity: 0.55 })

      // 0: the logo mark, extruded
      const shape = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s }
      const q = ([x, y]) => [(x - 16) / 8, -(y - 17) / 8]
      const opts = { depth: 0.55, bevelEnabled: true, bevelSize: 0.11, bevelThickness: 0.11, bevelSegments: 8 }
      const mark = new THREE.Group()
      const piece = (pts, mat, z = 0) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(shape(pts.map(q)), opts), mat); m.position.z = z - opts.depth / 2; mark.add(m) }
      piece([[2, 5], [11, 5], [16, 18], [16, 29]], chrome)
      piece([[30, 5], [21, 5], [16, 18], [16, 29]], dark)
      piece([[11, 5], [21, 5], [16, 18]], signal, 0.14)
      mark.scale.setScalar(1.15)
      // 1: knot
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.3, level === 2 ? 220 : 120, 28), chrome)
      // 2: lattice around a core
      const lattice = new THREE.Group()
      lattice.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.5, 1)), lineMat), new THREE.Mesh(new THREE.SphereGeometry(0.62, 48, 32), chrome), new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), signal))
      // 3: rings
      const rings = new THREE.Group()
      ;[[1.45, 0.05, 0], [1.1, 0.05, 1.1], [0.75, 0.06, 2.2]].forEach(([r, t, a]) => { const m = new THREE.Mesh(new THREE.TorusGeometry(r, t, 24, 120), a === 2.2 ? signal : chrome); m.rotation.set(a, a * 0.7, 0); rings.add(m) })
      const forms = [mark, knot, lattice, rings]

      const root = new THREE.Group()
      const base = [1.15, 1, 1, 1]
      forms.forEach((f, i) => { f.scale.setScalar(i ? 0.0001 : base[0]); root.add(f) })
      const shardCount = level === 2 ? 36 : 14
      const shards = new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.07), chrome, shardCount)
      const seeds = Array.from({ length: shardCount }, () => ({ r: 1.9 + Math.random() * 1.8, a: Math.random() * 6.28, y: (Math.random() - 0.5) * 3.2, s: 0.15 + Math.random() * 0.35, k: 0.5 + Math.random() * 1.6 }))
      const dummy = new THREE.Object3D()
      root.add(shards); scene.add(root)

      const state = { px: 0, py: 0, rx: 0, ry: 0, sy: 0, active: 0, tops: [] }
      const measure = () => { state.tops = SECTIONS.map((id) => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + scrollY : Infinity }) }
      const onMove = (e) => { state.px = e.clientX / innerWidth - 0.5; state.py = e.clientY / innerHeight - 0.5 }
      const onScroll = () => { state.sy = scrollY }
      let w = 0, h = 0
      const resize = () => { w = innerWidth; h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); measure() }
      resize(); onScroll()
      const ro = new ResizeObserver(measure); ro.observe(document.body)
      addEventListener('resize', resize); addEventListener('scroll', onScroll, { passive: true })
      if (level === 2) addEventListener('pointermove', onMove, { passive: true })

      const ease = (t) => t * t * (3 - 2 * t)
      let raf = 0, t0 = performance.now()
      const frame = (now) => {
        raf = requestAnimationFrame(frame)
        const t = (now - t0) / 1000
        const halfH = 7 * Math.tan((40 * Math.PI) / 360), halfW = halfH * camera.aspect
        const narrow = camera.aspect < 0.9
        // which form is current: the last section whose top has passed the middle of the screen
        const mid = state.sy + h * 0.55
        let idx = 0
        state.tops.forEach((top, i) => { if (mid >= top) idx = i + 1 })
        const k = ease(Math.min(1, state.sy / (h * 0.9)))
        const form = idx % forms.length
        forms.forEach((f, i) => {
          const target = i === form ? base[i] * (idx === 0 ? 1 : 0.6) : 0.0001
          const next = f.scale.x + (target - f.scale.x) * 0.07
          f.scale.setScalar(next); f.visible = next > 0.01
        })
        const side = narrow ? (idx === 0 ? 0 : (idx % 2 ? 0.7 : -0.7)) : SIDE[Math.min(idx, SIDE.length - 1)]
        const targetY = (narrow ? -halfH * (idx === 0 ? 0.62 : 0.15) : 0.05) + Math.sin(state.sy / 650) * halfH * 0.16 * k
        root.position.x += (halfW * side - root.position.x) * 0.06
        root.position.y += (targetY - root.position.y) * 0.06
        const rs = (narrow ? 0.5 : 0.72) * (1 - 0.15 * k)
        root.scale.setScalar(root.scale.x + (rs - root.scale.x) * 0.08)
        state.ry += ((state.px * 0.9 + state.sy * 0.0016) - state.ry) * 0.06
        state.rx += ((state.py * 0.5 + 0.12) - state.rx) * 0.06
        const active = forms[form]
        active.rotation.y = state.ry + (form === 0 ? Math.sin(t * 0.5) * 0.12 : t * 0.25)
        active.rotation.x = state.rx + (form === 0 ? 0 : t * 0.12)
        if (form === 3) rings.children.forEach((r, i) => { r.rotation.x += 0.004 * (i + 1); r.rotation.y += 0.003 * (3 - i) })
        shards.rotation.y = t * 0.06 + state.sy * 0.0006
        seeds.forEach((d, i) => {
          const a = d.a + t * d.s * 0.3
          dummy.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * d.k + i) * 0.12, Math.sin(a) * d.r * 0.6)
          dummy.rotation.set(t * d.k, t * 0.5, 0); dummy.updateMatrix(); shards.setMatrixAt(i, dummy.matrix)
        })
        shards.instanceMatrix.needsUpdate = true
        canvas.style.opacity = String(narrow ? (idx === 0 ? 0.75 : 0.35) : idx === 0 ? 1 : 0.55)
        renderer.render(scene, camera)
      }
      const run = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame) }
      document.addEventListener('visibilitychange', run); run()
      canvas.dataset.ready = 'true'

      stop = () => {
        cancelAnimationFrame(raf); ro.disconnect()
        document.removeEventListener('visibilitychange', run)
        removeEventListener('resize', resize); removeEventListener('scroll', onScroll); removeEventListener('pointermove', onMove)
        scene.traverse((o) => { o.geometry?.dispose?.() })
        ;[chrome, dark, signal, lineMat].forEach((m) => m.dispose())
        scene.environment?.dispose(); pmrem.dispose(); renderer.dispose()
      }
    })().catch(() => onFail?.())
    return () => { dead = true; stop() }
  }, [level, onFail])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}
