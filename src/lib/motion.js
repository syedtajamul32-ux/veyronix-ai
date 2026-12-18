import { useEffect, useState } from 'react'

// 0 = no motion (reduced-motion or weak device), 1 = light (touch / narrow), 2 = full 3D.
// Starts at 0 so server HTML and the first client render match.
export function useMotionLevel() {
  const [level, setLevel] = useState(0)
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const small = matchMedia('(max-width: 900px), (pointer: coarse)')
    const update = () => {
      const weak = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2 || navigator.connection?.saveData
      setLevel(reduce.matches || weak ? 0 : small.matches ? 1 : 2)
    }
    update()
    reduce.addEventListener('change', update)
    small.addEventListener('change', update)
    return () => { reduce.removeEventListener('change', update); small.removeEventListener('change', update) }
  }, [])
  return level
}

// Pointer tilt. Writes CSS variables directly, so React does not re-render.
export const tiltHandlers = {
  onPointerMove(e) {
    if (e.pointerType !== 'mouse') return
    const el = e.currentTarget, r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 6}deg`)
    el.style.setProperty('--ty', '-6px')
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  },
  onPointerLeave(e) {
    for (const p of ['--rx', '--ry', '--ty']) e.currentTarget.style.removeProperty(p)
  },
}
