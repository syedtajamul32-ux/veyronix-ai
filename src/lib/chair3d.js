/* Procedural salon chair and a small studio, built with three.js.
   Used by the live Salon demo and by the tool that renders the cover images.
   `T` is the three namespace, `RB` is RoundedBoxGeometry. */
export const UPHOLSTERY = {
  oxblood: { name: 'Oxblood', color: '#5a1620' },
  bone: { name: 'Bone', color: '#d9cfbd' },
  forest: { name: 'Forest', color: '#1f3a2f' },
  ink: { name: 'Ink', color: '#16161a' },
}

export function studioEnv(T, renderer, warm = 0) {
  const pmrem = new T.PMREMGenerator(renderer)
  const studio = new T.Scene()
  const dome = new T.Mesh(new T.SphereGeometry(20, 32, 16), new T.MeshBasicMaterial({ side: T.BackSide, vertexColors: true }))
  const pos = dome.geometry.attributes.position, cols = []
  for (let i = 0; i < pos.count; i++) { const v = (pos.getY(i) / 20 + 1) / 2; cols.push(0.22 + 0.5 * v + warm * 0.05, 0.2 + 0.46 * v, 0.18 + 0.4 * v) }
  dome.geometry.setAttribute('color', new T.Float32BufferAttribute(cols, 3)); studio.add(dome)
  const strip = (w, h, x, y, z, c) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c, c * 0.97, c * 0.92), side: T.DoubleSide, toneMapped: false })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m) }
  strip(14, 2.4, 0, 12, 4, 9); strip(2.5, 14, -13, 2, 3, 8); strip(2.5, 14, 13, 0, -3, 5); strip(10, 1.5, 0, -9, 8, 3); strip(8, 3, 0, 4, -14, 4)
  const env = pmrem.fromScene(studio, 0.03).texture
  pmrem.dispose()
  return env
}

function shadowTexture(T) {
  const c = document.createElement('canvas'); c.width = c.height = 256
  const g = c.getContext('2d'), r = g.createRadialGradient(128, 128, 10, 128, 128, 128)
  r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(0.55, 'rgba(0,0,0,.2)'); r.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = r; g.fillRect(0, 0, 256, 256)
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t
}

