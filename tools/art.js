// Not shipped. Renders the cover images: vite dev server + playwright screenshots.
import * as T from 'three'
import { RoundedBoxGeometry as RB } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { buildChair, buildSet, studioEnv } from '../src/lib/chair3d.js'

const q = new URLSearchParams(location.search), scene_ = q.get('s') || 'chair', W = +q.get('w') || 1600, H = +q.get('h') || 900
const cv = document.getElementById('c')
const r = new T.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true })
r.setPixelRatio(1); r.setSize(W, H); r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = scene_ === 'chair' ? 1.15 : 1.5
const sc = new T.Scene(); sc.environment = studioEnv(T, r)
const cam = new T.PerspectiveCamera(32, W / H, 0.1, 100)
const key = new T.DirectionalLight('#fff4e0', scene_ === 'chair' ? 2.2 : 2.6); key.position.set(3, 5, 4); sc.add(key)
const bg = (a, b) => { const c = document.createElement('canvas'); c.width = 4; c.height = 256; const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, a); gr.addColorStop(1, b); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; sc.background = t }
const chrome = new T.MeshPhysicalMaterial({ color: '#eeeeea', metalness: 1, roughness: 0.1, clearcoat: 1 })
const gold = new T.MeshPhysicalMaterial({ color: '#c79a4b', metalness: 1, roughness: 0.22 })
const ivory = new T.MeshPhysicalMaterial({ color: '#f7f3e8', roughness: 0.5, clearcoat: 0.3 })
const ink = new T.MeshStandardMaterial({ color: '#13120e', roughness: 0.45 })
const blue = new T.MeshPhysicalMaterial({ color: '#2433ff', roughness: 0.3, clearcoat: 1 })
const cyan = new T.MeshPhysicalMaterial({ color: '#00a3c4', roughness: 0.3, clearcoat: 1 })
const M = (g, m, x = 0, y = 0, z = 0, p = sc) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o }

if (scene_ === 'chair') {
  bg('#2a2420', '#14110f'); cam.position.set(1.9, 1.55, 4.3); cam.lookAt(0.1, 1.1, 0); cam.setViewOffset(W, H, -W * 0.02, 0, W, H)
  const warm = new T.PointLight('#ffb86b', 18, 12); warm.position.set(-2.5, 2.6, 2); sc.add(warm)
  sc.add(buildSet(T)); const c = buildChair(T, RB); c.rotation.y = -0.55; sc.add(c)
}
if (scene_ === 'websites') {
  bg('#efe9da', '#d8d1bd'); cam.position.set(0, 0.4, 9); cam.lookAt(0, 0, 0)
  const win = (x, y, z, ry, w, h, accent) => {
    const g = new T.Group(); g.position.set(x, y, z); g.rotation.set(0.1, ry, 0.03 * -ry); sc.add(g)
    M(new RB(w, h, 0.12, 6, 0.06), chrome, 0, 0, 0, g); M(new RB(w - 0.16, h - 0.5, 0.05, 4, 0.02), ivory, 0, -0.17, 0.06, g)
    for (let i = 0; i < 3; i++) M(new T.SphereGeometry(0.06, 16, 12), i ? ink : accent, -w / 2 + 0.28 + i * 0.2, h / 2 - 0.2, 0.09, g)
    M(new RB(w * 0.5, 0.34, 0.06, 4, 0.02), accent, -w * 0.18, 0.35, 0.12, g)
    M(new RB(w * 0.62, 0.1, 0.04, 2, 0.015), ink, -w * 0.12, -0.05, 0.12, g); M(new RB(w * 0.45, 0.1, 0.04, 2, 0.015), ink, -w * 0.2, -0.3, 0.12, g)
    M(new RB(w * 0.22, 0.5, 0.05, 4, 0.02), gold, w * 0.3, 0.15, 0.12, g)
  }
  win(-2.3, 0.5, -0.8, 0.5, 4, 2.6, blue); win(1.6, -0.25, 0.6, -0.42, 4.2, 2.7, cyan); win(3.6, 1.7, -2.5, -0.5, 3, 2, blue)
  const o = M(new T.IcosahedronGeometry(0.5, 4), chrome, -4.4, -1.6, 0.8); o.scale.setScalar(1)
}
if (scene_ === 'ai') {
  bg('#e4e8f2', '#d2d6e4'); cam.position.set(0, 0.2, 9.5); cam.lookAt(0, 0, 0)
  const bub = (x, y, z, w, h, m, ry) => { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry; sc.add(g); M(new RB(w, h, 0.5, 8, 0.24), m, 0, 0, 0, g); M(new T.ConeGeometry(0.2, 0.4, 4), m, x < 0 ? -w / 2 + 0.5 : w / 2 - 0.5, -h / 2 - 0.12, 0, g).rotation.x = Math.PI
    for (let i = 0; i < 3; i++) M(new T.SphereGeometry(0.09, 20, 14), m === ivory ? ink : ivory, -0.28 + i * 0.28, 0, 0.26, g) }
  bub(-2.4, 0.9, 0, 3.2, 1.5, ivory, 0.35); bub(2.3, -0.5, 0.5, 3.6, 1.6, blue, -0.35); bub(-1, -2.1, -1.5, 2.4, 1.1, cyan, 0.2)
  M(new T.IcosahedronGeometry(0.75, 5), chrome, 4, 2.3, -1); M(new T.TorusGeometry(0.55, 0.12, 32, 96), gold, -4.6, -1.2, 0.5).rotation.set(1, 0.4, 0)
}
if (scene_ === 'automation') {
  bg('#ece6d6', '#d6cfba'); cam.position.set(0, 1.2, 10); cam.lookAt(0, 0, 0)
  const nodes = [[-4.2, 0.6, 0, blue], [-1.6, 1.8, 0.6, chrome], [1.2, 0.2, -0.4, gold], [3.8, 1.5, 0.4, cyan], [-0.4, -1.6, 0.6, chrome], [2.4, -1.9, 0, blue]]
  nodes.forEach(([x, y, z, m], i) => { const g = i % 2 ? new T.SphereGeometry(0.62, 48, 32) : new RB(1.1, 1.1, 1.1, 6, 0.25); const o = M(g, m, x, y, z); o.rotation.set(0.3, 0.5, 0) })
  const link = (a, b) => { const A = new T.Vector3(...nodes[a].slice(0, 3)), B = new T.Vector3(...nodes[b].slice(0, 3)), mid = A.clone().lerp(B, 0.5); mid.z += 0.8
    M(new T.TubeGeometry(new T.QuadraticBezierCurve3(A, mid, B), 40, 0.05, 10), ink) }
  ;[[0, 1], [1, 2], [2, 3], [0, 4], [4, 2], [2, 5], [5, 3]].forEach(([a, b]) => link(a, b))
}
if (scene_ === 'pipeline') {
  bg('#efe9da', '#d8d1bd'); cam.position.set(1.3, 2.2, 12); cam.lookAt(1.3, -0.1, 0)
  const cols = [['#2433ff', 3], ['#00a3c4', 2], ['#c79a4b', 4], ['#13120e', 1]]
  cols.forEach(([c, n], i) => { const x = -3.3 + i * 2.2; M(new RB(1.9, 4.4, 0.2, 4, 0.08), chrome, x, 0, -0.2); M(new RB(1.5, 0.22, 0.1, 2, 0.04), new T.MeshPhysicalMaterial({ color: c, roughness: 0.3, clearcoat: 1 }), x, 1.9, -0.05)
    for (let k = 0; k < n; k++) M(new RB(1.5, 0.7, 0.3, 4, 0.1), ivory, x, 1.1 - k * 0.9, 0.1 + k * 0.02).rotation.set(0, 0, (k % 2 ? 1 : -1) * 0.02) })
  sc.rotation.y = -0.32
  M(new T.IcosahedronGeometry(0.5, 4), gold, 4.6, 2.2, 0.6)
}
if (scene_ === 'og') { bg('#efe9da', '#d8d1bd'); cam.position.set(0, 0, 8) }

r.render(sc, cam); document.title = 'done'