export function buildChair(T, RB, upholstery = 'oxblood') {
  const chair = new T.Group()
  const leather = new T.MeshPhysicalMaterial({ color: UPHOLSTERY[upholstery].color, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.35, envMapIntensity: 0.7 })
  const chrome = new T.MeshPhysicalMaterial({ color: '#f1f1ee', metalness: 1, roughness: 0.08, clearcoat: 1, envMapIntensity: 1.5 })
  const gold = new T.MeshPhysicalMaterial({ color: '#c79a4b', metalness: 1, roughness: 0.2, envMapIntensity: 1.3 })
  const dark = new T.MeshStandardMaterial({ color: '#0f0f12', roughness: 0.5, metalness: 0.3 })
  const add = (g, m, x, y, z, parent = chair) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); parent.add(o); return o }

  // Base: stepped disc, collar, pole
  add(new T.CylinderGeometry(0.46, 0.5, 0.05, 64), dark, 0, 0.025, 0)
  add(new T.CylinderGeometry(0.4, 0.44, 0.06, 64), chrome, 0, 0.08, 0)
  const ring = add(new T.TorusGeometry(0.42, 0.012, 16, 96), gold, 0, 0.115, 0); ring.rotation.x = Math.PI / 2
  add(new T.CylinderGeometry(0.1, 0.14, 0.14, 48), chrome, 0, 0.19, 0)
  add(new T.CylinderGeometry(0.055, 0.055, 0.34, 32), chrome, 0, 0.4, 0)
  add(new T.CylinderGeometry(0.09, 0.07, 0.08, 40), chrome, 0, 0.6, 0)

  // Footrest: curved plate on two struts
  const foot = add(new T.TorusGeometry(0.36, 0.035, 16, 64, Math.PI * 0.85), chrome, 0, 0.22, 0.02)
  foot.rotation.set(Math.PI / 2, 0, -Math.PI * 0.075 + Math.PI * 0.5 - Math.PI * 0.5 + Math.PI * 0.075 + Math.PI * 0.0)
  foot.rotation.z = Math.PI * 0.5 - Math.PI * 0.425
  for (const s of [-1, 1]) { const st = add(new T.CylinderGeometry(0.015, 0.015, 0.36, 12), chrome, s * 0.1, 0.22, 0.18); st.rotation.x = Math.PI / 2; st.rotation.z = s * 0.2 }

  // Seat
  const seat = new T.Group(); seat.position.y = 0.72; chair.add(seat)
  add(new RB(0.84, 0.07, 0.8, 6, 0.03), chrome, 0, -0.1, 0, seat)
  add(new RB(0.8, 0.2, 0.76, 8, 0.09), leather, 0, 0, 0.02, seat)
  for (const x of [-0.2, 0, 0.2]) add(new RB(0.012, 0.012, 0.6, 2, 0.005), dark, x, 0.102, 0.04, seat)

  // Backrest, channel-quilted, with headrest
  const back = new T.Group(); back.position.set(0, 0.98, -0.37); back.rotation.x = -0.1; chair.add(back)
  add(new RB(0.78, 1.02, 0.17, 8, 0.07), leather, 0, 0.1, 0, back)
  for (const x of [-0.26, -0.087, 0.087, 0.26]) add(new RB(0.012, 0.8, 0.012, 2, 0.005), dark, x, 0.1, 0.088, back)
  add(new RB(0.36, 0.2, 0.15, 8, 0.06), leather, 0, 0.78, 0.01, back)
  add(new T.CylinderGeometry(0.014, 0.014, 0.12, 12), chrome, -0.09, 0.67, -0.02, back)
  add(new T.CylinderGeometry(0.014, 0.014, 0.12, 12), chrome, 0.09, 0.67, -0.02, back)
  add(new RB(0.3, 0.05, 0.06, 4, 0.02), chrome, 0, 0.12, -0.115, back)

  // Armrests: leather pad on a chrome post, sitting on a chrome rail
  for (const s of [-1, 1]) {
    const x = s * 0.47
    add(new RB(0.11, 0.075, 0.62, 6, 0.032), leather, x, 1.1, -0.04)
    add(new T.CylinderGeometry(0.02, 0.02, 0.34, 16), chrome, x, 0.92, 0.12)
    add(new T.CylinderGeometry(0.02, 0.02, 0.34, 16), chrome, x, 0.92, -0.18)
    const rail = add(new T.CylinderGeometry(0.018, 0.018, 0.5, 16), chrome, x, 0.78, -0.03); rail.rotation.x = Math.PI / 2
  }
  chair.traverse((o) => { if (o.isMesh) o.castShadow = o.receiveShadow = false })
  chair.userData.setUpholstery = (k) => leather.color.set(UPHOLSTERY[k].color)
  return chair
}

// Round gold-framed mirror, a floor shadow and a plinth; the chair stands on it.
export function buildSet(T) {
  const set = new T.Group()
  const gold = new T.MeshPhysicalMaterial({ color: '#c79a4b', metalness: 1, roughness: 0.22, envMapIntensity: 1.3 })
  const glass = new T.MeshPhysicalMaterial({ color: '#8d939c', metalness: 1, roughness: 0.03, envMapIntensity: 1.6 })
  const mirror = new T.Group(); mirror.position.set(0, 1.55, -1.25); set.add(mirror)
  const disc = new T.Mesh(new T.CylinderGeometry(0.98, 0.98, 0.03, 96), glass); disc.rotation.x = Math.PI / 2; mirror.add(disc)
  mirror.add(new T.Mesh(new T.TorusGeometry(1, 0.04, 20, 128), gold))
  const sh = new T.Mesh(new T.PlaneGeometry(2.6, 2.6), new T.MeshBasicMaterial({ map: shadowTexture(T), transparent: true, depthWrite: false }))
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.002; set.add(sh)
  return set
}
