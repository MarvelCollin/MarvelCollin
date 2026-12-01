import { deflateSync } from 'node:zlib'
let data = {}

const F3 = { w: 3, h: 5, g: {
  A: '.#./#.#/###/#.#/#.#', B: '##./#.#/##./#.#/##.', C: '.##/#../#../#../.##', D: '##./#.#/#.#/#.#/##.',
  E: '###/#../##./#../###', F: '###/#../##./#../#..', G: '.##/#../#.#/#.#/.##', H: '#.#/#.#/###/#.#/#.#',
  I: '###/.#./.#./.#./###', J: '..#/..#/..#/#.#/.#.', K: '#.#/#.#/##./#.#/#.#', L: '#../#../#../#../###',
  M: '#.#/###/###/#.#/#.#', N: '##./#.#/#.#/#.#/#.#', O: '.#./#.#/#.#/#.#/.#.', P: '##./#.#/##./#../#..',
  Q: '.#./#.#/#.#/###/.##', R: '##./#.#/##./#.#/#.#', S: '.##/#../.#./..#/##.', T: '###/.#./.#./.#./.#.',
  U: '#.#/#.#/#.#/#.#/###', V: '#.#/#.#/#.#/#.#/.#.', W: '#.#/#.#/###/###/#.#', X: '#.#/#.#/.#./#.#/#.#',
  Y: '#.#/#.#/.#./.#./.#.', Z: '###/..#/.#./#../###',
  0: '###/#.#/#.#/#.#/###', 1: '.#./##./.#./.#./###', 2: '##./..#/.#./#../###', 3: '##./..#/.#./..#/##.',
  4: '#.#/#.#/###/..#/..#', 5: '###/#../##./..#/##.', 6: '.##/#../###/#.#/###', 7: '###/..#/.#./.#./.#.',
  8: '###/#.#/###/#.#/###', 9: '###/#.#/###/..#/##.',
  '.': '.../.../.../.../.#.', ',': '.../.../.../.#./#..', "'": '.#./.#./.../.../...', ':': '.../.#./.../.#./...',
  '/': '..#/..#/.#./#../#..', '-': '.../.../###/.../...', '+': '.../.#./###/.#./...', '!': '.#./.#./.#./.../.#.',
  '?': '##./..#/.#./.../.#.', '&': '.#./#.#/.#./#.#/.##', '(': '.#./#../#../#../.#.', ')': '.#./..#/..#/..#/.#.',
  '·': '.../.../.#./.../...', '>': '#../.#./..#/.#./#..', '<': '..#/.#./#../.#./..#', '_': '.../.../.../.../###',
  '#': '#.#/###/#.#/###/#.#', '%': '#.#/..#/.#./#../#.#', '*': '.../#.#/.#./#.#/...', ' ': '.../.../.../.../...',
} }

const F5 = { w: 5, h: 7, g: {
  A: '.###./#...#/#...#/#####/#...#/#...#/#...#', B: '####./#...#/#...#/####./#...#/#...#/####.',
  C: '.###./#...#/#..../#..../#..../#...#/.###.', D: '####./#...#/#...#/#...#/#...#/#...#/####.',
  E: '#####/#..../#..../####./#..../#..../#####', F: '#####/#..../#..../####./#..../#..../#....',
  G: '.###./#...#/#..../#.###/#...#/#...#/.####', H: '#...#/#...#/#...#/#####/#...#/#...#/#...#',
  I: '.###./..#../..#../..#../..#../..#../.###.', J: '..###/...#./...#./...#./...#./#..#./.##..',
  K: '#...#/#..#./#.#../##.../#.#../#..#./#...#', L: '#..../#..../#..../#..../#..../#..../#####',
  M: '#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#', N: '#...#/##..#/#.#.#/#..##/#...#/#...#/#...#',
  O: '.###./#...#/#...#/#...#/#...#/#...#/.###.', P: '####./#...#/#...#/####./#..../#..../#....',
  Q: '.###./#...#/#...#/#...#/#.#.#/#..#./.##.#', R: '####./#...#/#...#/####./#.#../#..#./#...#',
  S: '.####/#..../#..../.###./....#/....#/####.', T: '#####/..#../..#../..#../..#../..#../..#..',
  U: '#...#/#...#/#...#/#...#/#...#/#...#/.###.', V: '#...#/#...#/#...#/#...#/#...#/.#.#./..#..',
  W: '#...#/#...#/#...#/#.#.#/#.#.#/#.#.#/.#.#.', X: '#...#/#...#/.#.#./..#../.#.#./#...#/#...#',
  Y: '#...#/#...#/.#.#./..#../..#../..#../..#..', Z: '#####/....#/...#./..#../.#.../#..../#####',
  0: '.###./#...#/#..##/#.#.#/##..#/#...#/.###.', 1: '..#../.##../..#../..#../..#../..#../.###.',
  2: '.###./#...#/....#/...#./..#../.#.../#####', 3: '####./....#/....#/.###./....#/....#/####.',
  4: '...#./..##./.#.#./#..#./#####/...#./...#.', 5: '#####/#..../####./....#/....#/#...#/.###.',
  6: '.###./#..../#..../####./#...#/#...#/.###.', 7: '#####/....#/...#./..#../.#.../.#.../.#...',
  8: '.###./#...#/#...#/.###./#...#/#...#/.###.', 9: '.###./#...#/#...#/.####/....#/....#/.###.',
  ' ': '...../...../...../...../...../...../.....', '-': '...../...../...../#####/...../...../.....',
  '+': '...../..#../..#../#####/..#../..#../.....', '.': '...../...../...../...../...../...../..#..',
  '!': '..#../..#../..#../..#../..#../...../..#..', '?': '.###./#...#/....#/...#./..#../...../..#..',
  ':': '...../..#../...../...../...../..#../.....', '/': '....#/....#/...#./..#../.#.../#..../#....',
} }

const B4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]
const dith = (x, y, f) => (B4[((y % 4) + 4) % 4][((x % 4) + 4) % 4] + 0.5) / 16 < f

function rng(seed) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

class Layer {
  constructor() { this.rows = new Map() }
  set(x, y, c) {
    let r = this.rows.get(y)
    if (!r) this.rows.set(y, (r = new Map()))
    if (c) r.set(x, c)
    else r.delete(x)
    return this
  }
  get(x, y) { return this.rows.get(y)?.get(x) }
  rect(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, typeof c === 'function' ? c(x + i, y + j) : c)
    return this
  }
  frame(x, y, w, h, c) {
    this.rect(x, y, w, 1, c).rect(x, y + h - 1, w, 1, c).rect(x, y, 1, h, c).rect(x + w - 1, y, 1, h, c)
    return this
  }
  sprite(x, y, art, pal, s = 1) {
    art.forEach((row, j) => [...row].forEach((ch, i) => { if (pal[ch]) this.rect(x + i * s, y + j * s, s, s, pal[ch]) }))
    return this
  }
  line(x0, y0, x1, y1, c) {
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1
    let e = dx + dy
    for (;;) {
      this.set(x0, y0, c)
      if (x0 === x1 && y0 === y1) break
      const e2 = 2 * e
      if (e2 >= dy) { e += dy; x0 += sx }
      if (e2 <= dx) { e += dx; y0 += sy }
    }
    return this
  }
  disc(cx, cy, r, c) {
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + r * 0.6) this.set(cx + x, cy + y, typeof c === 'function' ? c(x, y) : c)
    return this
  }
  text(str, x, y, c, f = F3, s = 1) {
    let cx = x
    for (const ch of str) {
      const g = f.g[ch] ?? f.g['?']
      g.split('/').forEach((row, j) => [...row].forEach((b, i) => { if (b === '#') this.rect(cx + i * s, y + j * s, s, s, c) }))
      cx += (f.w + 1) * s
    }
    return this
  }
  svg(attrs = '') {
    const runs = []
    for (const [y, r] of this.rows) {
      const xs = [...r.keys()].sort((a, b) => a - b)
      let start = null, prev = null, col = null
      for (const x of xs) {
        const c = r.get(x)
        if (start !== null && x === prev + 1 && c === col) { prev = x; continue }
        if (start !== null) runs.push({ x: start, y, w: prev - start + 1, c: col })
        start = x; prev = x; col = c
      }
      if (start !== null) runs.push({ x: start, y, w: prev - start + 1, c: col })
    }
    runs.sort((a, b) => a.y - b.y || a.x - b.x)
    const open = new Map(), rects = []
    for (const r of runs) {
      const k = `${r.x},${r.w},${r.c}`
      const o = open.get(k)
      if (o && o.y + o.h === r.y) o.h++
      else { const n = { ...r, h: 1 }; open.set(k, n); rects.push(n) }
    }
    const byColor = new Map()
    for (const r of rects) {
      if (!byColor.has(r.c)) byColor.set(r.c, [])
      byColor.get(r.c).push(`M${r.x} ${r.y}h${r.w}v${r.h}h-${r.w}z`)
    }
    const paths = [...byColor].map(([c, d]) => `<path fill="${c}" d="${d.join('')}"/>`).join('')
    const out = `<g${attrs ? ' ' + attrs : ''}>${paths}</g>`
    if (!attrs) STATIC.set(out, this)
    return out
  }
}

const tw = (s, f = F3, k = 1) => s.length * (f.w + 1) * k - k
const L = () => new Layer()

const STATIC = new Map()

const CRC = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function crc32(buf) {
  let c = 0xffffffff
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

function encodePng(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h)
  for (let y = 0; y < h; y++) rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4)
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr.set([8, 6, 0, 0, 0], 8)
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))])
}

function parseColor(c) {
  let h = c.slice(1)
  if (h.length <= 4) h = [...h].map(ch => ch + ch).join('')
  const n = parseInt(h.slice(0, 6), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, h.length === 8 ? parseInt(h.slice(6, 8), 16) : 255]
}

function rasterize(layers, W, H) {
  const px = new Uint8ClampedArray(W * H * 4)
  let minX = W, minY = H, maxX = -1, maxY = -1
  for (const layer of layers) for (const [y, row] of layer.rows) {
    if (y < 0 || y >= H) continue
    for (const [x, c] of row) {
      if (x < 0 || x >= W) continue
      const [r, g, b, a] = parseColor(c)
      if (!a) continue
      const i = (y * W + x) * 4, sa = a / 255, da = px[i + 3] / 255, oa = sa + da * (1 - sa)
      px[i] = (r * sa + px[i] * da * (1 - sa)) / oa
      px[i + 1] = (g * sa + px[i + 1] * da * (1 - sa)) / oa
      px[i + 2] = (b * sa + px[i + 2] * da * (1 - sa)) / oa
      px[i + 3] = oa * 255
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }
  if (maxX < 0) return ''
  const w = maxX - minX + 1, h = maxY - minY + 1
  const crop = Buffer.alloc(w * h * 4)
  for (let y = 0; y < h; y++) crop.set(px.subarray(((minY + y) * W + minX) * 4, ((minY + y) * W + minX + w) * 4), y * w * 4)
  return `<image x="${minX}" y="${minY}" width="${w}" height="${h}" style="image-rendering:crisp-edges;image-rendering:pixelated" href="data:image/png;base64,${encodePng(w, h, crop).toString('base64')}"/>`
}

function compose(parts, W, H) {
  const out = []
  let run = []
  const flush = () => { if (run.length) out.push(rasterize(run, W, H)); run = [] }
  for (const part of parts) {
    const layer = STATIC.get(part)
    if (layer) run.push(layer)
    else { flush(); out.push(part) }
  }
  flush()
  return out.join('')
}

function bloom(layer, color, radius = 2) {
  const glow = L()
  const near = [[1, '66'], [2, '2a']]
  for (const [y, row] of layer.rows) for (const x of row.keys()) {
    for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
      const d = Math.max(Math.abs(dx), Math.abs(dy))
      if (!d || layer.get(x + dx, y + dy)) continue
      const alpha = near.find(([r]) => r === d)?.[1]
      const prev = glow.get(x + dx, y + dy)
      if (alpha && (!prev || prev.slice(7) < alpha)) glow.set(x + dx, y + dy, color + alpha)
    }
  }
  return glow
}


const TICK = 1 / 16

function quantizeCss(css, T = TICK) {
  const snap = (v, g) => Math.round(v / g) * g
  const num = v => +v.toFixed(4)
  const uses = new Map()
  const note = (name, dur, n) => {
    if (!uses.has(name)) uses.set(name, { durs: new Set(), whole: false, stepped: false })
    const u = uses.get(name)
    u.durs.add(num(dur))
    if (n > 1) u.whole = true
    if (n > 0) u.stepped = true
  }
  css = css.replace(/animation:([^;}]+)/g, (m, value) => {
    if (/^\s*none/.test(value)) return m
    const list = value.split(',').map(item => {
      const toks = item.trim().split(/\s+/)
      const timeIdx = toks.map((t, i) => (/^-?[\d.]+s$/.test(t) ? i : -1)).filter(i => i >= 0)
      if (!timeIdx.length) return item.trim()
      let dur = parseFloat(toks[timeIdx[0]])
      const stepsTok = toks.find(t => /^steps\(\d+\)$/.test(t))
      const n = stepsTok ? parseInt(stepsTok.slice(6), 10) : 0
      dur = n > 1 ? Math.max(T, snap(dur / n, T)) * n : Math.max(2 * T, snap(dur, 2 * T))
      toks[timeIdx[0]] = `${num(dur)}s`
      if (timeIdx[1] !== undefined) toks[timeIdx[1]] = `${num(snap(parseFloat(toks[timeIdx[1]]), T))}s`
      note(toks[0], dur, n)
      return toks.join(' ')
    })
    return `animation:${list.join(',')}`
  })
  css = css.replace(/animation-delay:(-?[\d.]+)s/g, (m, v) => `animation-delay:${num(snap(parseFloat(v), T))}s`)
  css = css.replace(/@keyframes ([\w-]+)\{((?:[^{}]*\{[^{}]*\})*)\}/g, (m, name, inner) => {
    const use = uses.get(name)
    if (!use || use.durs.size !== 1 || use.whole) return m
    const D = [...use.durs][0]
    const frames = []
    for (const f of inner.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
      const body = f[2]
      for (const sel of f[1].split(',')) {
        const s = sel.trim()
        const p = s === 'from' ? 0 : s === 'to' ? 100 : parseFloat(s)
        frames.push({ p, body })
      }
    }
    frames.sort((a, b) => a.p - b.p)
    let prev = -1
    for (const f of frames) {
      let t = snap((f.p / 100) * D, T)
      if (t <= prev && f.p > 0) t = prev + T
      if (t > D) t = D
      f.t = t
      prev = t
    }
    const strip = b => b.replace(/;?animation-timing-function:[^;}]+/g, '')
    for (let i = 0; i < frames.length; i++) {
      const f = frames[i], next = frames[i + 1]
      if (!next) continue
      const N = Math.max(1, Math.round((next.t - f.t) / T))
      const stepMatch = f.body.match(/animation-timing-function:steps\((\d+)\)/)
      const differs = strip(f.body) !== strip(next.body)
      if (stepMatch) {
        const k = parseInt(stepMatch[1], 10)
        const divisors = Array.from({ length: N }, (_, j) => j + 1).filter(d => N % d === 0)
        const best = divisors.reduce((a, b) => (Math.abs(b - k) < Math.abs(a - k) ? b : a), 1)
        f.body = f.body.replace(/animation-timing-function:steps\(\d+\)/, `animation-timing-function:steps(${best})`)
      } else if (differs && !use.stepped) {
        f.body = `${strip(f.body)};animation-timing-function:steps(${N})`
      }
    }
    return `@keyframes ${name}{${frames.map(f => `${num((f.t / D) * 100)}%{${f.body}}`).join('')}}`
  })
  return css
}

function doc(w, h, scale, title, defs, css, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" role="img" aria-label="${title}"><title>${title}</title><defs>${defs}</defs><style>${quantizeCss(css)}
@media (prefers-reduced-motion: reduce){*{animation:none!important}}</style>${body}</svg>\n`
}

const C = {
  ink: '#0c0a22', text: '#f4ecff', dim: '#a597cf', mute: '#6f63a0', amber: '#ffb347', gold: '#ffd166',
  pink: '#ff5fa2', pinkCore: '#ffd3e7', pinkOff: '#4a2346', teal: '#47f0d8', tealOff: '#1f4b52',
  green: '#6dff8a', red: '#ff4d5e', blue: '#5ab8ff',
  wall: '#34284f', wallDark: '#281f40', wallLight: '#45366a',
  slab: '#4b3d6b', slabTop: '#6e5d94', slabBot: '#251d3b',
  metal: '#5b5f7a', metalDark: '#363950', metalLight: '#8a8fb0',
  wood: '#9a6644', woodDark: '#6e452e', woodLight: '#bb8357',
}

const PALETTES = {
  night: {
    sky: [[0, '#0c0a22'], [22, '#120f35'], [42, '#1a1549'], [60, '#231a5a'], [76, '#2e1f66'], [90, '#3b2474']],
    skyRain: [[0, '#0d0e1b'], [22, '#121424'], [42, '#181b2e'], [60, '#1e2238'], [76, '#252942'], [90, '#2d314c']],
    halo: '#2f2a78', far: '#211a54', near: '#171240', nearTop: '#221a52', side: '#120e2c', sideTop: '#211a4d',
    win: [[0.1, '#c98a45'], [0.14, '#4fb5b0']], blink: 0.16, sideWin: [['#e3a24f', '#b97b3a'], ['#58c6bd', '#3e9690'], ['#1d1842', '#1d1842']],
    cloud: { l: '#3a3186', b: '#2a2368', d: '#211b55' }, ceiling: ['#1b1d2e', '#23263a'], rain: '#7f8bc9',
    view: ['#1a1650', '#2b1f62', '#0f0b2c'], viewWin: ['#d99a4c', '#4fb5b0'], lamp: true,
  },
  dusk: {
    sky: [[0, '#2a2160'], [22, '#46307c'], [42, '#74408c'], [60, '#b0567f'], [76, '#e07c68'], [90, '#f4ab68']],
    skyRain: [[0, '#2a2538'], [22, '#352d45'], [42, '#423552'], [60, '#553f5c'], [76, '#694a64'], [90, '#7d566c']],
    halo: '#f0a070', far: '#5a3a74', near: '#3a2756', nearTop: '#4a3266', side: '#2a1d44', sideTop: '#3a2a5a',
    win: [[0.08, '#f0b060'], [0.1, '#6fd0c8']], blink: 0.12, sideWin: [['#f0b060', '#c98a45'], ['#6fd0c8', '#4fb5b0'], ['#33264f', '#33264f']],
    cloud: { l: '#ffb38a', b: '#c86a86', d: '#8a4a7a' }, ceiling: ['#3b3048', '#4a3d58'], rain: '#c9a6c8',
    view: ['#b0567f', '#e07c68', '#3a2756'], viewWin: ['#f0b060', '#6fd0c8'], lamp: true,
  },
  day: {
    sky: [[0, '#3f8fdc'], [22, '#55a1e5'], [42, '#6db3ee'], [60, '#88c4f2'], [76, '#a4d4f5'], [90, '#c0e2f7']],
    skyRain: [[0, '#5a6678'], [22, '#677386'], [42, '#748093'], [60, '#828ca0'], [76, '#9099ab'], [90, '#9ea6b6']],
    halo: '#cfe8fb', far: '#8ea4cc', near: '#6c7eac', nearTop: '#7e91bf', side: '#4b5683', sideTop: '#5c6896',
    win: [[0.12, '#c4dbf5'], [0.14, '#e8f2fc']], blink: 0, sideWin: [['#a9c6ea', '#8fb0dc'], ['#d8e8f8', '#a9c6ea'], ['#3e4874', '#3e4874']],
    cloud: { l: '#ffffff', b: '#eef4fb', d: '#c9d9ee' }, ceiling: ['#7b8597', '#8a94a6'], rain: '#e6eef8',
    view: ['#88c4f2', '#a4d4f5', '#6c7eac'], viewWin: ['#c4dbf5', '#e8f2fc'], lamp: false,
  },
}

export function sceneAt(date = new Date()) {
  const h = (date.getUTCHours() + 7) % 24
  const phase = h >= 19 || h < 5 ? 'night' : h < 7 || h >= 17 ? 'dusk' : 'day'
  const key = new Date(date.getTime() + 7 * 3600e3).toISOString().slice(0, 13)
  let seed = 0
  for (const ch of key) seed = (seed * 31 + ch.charCodeAt(0)) | 0
  const jk = new Date(date.getTime() + 7 * 3600e3)
  const m = jk.getUTCMonth() + 1, d = jk.getUTCDate(), dow = jk.getUTCDay()
  const lunar = ['2027-02-06', '2028-01-26', '2029-02-13', '2030-02-03', '2031-01-23'].some(day => Math.abs(jk - new Date(`${day}T00:00:00Z`)) <= 3 * 864e5)
  const event = (m === 12 && d === 31 && h >= 18) || (m === 1 && d === 1) ? 'newyear'
    : m === 12 ? 'christmas'
    : m === 10 && d >= 24 ? 'halloween'
    : m === 2 && d >= 10 && d <= 14 ? 'valentine'
    : lunar ? 'lunar' : null
  return { phase, rain: rng(seed)() < 0.3, weekend: dow === 0 || dow === 6, event }
}

const CURSOR = [
  '...kk.....',
  '..kwwk....',
  '..kwwk....',
  '..kwwkkkk.',
  '..kwwkwwkk',
  'kkkwwwwwwk',
  'kwkwwwwwwk',
  'kwwwwwwwwk',
  '.kwwwwwwwk',
  '..kwwwwwk.',
  '..kkkkkkk.',
]

function pointer(x, y, cls, delay) {
  const hand = L().sprite(x, y, CURSOR, { k: '#120b22', w: '#ffffff' })
  const burst = L()
  for (const [dx, dy] of [[-2, -1], [-3, -1], [6, -1], [7, -1], [2, -3], [2, -4], [-1, -3], [5, -3]]) burst.set(x + 1 + dx, y + dy, '#ffd166')
  return {
    svg: `<g class="${cls}">${hand.svg()}</g>${burst.svg(`class="${cls}b"`)}`,
    css: `.${cls}{animation:${cls} 2.4s ${delay}s infinite}.${cls}b{opacity:0;animation:${cls}b 2.4s steps(1) ${delay}s infinite}
@keyframes ${cls}{0%{transform:translate(4px,4px);animation-timing-function:steps(4)}35%{transform:translate(0,0);animation-timing-function:steps(1)}45%{transform:translate(0,1px);animation-timing-function:steps(1)}55%{transform:translate(0,0)}85%{transform:translate(0,0);animation-timing-function:steps(4)}100%{transform:translate(4px,4px)}}
@keyframes ${cls}b{0%{opacity:0}45%{opacity:1}60%{opacity:0}}`,
  }
}

const ME_PAL = { h: '#24161a', s: '#e9b48f', S: '#c48a68', e: '#1a1020', b: '#3d7fb8', B: '#2b5d8a', p: '#2a2a44', k: '#151522', w: '#f4f0fa', W: '#c9c3e6', c: '#ff5f6d', C: '#ffd0d4', m: '#e8e0f4' }
const WALK_TOP = ['..hhhh.....', '.hhhhhh....', '.hhhhss....', '.hhhses....', '..hssss....', '...ss......', '..bbbb.....', '.bbbbbb....', '.bbbbbb....', '.bbbbbb....', '.Bbbbbb....', '.sbbbbb....', '..bbbb.....']
const LEGS_A = ['..pppp.....', '..pppp.....', '..p..pp....', '.pp...p....', '.p....p....', '.p.....p...', 'pp.....p...', 'p......p...', 'kk.....kk..']
const LEGS_B = ['..pppp.....', '..pppp.....', '...pp......', '...pp......', '...pp......', '...pp......', '...pp......', '...pp......', '..kkkk.....']
const flipRows = rows => rows.map(row => [...row.padEnd(11, '.')].reverse().join(''))

function walkerSvg(dir, y) {
  const f = dir === 'R' ? r => r : flipRows
  return L().sprite(0, y, f([...WALK_TOP, ...LEGS_A]), ME_PAL).svg('class="wa"') + L().sprite(0, y, f([...WALK_TOP, ...LEGS_B]), ME_PAL).svg('class="wb"')
}

function tower(scene = { phase: 'night', rain: false }) {
  const P = PALETTES[scene.phase]
  const wet = scene.rain
  const late = []
  const W = 240, H = 312
  const R = rng(11)
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1))
  const css = []
  const defs = []
  const body = []
  const g = L()

  const SKY = wet ? P.skyRain : P.sky
  const sky = (x, y) => {
    for (let k = 1; k < SKY.length; k++) {
      const b = SKY[k][0]
      if (y >= b - 2 && y <= b + 1) return dith(x, y, (y - b + 2.5) / 4) ? SKY[k][1] : SKY[k - 1][1]
    }
    let i = 0
    while (i + 1 < SKY.length && y >= SKY[i + 1][0]) i++
    return SKY[i][1]
  }
  g.rect(0, 0, W, 104, sky)

  const moon = { x: 204, y: 21, r: 8 }
  const orb = scene.phase === 'dusk' ? { x: 200, y: 72, r: 11 } : moon
  if (!wet) {
    for (let y = -16; y <= 16; y++) for (let x = -16; x <= 16; x++) {
      const d = Math.hypot(x, y)
      if (d > orb.r && d < orb.r + 5 && dith(x + orb.x, y + orb.y, (orb.r + 5 - d) / 9)) g.set(orb.x + x, orb.y + y, P.halo)
    }
  }

  const starOk = y => !wet && (scene.phase === 'night' || (scene.phase === 'dusk' && y < 24))
  const twinkle = [L(), L(), L()]
  for (let i = 0; i < 80; i++) {
    const x = ri(0, W - 1), y = ri(0, 74)
    if (Math.hypot(x - moon.x, y - moon.y) < 16) continue
    const roll = R()
    if (!starOk(y)) continue
    if (roll < 0.62) g.set(x, y, y > 50 ? '#5c54a8' : '#8f86cf')
    else if (roll < 0.9) twinkle[i % 3].set(x, y, '#fff4d6')
    else {
      const t = twinkle[i % 3]
      t.set(x, y, '#ffffff')
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) t.set(x + dx, y + dy, '#a99ee8')
    }
  }

  if (!wet && scene.phase === 'night') {
    g.disc(moon.x, moon.y, moon.r, (x, y) => ((x - 3) * (x - 3) + (y + 3) * (y + 3) > 90 ? '#d8c58e' : '#f6ecca'))
    for (const [x, y] of [[-3, -2], [-2, -2], [1, 3], [2, 3], [2, 2], [-4, 3], [3, -4]]) g.set(moon.x + x, moon.y + y, '#e3d4a4')
  }
  if (!wet && scene.phase === 'day') g.disc(orb.x, orb.y, orb.r, (x, y) => (x * x + y * y > (orb.r - 2) ** 2 ? '#ffe27a' : '#fff6c4'))
  if (!wet && scene.phase === 'dusk') g.disc(orb.x, orb.y, orb.r, (x, y) => (y > 2 ? '#ff9a5a' : y > -3 ? '#ffbe6a' : '#ffd98a'))

  const far = L()
  for (let x = 0; x < W;) {
    const w = ri(8, 18), top = ri(68, 84)
    far.rect(x, top, w, 104 - top, P.far)
    if (R() < 0.3) far.rect(x + ri(2, w - 3), top - ri(2, 5), 1, 5, P.far)
    x += w
  }
  const near = L()
  const winBlink = L()
  for (let x = -4; x < W;) {
    const w = ri(10, 22), top = ri(78, 92)
    near.rect(x, top, w, 104 - top, P.near)
    near.rect(x, top, w, 1, P.nearTop)
    for (let wy = top + 3; wy < 100; wy += 3) for (let wx = x + 2; wx < x + w - 2; wx += 3) {
      const r = R()
      const hit = P.win.find(([t]) => r < t)
      if (hit) near.set(wx, wy, hit[1])
      else if (r < P.blink) winBlink.set(wx, wy, '#ffcf7a')
    }
    x += w + ri(0, 3)
  }
  const side = L()
  const sideBuilding = (x0, w, top) => {
    side.rect(x0, top, w, 292 - top, P.side)
    side.rect(x0, top, w, 1, P.sideTop)
    for (let y = top + 4; y < 288; y += 5) for (let x = x0 + 1; x < x0 + w - 1; x += 3) {
      const r = R()
      const [a, b] = r < 0.18 ? P.sideWin[0] : r < 0.24 ? P.sideWin[1] : P.sideWin[2]
      side.set(x, y, a).set(x, y + 1, b)
    }
  }
  sideBuilding(0, 12, 64)
  sideBuilding(228, 12, 58)

  const cloudPal = wet ? { l: P.ceiling[1], b: P.ceiling[0], d: P.ceiling[0] } : P.cloud
  const cl1 = L().sprite(0, 0, [
    '...........llll...............',
    '........lllllllll....lll......',
    '.....llllbbbbbbbllllllllll....',
    '..lllbbbbbbbbbbbbbbbbbbbbbll..',
    'llbbbbbbbbbbbbbbbbbbbbbbbbbbbl',
    '.dddddddddddddddddddddddddddd.',
    '....ddddddd.....ddddddddd.....',
  ], cloudPal)
  const cl2 = L().sprite(0, 0, [
    '......lll.........',
    '...llllllll.lll...',
    '.lllbbbbbblllllll.',
    'lbbbbbbbbbbbbbbbbl',
    '.ddddddddddddddd..',
  ], cloudPal)
  const ceiling = L()
  if (wet) {
    const cr = rng(41)
    let edge = 14
    for (let x = 0; x < W; x++) {
      if (x % 6 === 0) edge = 12 + Math.floor(cr() * 8)
      ceiling.rect(x, 0, 1, edge, P.ceiling[0]).set(x, edge, P.ceiling[1])
      if (dith(x, edge + 1, 0.5)) ceiling.set(x, edge + 1, P.ceiling[1])
    }
  }

  const shoot = L()
  for (let i = 0; i < 7; i++) shoot.set(60 + i, 10 + Math.floor(i / 2), i > 4 ? '#ffffff' : i > 2 ? '#bdb4f0' : '#6c62b8')

  body.push(g.svg())
  body.push(twinkle[0].svg('class="tw1"'), twinkle[1].svg('class="tw2"'), twinkle[2].svg('class="tw3"'))
  if (!wet && scene.phase === 'night') body.push(shoot.svg('class="shoot"'))
  body.push(ceiling.svg())
  body.push(`<g class="cl1" transform="translate(0 30)">${cl1.svg()}</g>`)
  body.push(`<g class="cl2" transform="translate(0 9)">${cl2.svg()}</g>`)
  body.push(far.svg(), near.svg(), winBlink.svg('class="b3"'), side.svg())
  css.push(`.tw1{animation:tw 3.1s steps(1) infinite}.tw2{animation:tw 4.3s steps(1) -1.4s infinite}.tw3{animation:tw 5.9s steps(1) -2.6s infinite}
@keyframes tw{0%{opacity:1}55%{opacity:.2}63%{opacity:1}}
.shoot{opacity:0;animation:shoot 11s linear 2s infinite}
@keyframes shoot{0%{opacity:0;transform:translate(0,0)}1%{opacity:1}6%{opacity:0;transform:translate(46px,23px)}100%{opacity:0;transform:translate(46px,23px)}}
.cl1>g{animation:drift 140s steps(300) -60s infinite}.cl2>g{animation:drift 95s steps(300) -20s infinite}
@keyframes drift{from{transform:translateX(-50px)}to{transform:translateX(250px)}}`)

  const rig = L()
  const tank = { x: 18, y: 70 }
  rig.rect(tank.x + 2, tank.y, 12, 1, '#4b3d6b').rect(tank.x + 1, tank.y + 1, 14, 2, '#5c4b80')
  rig.rect(tank.x, tank.y + 3, 16, 16, '#6e4a3a')
  for (let i = 0; i < 16; i += 3) rig.rect(tank.x + i, tank.y + 3, 1, 16, '#5a3b2e')
  rig.rect(tank.x, tank.y + 6, 16, 1, '#3d3650').rect(tank.x, tank.y + 15, 16, 1, '#3d3650')
  rig.rect(tank.x, tank.y + 3, 1, 16, '#8a5e48')
  for (const lx of [1, 7, 13]) rig.rect(tank.x + lx, tank.y + 19, 2, 11, C.metalDark)
  rig.line(tank.x + 2, tank.y + 20, tank.x + 13, tank.y + 29, '#2c2a40').line(tank.x + 13, tank.y + 20, tank.x + 2, tank.y + 29, '#2c2a40')

  const mach = { x: 198, y: 84 }
  rig.rect(mach.x, mach.y, 24, 16, '#3a2f55').rect(mach.x, mach.y, 24, 1, '#5a4c80').rect(mach.x - 1, mach.y, 26, 1, '#5a4c80')
  rig.rect(mach.x + 2, mach.y + 3, 11, 11, '#120e1e').frame(mach.x + 2, mach.y + 3, 11, 11, '#5a4c80')
  rig.disc(mach.x + 7, mach.y + 8, 4, '#8a8fb0').disc(mach.x + 7, mach.y + 8, 3, '#120e1e').set(mach.x + 7, mach.y + 8, '#c9cfe8')
  rig.rect(mach.x + 15, mach.y + 5, 6, 11, '#2a2240').frame(mach.x + 15, mach.y + 5, 6, 11, '#4e4272').set(mach.x + 19, mach.y + 10, C.gold)
  rig.rect(mach.x + 13, 48, 1, 36, C.metal)
  for (let y = 54; y < 84; y += 6) rig.rect(mach.x + 11, y, 5, 1, C.metalDark)
  rig.line(mach.x + 13, 60, mach.x + 6, 84, C.metalDark)

  const sign = 'MARVEL COLLIN'
  const ADV = 13
  const signW = (sign.length - 1) * ADV + 12
  const board = { x: 34, y: 58, w: 172, h: 11 }
  const signX = board.x + Math.floor((board.w - signW) / 2) + 1
  const signY = 39
  const tube = (ch, x0) => {
    const core = new Set(), edge = new Set()
    F5.g[ch].split('/').forEach((row, j) => [...row].forEach((b, k) => {
      if (b === '#') for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < 2; dx++) core.add(`${x0 + k * 2 + dx},${signY + j * 2 + dy}`)
    }))
    for (const key of core) {
      const [x, y] = key.split(',').map(Number)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = `${x + dx},${y + dy}`
        if (!core.has(n)) edge.add(n)
      }
    }
    const pts = set => [...set].map(k => k.split(',').map(Number))
    return { core: pts(core), edge: pts(edge) }
  }
  for (const px of [46, 86, 126, 166, 192]) {
    rig.rect(px, board.y + board.h, 2, 100 - board.y - board.h, '#3d3563').rect(px, board.y + board.h, 1, 100 - board.y - board.h, '#55497f')
  }
  for (const [a, b] of [[47, 87], [87, 127], [127, 167], [167, 193]]) rig.line(a, 70, b, 99, '#2a2350').line(b, 70, a, 99, '#2a2350')
  rig.rect(board.x, board.y, board.w, board.h, '#191335').frame(board.x, board.y, board.w, board.h, '#3d3563')
  rig.rect(board.x, board.y, board.w, 1, '#5a4c86')
  const tubes = [...sign].map((ch, i) => (ch === ' ' ? null : tube(ch, signX + i * ADV)))
  tubes.forEach((t, i) => {
    if (!t) return
    const lx = signX + i * ADV
    rig.rect(lx + 4, signY + 15, 2, board.y - signY - 15, '#3d3563')
    t.edge.forEach(([x, y]) => rig.set(x + 1, y + 1, '#120b22'))
  })
  tubes.forEach(t => {
    if (!t) return
    t.edge.forEach(([x, y]) => rig.set(x, y, '#3b1834'))
    t.core.forEach(([x, y]) => rig.set(x, y, '#56284f'))
  })
  const sub = 'MARVELCOLLIN.COM'
  const subX = board.x + Math.floor((board.w - tw(sub)) / 2) + 1
  rig.text(sub, subX, board.y + 3, C.tealOff)
  body.push(rig.svg())

  tubes.forEach((t, i) => {
    if (!t) return
    const lit = L()
    t.edge.forEach(([x, y]) => lit.set(x, y, '#ff3f93'))
    t.core.forEach(([x, y]) => lit.set(x, y, '#ffc9e0'))
    const halo = L()
    ;[...t.edge, ...t.core].forEach(([x, y]) => halo.set(x, y, '#ff5fa2'))
    body.push(`<g class="n n${i}">${bloom(lit, '#ff5fa2').svg()}${lit.svg()}</g>`)
    css.push(`.n${i}{animation:on .9s steps(1) ${(0.3 + i * 0.11).toFixed(2)}s both${i === 3 ? ',flick 7s steps(1) 4s infinite' : ''}${i === 10 ? ',flick 9.5s steps(1) 6s infinite' : ''}}`)
  })
  css.push(`@keyframes on{0%{opacity:0}25%{opacity:1}35%{opacity:.15}55%{opacity:1}100%{opacity:1}}
@keyframes flick{0%{opacity:1}88%{opacity:1}89%{opacity:.1}91%{opacity:1}93%{opacity:.1}94%{opacity:1}}`)
  const subOn = L().text(sub, subX, board.y + 3, C.teal)
  body.push(`<g class="subOn">${bloom(subOn, '#47f0d8', 1).svg()}${subOn.svg()}</g>`)
  css.push('.subOn{animation:on 1s steps(1) 2s both}')
  const chev = [0, 1, 2].map(k => L().text('>', subX - 18 + k * 5, board.y + 3, C.gold).svg(`class="ch ch${k}"`))
  body.push(...chev)
  css.push(`.ch{opacity:.15;animation:chase 1.2s steps(1) infinite}.ch1{animation-delay:.2s}.ch2{animation-delay:.4s}
@keyframes chase{0%{opacity:1}30%{opacity:.15}}`)
  const signPtr = pointer(subX + tw(sub) - 4, board.y + 7, 'sp', 2.5)
  body.push(signPtr.svg)
  css.push(signPtr.css)
  const roleParts = [['FULLSTACK DEV', C.gold], ['AI ENGINEER', C.teal], ['DEVOPS', '#ff8fc0']]
  const role = roleParts.map(([t]) => t).join(' · ')
  const cxSign = board.x + Math.floor(board.w / 2)
  const b2 = { w: tw(role) + 12, h: 10, y: board.y + board.h + 2 }
  b2.x = cxSign - Math.floor(b2.w / 2)
  const STACK = [
    ['REACT', '#61dafb', ['.#.#.', '#####', '.#o#.', '#####', '.#.#.']],
    ['NEXT.JS', '#f4f4f8', ['.###.', '#o..#', '#.o.#', '#..o#', '.###.']],
    ['GO', '#00add8', ['.###.', '#o#o#', '#####', '#...#', '.###.']],
    ['.NET', '#9b7bff', ['#####', '#...#', '#.o.#', '#...#', '#####']],
    ['DOCKER', '#2496ed', ['o.o..', '#####', '#####', '.###.', '.....']],
  ]
  const chipW = STACK.map(([n]) => 2 + 5 + 1 + tw(n) + 2)
  const b3 = { w: chipW.reduce((a, b) => a + b, 0) + (STACK.length - 1) * 2 + 4, h: 11, y: b2.y + b2.h + 2 }
  b3.x = cxSign - Math.floor(b3.w / 2)
  const pl = L()
  for (const x of [b2.x + 4, b2.x + b2.w - 5]) pl.rect(x, board.y + board.h, 1, 2, '#55497f')
  for (const x of [b3.x + 6, b3.x + b3.w - 7]) pl.rect(x, b2.y + b2.h, 1, 2, '#55497f')
  pl.rect(b2.x, b2.y, b2.w, b2.h, '#191335').frame(b2.x, b2.y, b2.w, b2.h, '#3d3563').rect(b2.x, b2.y, b2.w, 1, '#5a4c86')
  pl.text(role, b2.x + 6, b2.y + 3, '#3a3050')
  pl.rect(b3.x, b3.y, b3.w, b3.h, '#120b22').frame(b3.x, b3.y, b3.w, b3.h, '#3d3563').rect(b3.x, b3.y, b3.w, 1, '#5a4c86')
  const chipLit = []
  let cxp = b3.x + 2
  STACK.forEach(([name, col, icon], i) => {
    const w = chipW[i]
    pl.rect(cxp, b3.y + 2, w, 7, '#1d1638').frame(cxp, b3.y + 2, w, 7, '#3a3060')
    pl.sprite(cxp + 2, b3.y + 3, icon, { '#': col, o: '#ffffff' })
    pl.text(name, cxp + 8, b3.y + 3, '#e8e2ff')
    chipLit.push(L().frame(cxp, b3.y + 2, w, 7, col).svg(`class="chip chip${i}"`))
    cxp += w + 2
  })
  body.push(pl.svg())
  let rpx = b2.x + 6
  const roleLit = roleParts.map(([t, col], i) => {
    const l = L().text(t, rpx, b2.y + 3, col)
    if (i < roleParts.length - 1) l.text('·', rpx + (t.length + 1) * 4, b2.y + 3, '#8f86cf')
    rpx += (t.length + 3) * 4
    return `<g class="role role${i}">${bloom(l, col, 1).svg()}${l.svg()}</g>`
  })
  body.push(...roleLit, ...chipLit)
  css.push(`.role{animation:on 1s steps(1) both}.role0{animation-delay:2.6s}.role1{animation-delay:3s}.role2{animation-delay:3.4s}
.chip{opacity:.25;animation:chip 3s steps(1) infinite}${STACK.map((_, i) => `.chip${i}{animation-delay:${(i * 0.3).toFixed(1)}s}`).join('')}
@keyframes chip{0%{opacity:1}20%{opacity:.25}}`)
  const beacon = L().rect(mach.x + 12, 46, 3, 2, C.red)
  body.push(`<g class="beacon">${bloom(beacon, '#ff4d5e').svg()}${beacon.svg()}</g>`)
  css.push('.beacon{animation:beacon 1.6s steps(1) infinite}@keyframes beacon{0%{opacity:1}50%{opacity:.1}}')

  const cat = { x: 35, y: 92 }
  const catPal = { k: '#0a0816', e: '#c6f56a' }
  const catBody = L().sprite(cat.x, cat.y, [
    '.k...k..',
    '.kk.kk..',
    '.kkkkk..',
    '.kekek..',
    '.kkkkk..',
    '..kkkk..',
    '.kkkkkk.',
    '.kkkkkk.',
  ], catPal)
  const tailA = L().sprite(cat.x + 6, cat.y + 3, ['..k', '.k.', 'k..', 'k..', '.k.'], catPal)
  const tailB = L().sprite(cat.x + 6, cat.y + 5, ['...k', '..k.', '.k..'], catPal)
  body.push(catBody.svg(), tailA.svg('class="fa"'), tailB.svg('class="fb"'))
  css.push(`.fa{animation:fa 2.4s steps(1) infinite}.fb{animation:fa 2.4s steps(1) -1.2s infinite}
@keyframes fa{0%{opacity:1}50%{opacity:0}}`)

  const T = L()
  T.rect(12, 100, 216, 1, C.slabTop).rect(12, 101, 216, 2, C.slab).rect(12, 103, 216, 1, C.slabBot)
  T.rect(12, 96, 4, 4, C.slab).rect(12, 96, 4, 1, C.slabTop).rect(224, 96, 4, 4, C.slab).rect(224, 96, 4, 1, C.slabTop)
  const brick = (x, y) => (y % 4 === 0 ? C.wallDark : (x + (Math.floor(y / 4) % 2) * 2) % 4 === 0 ? C.wallDark : C.wall)
  T.rect(12, 104, 4, 188, brick).rect(224, 104, 4, 188, brick)
  T.rect(15, 104, 1, 188, '#221a38').rect(224, 104, 1, 188, '#221a38')
  for (const y of [164, 228]) T.rect(12, y, 216, 1, C.slabTop).rect(12, y + 1, 216, 2, C.slab).rect(12, y + 3, 216, 1, C.slabBot)

  const shaft = { x: 194, w: 30 }
  T.rect(shaft.x, 104, shaft.w, 188, '#110d1d')
  for (let y = 104; y < 292; y += 8) T.rect(shaft.x + 1, y, shaft.w - 2, 1, '#151024')
  T.rect(shaft.x + 1, 104, 1, 188, '#2e2944').rect(shaft.x + shaft.w - 2, 104, 1, 188, '#2e2944')
  T.rect(190, 104, 4, 188, '#2e2446').rect(190, 104, 1, 188, '#3b3058')
  const floors = [104, 168, 232]
  for (const y0 of floors) {
    T.rect(191, y0 + 20, 3, 36, '#110d1d').rect(190, y0 + 19, 4, 1, '#6a5c94').rect(190, y0 + 20, 1, 36, '#6a5c94')
    T.rect(shaft.x, y0 + 56, shaft.w, 1, '#3b3058')
    T.rect(186, y0 + 36, 3, 4, '#2a2240').set(187, y0 + 37, '#3a4a3a').set(187, y0 + 38, '#2a3a2a')
    const n = `${3 - floors.indexOf(y0)}F`
    T.rect(shaft.x + 3, y0 + 4, 13, 9, '#2a2240').frame(shaft.x + 3, y0 + 4, 13, 9, '#5a4c86').text(n, shaft.x + 6, y0 + 6, '#7a6aa8')
  }
  body.push(T.svg())

  {
    const y0 = 104
    const r = L()
    const wall = (x, y) => {
      const glow = Math.max(0, 1 - Math.hypot((x - 114) / 46, (y - (y0 + 24)) / 30))
      if (dith(x, y, glow * 0.55)) return '#463660'
      return x % 12 === 0 ? '#33274b' : '#3a2c54'
    }
    r.rect(16, y0, 174, 56, wall)
    r.rect(16, y0 + 54, 174, 2, '#2a1f3d')
    r.rect(16, y0 + 56, 174, 4, (x, y) => (y === y0 + 56 ? '#8a6248' : (x + (y % 2) * 6) % 12 === 0 ? '#4e3426' : '#6b4a36'))
    const win = { x: 22, y: y0 + 8, w: 40, h: 30 }
    r.rect(win.x, win.y, win.w, win.h, '#5c4a7e')
    r.rect(win.x + 2, win.y + 2, win.w - 4, win.h - 4, (x, y) => (y < win.y + 12 ? P.view[0] : dith(x, y, (y - win.y - 12) / 20) ? P.view[1] : P.view[0]))
    const wr = rng(5)
    for (let x = win.x + 2; x < win.x + win.w - 2;) {
      const w = 3 + Math.floor(wr() * 5), top = win.y + 10 + Math.floor(wr() * 10)
      r.rect(x, top, w, win.y + win.h - 2 - top, P.view[2])
      for (let yy = top + 2; yy < win.y + win.h - 2; yy += 2) for (let xx = x + 1; xx < x + w - 1; xx += 2) if (wr() < 0.25) r.set(xx, yy, wr() < 0.7 ? P.viewWin[0] : P.viewWin[1])
      x += w + 1
    }
    r.rect(win.x + 19, win.y + 2, 2, win.h - 4, '#5c4a7e').rect(win.x + 2, win.y + 14, win.w - 4, 1, '#5c4a7e')
    r.rect(win.x, win.y, win.w, 1, '#7a68a0').rect(win.x - 2, win.y + win.h, win.w + 4, 2, C.woodLight).rect(win.x - 2, win.y + win.h + 2, win.w + 4, 1, C.woodDark)
    r.sprite(win.x + 30, win.y + win.h - 7, ['.g.g.', '.ggg.', '..g..', 'ttttt', '.ttt.', '.ttt.', '.ttt.'], { g: '#5fbf6a', t: '#c0623f' })
    const rain = L()
    const rr = rng(21)
    for (let k = 0; k < 18; k++) {
      const x = win.x + 2 + Math.floor(rr() * (win.w - 4)), y = Math.floor(rr() * 26)
      for (const yy of [y, y + 26]) { rain.set(x, win.y + 2 + yy - 26, '#8b97e6'); rain.set(x, win.y + 3 + yy - 26, '#5a63b0') }
    }
    defs.push(`<clipPath id="winclip"><rect x="${win.x + 2}" y="${win.y + 2}" width="${win.w - 4}" height="${win.h - 4}"/></clipPath>`)

    const desk = { x: 70, y: y0 + 44, w: 86 }
    r.rect(desk.x, desk.y, desk.w, 1, C.woodLight).rect(desk.x, desk.y + 1, desk.w, 2, C.wood).rect(desk.x, desk.y + 3, desk.w, 1, C.woodDark)
    r.rect(desk.x + 2, desk.y + 4, 2, 8, C.woodDark).rect(desk.x + desk.w - 4, desk.y + 4, 2, 8, C.woodDark)
    r.rect(desk.x + 62, desk.y + 4, 18, 8, C.wood).frame(desk.x + 62, desk.y + 4, 18, 8, C.woodDark)
    r.rect(desk.x + 69, desk.y + 7, 4, 1, C.gold)
    const mon = { x: 91, y: desk.y - 13, w: 16, h: 11 }
    const mon2 = { x: 109, y: desk.y - 13, w: 16, h: 11 }
    r.rect(mon2.x, mon2.y, mon2.w, mon2.h, '#1e2033').rect(mon2.x, mon2.y, mon2.w, 1, '#34375a')
    r.rect(mon2.x + 1, mon2.y + 1, mon2.w - 2, mon2.h - 2, '#0b1a14')
    r.rect(mon2.x + 7, mon2.y + mon2.h, 2, 2, '#2a2c44').rect(mon2.x + 4, mon2.y + mon2.h + 2, 8, 1, '#34375a')
    r.set(mon2.x + mon2.w - 2, mon2.y + mon2.h - 1, C.green)
    const s2 = { x: mon2.x + 2, y: mon2.y + 2, w: mon2.w - 4, h: mon2.h - 4 }
    r.rect(s2.x, s2.y, 1, 1, '#6dff8a').rect(s2.x + 1, s2.y + 1, 1, 1, '#6dff8a').rect(s2.x, s2.y + 2, 1, 1, '#6dff8a').rect(s2.x + 3, s2.y + 2, 3, 1, '#6dff8a')
    r.rect(s2.x, s2.y + 4, 12, 3, '#1f3a2a').rect(s2.x + 1, s2.y + 5, 10, 1, '#0b1a14')
    const shipFill = L().rect(s2.x + 1, s2.y + 5, 10, 1, '#5fe3c0')
    const shipDone = L().sprite(s2.x + 8, s2.y, ['...g', '..g.', 'g.g.', '.g..'], { g: '#6dff8a' })
    r.rect(mon.x, mon.y, mon.w, mon.h, '#1e2033').rect(mon.x, mon.y, mon.w, 1, '#34375a')
    r.rect(mon.x + 1, mon.y + 1, mon.w - 2, mon.h - 2, '#0d1f2c')
    r.rect(mon.x + 7, mon.y + mon.h, 2, 2, '#2a2c44').rect(mon.x + 4, mon.y + mon.h + 2, 8, 1, '#34375a')
    r.set(mon.x + mon.w - 2, mon.y + mon.h - 1, C.green)
    const code = L()
    const cr = rng(8)
    const palette = ['#5fe3c0', '#ff7ab6', '#ffd166', '#8ab4ff', '#c9c3e6', '#c9c3e6']
    const scr = { x: mon.x + 2, y: mon.y + 2, w: mon.w - 4, h: mon.h - 4 }
    const lines = []
    let indent = 0
    for (let i = 0; i < 16; i++) {
      if (cr() < 0.3) indent = Math.min(indent + 2, 8)
      else if (cr() < 0.3) indent = Math.max(indent - 2, 0)
      const segs = []
      let x = indent
      while (x < scr.w - 4 && segs.length < 4) {
        const len = 2 + Math.floor(cr() * 7)
        segs.push([x, Math.min(len, scr.w - x), palette[Math.floor(cr() * palette.length)]])
        x += len + 1
        if (cr() < 0.3) break
      }
      lines.push(segs)
    }
    for (let rep = 0; rep < 2; rep++) lines.forEach((segs, i) => segs.forEach(([x, w, c]) => code.rect(scr.x + x, scr.y + (rep * 16 + i) * 2, w, 1, c)))
    defs.push(`<clipPath id="scrclip"><rect x="${scr.x - 1}" y="${scr.y - 1}" width="${scr.w + 2}" height="${scr.h + 2}"/></clipPath>`)
    r.rect(100, desk.y - 1, 16, 1, '#2a2c44')
    const steam = [L(), L(), L()]
    steam[0].set(75, desk.y - 7, '#a99ec8').set(76, desk.y - 9, '#8c82b0')
    steam[1].set(76, desk.y - 7, '#a99ec8').set(75, desk.y - 9, '#8c82b0').set(76, desk.y - 11, '#6d6494')
    steam[2].set(77, desk.y - 8, '#a99ec8').set(76, desk.y - 10, '#8c82b0').set(75, desk.y - 12, '#6d6494')

    const cork = { x: 134, y: y0 + 8, w: 22, h: 10 }
    r.rect(cork.x, cork.y, cork.w, cork.h, '#a8774c').frame(cork.x, cork.y, cork.w, cork.h, C.woodDark)
    for (const [nx, ny, c] of [[2, 2, '#ffd166'], [9, 3, '#ff8fb8'], [15, 2, '#7ee0c8']]) {
      r.rect(cork.x + nx, cork.y + ny, 5, 5, c).rect(cork.x + nx + 1, cork.y + ny + 2, 3, 1, '#00000040').set(cork.x + nx + 2, cork.y + ny, C.red)
    }
    const shelf = { x: 162, y: y0 + 30, w: 22, h: 26 }
    r.rect(shelf.x, shelf.y, shelf.w, shelf.h, C.woodDark).rect(shelf.x + 2, shelf.y + 2, shelf.w - 4, shelf.h - 2, '#3a2418')
    const br = rng(17)
    for (let k = 0; k < 2; k++) {
      const sy = shelf.y + 2 + k * 12
      r.rect(shelf.x, sy + 9, shelf.w, 2, C.wood)
      for (let bx = shelf.x + 2; bx < shelf.x + shelf.w - 3;) {
        const bw = 2 + Math.floor(br() * 2), bh = 5 + Math.floor(br() * 4)
        const col = ['#c2475d', '#3d7fb8', '#5fbf6a', '#ffd166', '#8a6bd6', '#e07a4f', '#d6d0ea'][Math.floor(br() * 7)]
        r.rect(bx, sy + 9 - bh, bw, bh, col).rect(bx, sy + 9 - bh, bw, 1, '#ffffff30')
        bx += bw + (br() < 0.2 ? 2 : 0)
      }
    }

    const ch = { x: 104, y: y0 + 35 }
    const pal = { h: '#24161a', H: '#43303a', s: '#e9b48f', S: '#c48a68', b: '#3d7fb8', B: '#2b5d8a', l: '#5a9bd2' }
    const head = L().sprite(ch.x, ch.y, ['..hhhh..', '.hhhhhh.', '.hHhhhh.', 'shhhhhhs', '.hhhhhh.', '...SS...'], pal)
    const torso = L().sprite(ch.x, ch.y + 6, ['.bbbbbb.', 'bbbbbbbb', 'blbbbbbb', 'Bbbbbbbb', 'Bbbbbbbb', 'Bbbbbbbs', 'BBbbbbss'], pal)
    const chair = L()
    const cx = ch.x, cy = y0 + 43
    chair.rect(cx + 1, cy + 2, 6, 4, '#b8405a').rect(cx + 1, cy + 2, 6, 1, '#d9667d').rect(cx + 1, cy + 2, 1, 4, '#d9667d').rect(cx + 6, cy + 2, 1, 4, '#8e3045')
    chair.rect(cx + 3, cy + 3, 2, 2, '#a33a52')
    chair.rect(cx - 1, cy + 6, 10, 2, '#8e3045').rect(cx - 1, cy + 6, 10, 1, '#b8405a')
    chair.rect(cx + 3, cy + 8, 2, 3, '#3b3e55').rect(cx, cy + 11, 8, 1, '#3b3e55')
    chair.set(cx, cy + 12, '#111').set(cx + 7, cy + 12, '#111').set(cx + 3, cy + 12, '#111')

    const robot = L()
    const rx = 116, ry = y0 + 46
    robot.sprite(rx, ry, [
      '....y.....',
      '....m.....',
      '.mmmmmmm..',
      '.mkckckm..',
      '.mmmmmmm..',
      '..MMMMM...',
      '.ttttttt..',
      '.tototot..',
      '..ttttt...',
    ], { y: C.gold, m: '#c9cfe8', M: '#8a8fb0', k: '#1a1830', c: C.teal, t: '#3b3e55', o: '#6a6f8e' })
    const bed = { x: 22, y: y0 + 44, w: 38 }
    r.rect(bed.x, y0 + 40, 3, 16, C.woodDark).rect(bed.x, y0 + 40, 3, 1, C.woodLight)
    r.rect(bed.x + bed.w - 3, y0 + 45, 3, 11, C.woodDark).rect(bed.x + bed.w - 3, y0 + 45, 3, 1, C.woodLight)
    r.rect(bed.x + 3, bed.y + 3, bed.w - 6, 2, '#e8e0f4').rect(bed.x + 3, bed.y + 5, bed.w - 6, 3, C.wood).rect(bed.x + 3, bed.y + 8, bed.w - 6, 1, C.woodDark)
    r.rect(bed.x + 4, bed.y + 9, 2, 3, C.woodDark).rect(bed.x + bed.w - 6, bed.y + 9, 2, 3, C.woodDark)
    r.rect(bed.x + 4, bed.y, 7, 3, '#f4f0fa').rect(bed.x + 4, bed.y + 2, 7, 1, '#c9c3e6')
    r.rect(bed.x + 13, bed.y + 1, bed.w - 16, 3, '#5a6fd6').rect(bed.x + 13, bed.y + 1, bed.w - 16, 1, '#7a8ff0').rect(bed.x + 13, bed.y + 3, bed.w - 16, 1, '#4558b8')
    const me = { h: '#24161a', s: '#e9b48f', S: '#c48a68', e: '#1a1020', b: '#3d7fb8', B: '#2b5d8a', p: '#2a2a44', k: '#151522', w: '#f4f0fa', W: '#c9c3e6', c: '#c2475d', m: '#e8e0f4' }
    const reading = L().sprite(bed.x + 16, y0 + 35, [
      '...hhhh.....',
      '..hhhhhh....',
      '..hhhhss....',
      '..hhhses....',
      '...hssss....',
      '....ss......',
      '...bbbb.....',
      '..bbbbbcwwc.',
      '..bbbbbswWc.',
      '..bbbbbb....',
      '..Bbbbbb....',
      '..pppppppp..',
      '..pppppppp..',
      '........pp..',
      '........pp..',
      '........pp..',
      '........pp..',
      '........pp..',
      '........pp..',
      '.......kkk..',
    ], me)
    const page = L().set(bed.x + 25, y0 + 42, '#ffffff').set(bed.x + 25, y0 + 43, '#ffffff')
    const coffee = L().sprite(151, y0 + 34, [
      '..hhhh.....',
      '.hhhhhh....',
      '.hhhhssmm..',
      '.hhhsesmW..',
      '..hssssmm..',
      '...ss.bs...',
      '..bbbbb....',
      '.bbbbbb....',
      '.bbbbbb....',
      '.bbbbbb....',
      '.Bbbbbb....',
      '.bbbbbb....',
      '..bbbb.....',
      '..pppp.....',
      '..pppp.....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '.kkk.kkk...',
    ], me)
    const coffeeB = L().sprite(151, y0 + 34, [
      '..hhhh.....',
      '.hhhhhh....',
      '.hhhhss....',
      '.hhhses....',
      '..hssss....',
      '...ss......',
      '..bbbbb....',
      '.bbbbbbmm..',
      '.bbbbbsmW..',
      '.bbbbbbmm..',
      '.Bbbbbb....',
      '.bbbbbb....',
      '..bbbb.....',
      '..pppp.....',
      '..pppp.....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '..pp.pp....',
      '.kkk.kkk...',
    ], me)
    const cupSteam = [L(), L(), L()]
    cupSteam[0].set(158, y0 + 40, '#a99ec8').set(159, y0 + 38, '#8c82b0')
    cupSteam[1].set(159, y0 + 40, '#a99ec8').set(158, y0 + 38, '#8c82b0').set(159, y0 + 36, '#6d6494')
    cupSteam[2].set(160, y0 + 39, '#a99ec8').set(159, y0 + 37, '#8c82b0').set(158, y0 + 35, '#6d6494')
    const sz = [L().text('Z', bed.x + 9, y0 + 34, '#c9c3e6'), L().text('Z', bed.x + 13, y0 + 30, '#8f86cf')]
    const mugL = L().sprite(74, desk.y - 5, ['wwww.', 'wwwww', 'wwww.w', 'wwww.', '.ww..'].map(s => s.slice(0, 6)), { w: '#e8e0f4' })
    const blanket = L()
    blanket.rect(bed.x + 11, bed.y - 1, bed.w - 14, 5, '#5a6fd6').rect(bed.x + 11, bed.y - 1, bed.w - 14, 1, '#7a8ff0').rect(bed.x + 13, bed.y - 2, 12, 1, '#7a8ff0').rect(bed.x + 11, bed.y + 3, bed.w - 14, 1, '#4558b8')
    const sleepHead = L().sprite(bed.x + 5, bed.y - 3, ['.hhhh.', 'hhhhhh', 'hhsssh', 'hssss.'], me).rect(bed.x + 10, bed.y + 1, 2, 1, me.s)
    const actLayers = [
      `<g class="act1">${reading.svg()}${page.svg('class="pg"')}</g>`,
      `<g class="act2"><g class="sipA">${coffee.svg()}</g><g class="sipB">${coffeeB.svg()}${cupSteam[0].svg('class="s3a"')}${cupSteam[1].svg('class="s3b"')}${cupSteam[2].svg('class="s3c"')}</g></g>`,
      `<g class="act3">${sleepHead.svg()}<g class="breath">${blanket.svg()}</g>${sz[0].svg('class="z1"')}${sz[1].svg('class="z2"')}</g>`,
    ]
    const T40 = s => +((s / 48) * 100).toFixed(2)
    const X = { desk: 104, bed: 39, cup: 151, door: 176, car: 200 }
    const st = (a, b) => `animation-timing-function:steps(${Math.max(1, Math.round(Math.abs(a - b) / 2))})`
    const walkPath = [
      [0, X.desk], [T40(4), X.desk, X.bed], [T40(5), X.bed], [T40(9), X.bed, X.cup], [T40(10.4), X.cup], [T40(14), X.cup, X.bed], [T40(15.4), X.bed],
      [T40(19), X.bed, X.door], [T40(20.8), X.door, X.car], [T40(21.5), X.car], [T40(41.5), X.car, X.desk], [T40(42.9), X.desk], [100, X.desk],
    ]
    css.push(`.act0{animation:act0 48s steps(1) infinite}@keyframes act0{0%{opacity:1}${T40(4)}%{opacity:0}${T40(42.9)}%{opacity:1}}
.act1{opacity:0;animation:act1 48s steps(1) infinite}@keyframes act1{0%{opacity:0}${T40(5)}%{opacity:1}${T40(9)}%{opacity:0}}
.act2{opacity:0;animation:act2 48s steps(1) infinite}@keyframes act2{0%{opacity:0}${T40(10.4)}%{opacity:1}${T40(14)}%{opacity:0}}
.act3{opacity:0;animation:act3 48s steps(1) infinite}@keyframes act3{0%{opacity:0}${T40(15.4)}%{opacity:1}${T40(19)}%{opacity:0}}
.mugdesk{animation:mugdesk 48s steps(1) infinite}@keyframes mugdesk{0%{opacity:1}${T40(10.4)}%{opacity:0}${T40(14)}%{opacity:1}}
.walk{animation:walk 48s infinite}
@keyframes walk{${walkPath.map(([p, v, to]) => `${p}%{transform:translateX(${v}px)${to !== undefined ? `;${st(v, to)}` : ''}}`).join('')}}
.wl{opacity:0;animation:wl 48s steps(1) infinite}@keyframes wl{0%{opacity:0}${T40(4)}%{opacity:1}${T40(5)}%{opacity:0}${T40(14)}%{opacity:1}${T40(15.4)}%{opacity:0}${T40(41.5)}%{opacity:1}${T40(42.9)}%{opacity:0}}
.wr{opacity:0;animation:wr 48s steps(1) infinite}@keyframes wr{0%{opacity:0}${T40(9)}%{opacity:1}${T40(10.4)}%{opacity:0}${T40(19)}%{opacity:1}${T40(21.5)}%{opacity:0}}
.wa{animation:tg .3s steps(1) infinite}.wb{animation:tg .3s steps(1) -.15s infinite}
.breath{animation:breath 2.4s steps(1) infinite}@keyframes breath{0%{transform:translateY(0)}50%{transform:translateY(-1px)}}
.pg{animation:bl .9s steps(1) infinite}
.sipA{animation:sipA 2.4s steps(1) infinite}@keyframes sipA{0%{opacity:1}40%{opacity:0}}
.sipB{opacity:0;animation:sipB 2.4s steps(1) infinite}@keyframes sipB{0%{opacity:0}40%{opacity:1}}`)
    body.push(r.svg())
    if (wet) body.push(`<g clip-path="url(#winclip)"><g class="rain">${rain.svg()}</g></g>`)
    body.push(`<g clip-path="url(#scrclip)"><g class="code">${code.svg()}</g></g>`)
    defs.push(`<clipPath id="shipclip"><rect x="${s2.x + 1}" y="${s2.y + 5}" width="10" height="1"/></clipPath>`)
    body.push(`<g clip-path="url(#shipclip)"><g class="ship">${shipFill.svg()}</g></g>`, shipDone.svg('class="shipok"'))
    css.push(`.ship{animation:ship 5s infinite}@keyframes ship{0%{transform:translateX(-10px);animation-timing-function:steps(10)}60%{transform:translateX(0)}100%{transform:translateX(0)}}
.shipok{opacity:0;animation:shipok 5s steps(1) infinite}@keyframes shipok{0%{opacity:0}62%{opacity:1}72%{opacity:0}78%{opacity:1}}`)
    if (scene.event === 'christmas') {
      const tree = L().sprite(82, desk.y - 10, ['...y...', '...g...', '..ggg..', '..grg..', '.ggggg.', '.gbggg.', 'ggggrgg', '...t...', '..ttt..', '..ttt..'], { y: '#ffd166', g: '#3fa45a', r: '#ff4d5e', b: '#5ab8ff', t: '#8a5a3c' })
      const twinkle = L().set(85, desk.y - 7, '#fff4d6').set(83, desk.y - 4, '#ffd166').set(87, desk.y - 4, '#fff4d6')
      body.push(tree.svg(), twinkle.svg('class="xa"'))
    }
    if (data.latest) {
      const words = String(data.latest).toUpperCase().split(/[-_.]/).filter(Boolean)
      const full = String(data.latest).toUpperCase()
      const repo = full.length <= 13 ? full : `${words.slice(0, -1).map(w => w[0]).join('')}-${words.at(-1)}`.slice(0, 15)
      const bw = tw(`> ${repo}`) + 6, bx = 64, by = y0 + 13
      const bubble = L().rect(bx + 1, by, bw - 2, 9, '#f4ecff').rect(bx, by + 1, bw, 7, '#f4ecff').text(`> ${repo}`, bx + 3, by + 2, '#1a1433')
      bubble.rect(bx + bw - 10, by + 9, 2, 2, '#f4ecff').rect(bx + bw - 6, by + 12, 1, 1, '#f4ecff')
      const caret = L().rect(bx + bw - 3, by + 2, 1, 5, '#1a1433')
      body.push(`<g class="act0">${bubble.svg()}${caret.svg('class="pg"')}</g>`)
    }
    body.push(`<g class="mugdesk">${mugL.svg()}${steam[0].svg('class="s3a"')}${steam[1].svg('class="s3b"')}${steam[2].svg('class="s3c"')}</g>`)
    body.push(`<g class="act0">${torso.svg()}<g class="bob">${head.svg()}</g></g>`, chair.svg(), ...actLayers)
    late.push(`<g class="walk"><g class="wl">${walkerSvg('L', y0 + 34)}</g><g class="wr">${walkerSvg('R', y0 + 34)}</g></g>`)
    body.push(`<g class="patrol">${robot.svg()}</g>`)
    css.push(`.rain{animation:rain .7s steps(13) infinite}@keyframes rain{from{transform:translateY(0)}to{transform:translateY(26px)}}
.code{animation:code 7s steps(16) infinite}@keyframes code{from{transform:translateY(0)}to{transform:translateY(-32px)}}
.s3a{animation:f3 1.5s steps(1) infinite}.s3b{animation:f3 1.5s steps(1) -.5s infinite}.s3c{animation:f3 1.5s steps(1) -1s infinite}
@keyframes f3{0%{opacity:1}33.3%{opacity:0}}
.bob{animation:bob 1.1s steps(1) infinite}@keyframes bob{0%{transform:translateY(0)}50%{transform:translateY(1px)}}
.patrol{animation:patrol 14s infinite}
@keyframes patrol{0%{transform:translateX(0);animation-timing-function:steps(20)}40%{transform:translateX(20px)}50%{transform:translateX(20px);animation-timing-function:steps(20)}90%{transform:translateX(0)}100%{transform:translateX(0)}}`)
  }

  {
    const y0 = 168
    const r = L()
    r.rect(16, y0, 174, 56, (x, y) => (x % 16 === 0 ? '#19223a' : y % 14 === 0 ? '#1b2540' : '#1e2944'))
    r.rect(16, y0 + 56, 174, 4, (x, y) => (y === y0 + 56 ? '#46527a' : x % 8 === 0 ? '#222a43' : '#2c3552'))
    const lamp = x => r.rect(x - 3, y0, 6, 1, '#3b4466').rect(x - 4, y0 + 1, 8, 1, '#c8f5ff')
    lamp(60); lamp(144)
    const mq = { x: 18, y: y0 + 2, w: 170, h: 10 }
    r.rect(mq.x, mq.y, mq.w, mq.h, '#3b3e55').rect(mq.x + 1, mq.y + 1, mq.w - 2, mq.h - 2, '#120c0e')
    for (let y = mq.y + 2; y < mq.y + mq.h - 2; y++) for (let x = mq.x + 2; x < mq.x + mq.w - 2; x++) if ((x + y) % 2 === 0) r.set(x, y, '#2a1715')
    const fmt = n => n.toLocaleString('en-US')
    const greet = { christmas: '* MERRY CHRISTMAS ', newyear: '* HAPPY NEW YEAR ', halloween: '* HAPPY HALLOWEEN ', valentine: "* HAPPY VALENTINE'S DAY ", lunar: '* HAPPY LUNAR NEW YEAR ' }[scene.event] ?? ''
    const latest = data.latest ? `* LATEST PUSH: ${String(data.latest).toUpperCase()} ` : ''
    const msg = `${greet}${latest}* ${fmt(data.contributions)} CONTRIBUTIONS IN THE LAST YEAR * ${data.repos} PUBLIC REPOS * ${data.stars} STARS * ${data.followers} FOLLOWERS * UPDATED ${data.updated} `
    const msgW = msg.length * 4
    const led = L()
    for (let k = 0; k < 2 + Math.ceil(mq.w / msgW); k++) led.text(msg, mq.x + 2 + k * msgW, mq.y + 2, C.amber)
    defs.push(`<clipPath id="mqclip"><rect x="${mq.x + 2}" y="${mq.y + 2}" width="${mq.w - 4}" height="${mq.h - 4}"/></clipPath>`)
    css.push(`.led{animation:led ${(msgW * 0.07).toFixed(1)}s steps(${msgW}) infinite}@keyframes led{from{transform:translateX(0)}to{transform:translateX(-${msgW}px)}}`)

    const racks = [
      ['FRONT', ['REACT', 'NEXT.JS', 'SVELTE', 'THREE.JS', 'TAILWIND']],
      ['BACK', ['NESTJS', '.NET', 'LARAVEL', 'GO', 'SPRING']],
      ['DATA', ['POSTGRES', 'REDIS', 'MYSQL', 'MONGODB', 'RABBITMQ']],
      ['OPS + AI', ['DOCKER', 'ACTIONS', 'LINUX', 'FASTAPI', 'TF/KERAS']],
    ]
    const leds = [L(), L(), L(), L()]
    racks.forEach(([cat, items], i) => {
      const x = 18 + i * 42, y = y0 + 14, w = 40, h = 42
      r.rect(x, y, w, h, '#161827').frame(x, y, w, h, '#4a4f6e').rect(x + 1, y + 1, w - 2, 1, '#5e6488')
      r.rect(x + 1, y + 1, w - 2, 7, '#262a40').rect(x + 1, y + 8, w - 2, 1, '#4a4f6e')
      r.text(cat, x + Math.floor((w - tw(cat)) / 2), y + 2, C.gold)
      items.forEach((it, k) => {
        const uy = y + 9 + k * 6
        r.rect(x + 1, uy, w - 2, 6, k % 2 ? '#1f2236' : '#23263c').rect(x + 1, uy, w - 2, 1, '#2f3350')
        r.text(it, x + 3, uy + 1, ['REACT', 'NEXT.JS', 'GO', '.NET', 'DOCKER'].includes(it) ? C.gold : '#c9d1ff')
        const ln = (i * 5 + k) % 4
        leds[ln].rect(x + 35, uy + 3, 1, 1, C.green)
        leds[(ln + 2) % 4].rect(x + 37, uy + 3, 1, 1, k % 2 ? C.amber : C.blue)
        r.rect(x + 35, uy + 3, 1, 1, '#24302a').rect(x + 37, uy + 3, 1, 1, '#302a24')
      })
      r.rect(x + 2, y + h, 3, 1, '#0a0a12').rect(x + w - 5, y + h, 3, 1, '#0a0a12')
    })
    body.push(r.svg())
    body.push(`<g clip-path="url(#mqclip)"><g class="led">${led.svg()}</g></g>`)
    leds.forEach((l, k) => body.push(l.svg(`class="b${k}"`)))
  }
  css.push(`.b0{animation:bl .8s steps(1) infinite}.b1{animation:bl 1.3s steps(1) -.4s infinite}.b2{animation:bl 2.1s steps(1) -1s infinite}.b3{animation:bl .55s steps(1) -.2s infinite}
@keyframes bl{0%{opacity:1}50%{opacity:.12}}`)

  {
    const y0 = 232
    const r = L()
    r.rect(16, y0, 174, 56, (x, y) => (dith(x, y, Math.max(0, 0.5 - Math.abs(y - (y0 + 10)) / 40)) ? '#3a2257' : (x + y) % 10 === 0 ? '#2b1b42' : '#2f1d48'))
    r.rect(16, y0 + 56, 174, 4, (x, y) => ((Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? '#3d2b56' : '#231833'))
    r.rect(16, y0 + 56, 174, 1, '#56407a')
    const cabs = [
      { x: 22, name: 'TETRIMOSUV', body: '#5a3fd6', dark: '#3e2a9e', light: '#7b62ff', mq: '#ff7ab6' },
      { x: 70, name: 'METALVLUG', body: '#2f8f6a', dark: '#1f6a4d', light: '#45b689', mq: '#ffd166' },
      { x: 118, name: 'HIRE ME', body: '#c2475d', dark: '#8e3045', light: '#e06a80', mq: '#5fe3c8' },
    ]
    const scr = []
    cabs.forEach(c => {
      const x = c.x, top = y0 + 4
      r.rect(x, top, 44, 9, c.mq).rect(x, top, 44, 1, '#ffffff').frame(x, top, 44, 9, '#1a1030')
      r.text(c.name, x + Math.floor((44 - tw(c.name)) / 2), top + 2, '#1a1030')
      r.rect(x + 1, top + 9, 42, 43, c.body).rect(x + 1, top + 9, 2, 43, c.light).rect(x + 41, top + 9, 2, 43, c.dark)
      r.rect(x + 5, top + 11, 34, 22, '#0b0b14').rect(x + 7, top + 13, 30, 18, '#06101a')
      r.rect(x + 3, top + 34, 38, 6, c.dark).rect(x + 3, top + 34, 38, 1, c.light)
      r.rect(x + 11, top + 33, 1, 3, '#2a2a3a').rect(x + 10, top + 31, 3, 2, C.red)
      for (const bx of [22, 27, 32]) r.rect(x + bx, top + 36, 2, 2, bx === 22 ? C.gold : bx === 27 ? C.teal : C.pink)
      r.rect(x + 15, top + 42, 14, 8, c.dark).frame(x + 15, top + 42, 14, 8, '#1a1030')
      r.rect(x + 18, top + 45, 2, 3, '#120a1c').rect(x + 24, top + 45, 2, 3, '#120a1c')
      scr.push({ x: x + 7, y: top + 13, coin: [x + 21, top + 44] })
    })
    const coin = L()
    scr.forEach(s => coin.rect(s.coin[0], s.coin[1], 2, 1, C.amber))

    const vend = { x: 166, y: y0 + 30, w: 18, h: 26 }
    r.rect(vend.x, vend.y, vend.w, vend.h, '#2c5aa8').frame(vend.x, vend.y, vend.w, vend.h, '#14223f').rect(vend.x + 1, vend.y + 1, vend.w - 2, 1, '#5a8ae0')
    r.rect(vend.x + 2, vend.y + 3, 11, 7, '#cfe8ff')
    const canCols = ['#ff5f6d', '#ffd166', '#5fe3c0', '#8ab4ff', '#ff8fb8']
    for (let cc = 0; cc < 3; cc++) r.rect(vend.x + 3 + cc * 4, vend.y + 4, 2, 3, canCols[cc % 5])
    r.rect(vend.x + 14, vend.y + 3, 3, 5, '#14223f').rect(vend.x + 15, vend.y + 4, 1, 1, C.green)
    r.rect(vend.x + 2, vend.y + 16, 11, 5, '#14223f')
    r.rect(vend.x + 2, vend.y + 11, 11, 3, '#14223f').rect(vend.x + 3, vend.y + 12, 2, 1, '#ff5f6d').rect(vend.x + 6, vend.y + 12, 2, 1, '#ffd166').rect(vend.x + 9, vend.y + 12, 2, 1, '#5fe3c0')

    const t1 = L(), t2 = L(), t3 = L()
    const s0 = scr[0]
    const cell = (l, cx, cy, col) => l.rect(s0.x + cx * 3, s0.y + cy * 3, 3, 3, col).rect(s0.x + cx * 3, s0.y + cy * 3, 3, 1, '#ffffff55')
    ;[[0, 5, '#5fe3c0'], [1, 5, '#5fe3c0'], [2, 5, '#ffd166'], [3, 5, '#ffd166'], [5, 5, '#ff7ab6'], [6, 5, '#ff7ab6'], [7, 5, '#8ab4ff'], [8, 5, '#8ab4ff'], [9, 5, '#8ab4ff'], [0, 4, '#5fe3c0'], [8, 4, '#8ab4ff'], [9, 4, '#ff7ab6']].forEach(([a, b, c]) => cell(t1, a, b, c))
    ;[[3, 0], [4, 0], [5, 0], [4, 1]].forEach(([a, b]) => cell(t2, a, b, '#b388ff'))
    const ring = [L(), L(), L()]
    ;[5, 4, 2].forEach((rad, k) => {
      for (let a = 0; a < 64; a++) {
        const px = Math.round(s0.x + 24 + Math.cos((a / 64) * Math.PI * 2) * rad), py = Math.round(s0.y + 6 + Math.sin((a / 64) * Math.PI * 2) * rad)
        ring[k].set(px, py, k === 2 ? '#ffffff' : '#ff7ab6')
      }
    })
    void t3

    const s1 = scr[1]
    const m = L()
    m.rect(s1.x, s1.y + 15, 30, 3, '#3b2a1a')
    const ground = L()
    for (let x = 0; x < 60; x += 4) ground.rect(s1.x + x, s1.y + 15, 2, 1, '#6b4a2a')
    const soldierA = L().sprite(s1.x + 4, s1.y + 8, ['.hh..', '.ss..', 'gggmm', '.gg..', '.g.g.', 'g...g', 'b...b'], { h: '#2f8f6a', s: '#e9b48f', g: '#4a6b3a', m: '#8a8fb0', b: '#2a1a10' })
    const soldierB = L().sprite(s1.x + 4, s1.y + 8, ['.hh..', '.ss..', 'gggmm', '.gg..', '.gg..', '.gg..', '.bb..'], { h: '#2f8f6a', s: '#e9b48f', g: '#4a6b3a', m: '#8a8fb0', b: '#2a1a10' })
    const bullet = L().rect(s1.x + 10, s1.y + 10, 2, 1, C.gold)
    const enemy = L().sprite(s1.x + 23, s1.y + 9, ['.rrr.', 'rkrkr', 'rrrrr', 'r.r.r', '.....', '.....'], { r: '#ff5f6d', k: '#1a0a10' })

    const s2 = scr[2]
    const h = L()
    h.text('PRESS', s2.x + 6, s2.y + 3, C.text).text('START', s2.x + 6, s2.y + 10, C.text)
    const heart = L().sprite(s2.x + 12, s2.y + 2, [], {})
    void heart
    const heartArt = L().sprite(s2.x + 12, s2.y + 6, ['.p.p.', 'ppppp', 'ppppp', '.ppp.', '..p..'], { p: '#ff5f8a' })

    body.push(r.svg())
    body.push(t1.svg(), `<g class="drop">${t2.svg()}</g>`)
    ring.forEach((l, k) => body.push(l.svg(`class="rg${k}"`)))
    body.push(m.svg(), `<g clip-path="url(#s1clip)"><g class="scroll">${ground.svg()}</g></g>`, soldierA.svg('class="fa"'), soldierB.svg('class="fb"'))
    body.push(`<g class="shot">${bullet.svg()}</g>`, enemy.svg('class="hit"'))
    body.push(h.svg('class="press"'), heartArt.svg('class="heart"'))
    body.push(coin.svg('class="b2"'))
    const T40b = s => +((s / 48) * 100).toFixed(2)
    const legs = ['..pppp.....', '..pppp.....', '..pp.pp....', '..pp.pp....', '..pp.pp....', '..pp.pp....', '..pp.pp....', '..pp.pp....', '.kkk.kkk...']
    const head = ['..hhhh.....', '.hhhhhh....', '.hhhhss....', '.hhhses....', '..hssss....', '...ss......']
    const idle = [...head, '..bbbb.....', '.bbbbbb....', '.bbbbbb....', '.bbbbbb....', '.Bbbbbb....', '.sbbbbb....', '..bbbb.....', ...legs]
    const press = [...head, '..bbbb.....', '.bbbbbb....', '.bbbbbbbbbs', '.bbbbbb....', '.Bbbbbb....', '.bbbbbb....', '..bbbb.....', ...legs]
    const drink = ['..hhhh.....', '.hhhhhh....', '.hhhhssC...', '.hhhsescc..', '..hssssCc..', '...ss.bs...', '..bbbbb....', '.bbbbbb....', '.bbbbbb....', '.bbbbbb....', '.Bbbbbb....', '.bbbbbb....', '..bbbb.....', ...legs]
    const floorY = y0 + 56
    const bx = 160, by = floorY - idle.length
    const frames = [idle, press, drink].map(f => L().sprite(bx, by, f, ME_PAL))
    const btnLit = L().rect(vend.x + 3, vend.y + 12, 2, 1, '#ffffff')
    const falling = L().rect(vend.x + 7, vend.y + 4, 2, 3, '#ff5f6d').rect(vend.x + 7, vend.y + 4, 2, 1, '#ffd0d4')
    const atSlot = L().rect(vend.x + 6, vend.y + 18, 3, 2, '#ff5f6d').rect(vend.x + 6, vend.y + 18, 3, 1, '#ffd0d4')
    defs.push(`<clipPath id="glassclip"><rect x="${vend.x + 2}" y="${vend.y + 3}" width="11" height="7"/></clipPath>`)
    const wk = !!scene.weekend
    if (!wk) {
      body.push(frames[0].svg('class="by0"'), frames[1].svg('class="by1"'), frames[2].svg('class="by2"'))
      body.push(btnLit.svg('class="by1"'), `<g clip-path="url(#glassclip)"><g class="can">${falling.svg()}</g></g>`, atSlot.svg('class="slot"'))
    }
    const playerRows = [
      '..hhhh..', '.hhhhhh.', '.hhhhhh.', 'shhhhhhs', '.hhhhhh.', '...SS...',
      '.bbbbbb.', 'bbbbbbbb', 'bbbbbbbb', 'Bbbbbbbb', 'Bbbbbbbb', 'Bbbbbbbb', '.bbbbbb.',
      '..pppp..', '..pppp..', '..pp.pp.', '..pp.pp.', '..pp.pp.', '..pp.pp.', '..pp.pp.', '..pp.pp.', '.kkk.kkk',
    ]
    const ARC = 88
    const pBody = L().sprite(ARC, floorY - 22 + 6, playerRows.slice(6), ME_PAL)
    const pHead = L().sprite(ARC, floorY - 22, playerRows.slice(0, 6), ME_PAL)
    const handsA = L().rect(ARC - 1, floorY - 22 + 8, 1, 2, '#e9b48f').rect(ARC + 8, floorY - 22 + 7, 1, 2, '#e9b48f')
    const handsB = L().rect(ARC - 1, floorY - 22 + 7, 1, 2, '#e9b48f').rect(ARC + 8, floorY - 22 + 8, 1, 2, '#e9b48f')
    body.push(`<g class="player">${pBody.svg()}<g class="bob">${pHead.svg()}</g>${handsA.svg('class="wa"')}${handsB.svg('class="wb"')}</g>`)
    late.push(`<g class="walk1"><g class="w1l">${walkerSvg('L', floorY - 22)}</g><g class="w1r">${walkerSvg('R', floorY - 22)}</g></g>`)
    const W1 = { car: 200, vend: 160, arc: ARC }
    const st = (a, b) => `animation-timing-function:steps(${Math.max(1, Math.round(Math.abs(a - b) / 2))})`
    const path1 = wk
      ? [[0, W1.car], [24.6, W1.car, W1.arc], [26, W1.arc], [36.4, W1.arc, W1.car], [38.2, W1.car]]
      : [[0, W1.car], [24.6, W1.car, W1.vend], [25.2, W1.vend], [31, W1.vend, W1.arc], [32.2, W1.arc], [36.4, W1.arc, W1.car], [38.2, W1.car]]
    const w1l = wk ? [[24.6, 26]] : [[24.6, 25.2], [31, 32.2]]
    const win = (pairs, extra = '') => `0%{opacity:0}${pairs.map(([a, b]) => `${T40b(a)}%{opacity:1}${T40b(b)}%{opacity:0}`).join('')}${extra}`
    css.push(`.by0{opacity:0;animation:by0 48s steps(1) infinite}@keyframes by0{${win([[25.2, 25.6], [27, 29]])}}
.by1{opacity:0;animation:by1 48s steps(1) infinite}@keyframes by1{${win([[25.6, 27]])}}
.by2{opacity:0;animation:by2 48s steps(1) infinite}@keyframes by2{${win([[29, 31]])}}
.can{opacity:0;animation:can 48s infinite}@keyframes can{0%{opacity:0;transform:translateY(0);animation-timing-function:steps(1)}${T40b(27)}%{opacity:1;transform:translateY(0);animation-timing-function:steps(3)}${T40b(28.4)}%{opacity:1;transform:translateY(3px)}${T40b(28.5)}%{opacity:0;transform:translateY(3px)}100%{opacity:0;transform:translateY(3px)}}
.slot{opacity:0;animation:slot 48s steps(1) infinite}@keyframes slot{${win([[28.4, 29]])}}
.player{opacity:0;animation:player 48s steps(1) infinite}@keyframes player{${win([[wk ? 26 : 32.2, 36.4]])}}
.walk1{animation:walk1 48s infinite}@keyframes walk1{${path1.map(([t, v, to]) => `${T40b(t)}%{transform:translateX(${v}px)${to !== undefined ? `;${st(v, to)}` : ''}}`).join('')}100%{transform:translateX(${W1.car}px)}}
.w1l{opacity:0;animation:w1l 48s steps(1) infinite}@keyframes w1l{${win(w1l)}}
.w1r{opacity:0;animation:w1r 48s steps(1) infinite}@keyframes w1r{${win([[36.4, 38.2]])}}`)
    defs.push(`<clipPath id="s1clip"><rect x="${s1.x}" y="${s1.y}" width="30" height="18"/></clipPath>`)
    css.push(`.drop{animation:drop 2.4s infinite}
@keyframes drop{0%{transform:translateY(0);animation-timing-function:steps(3)}60%{transform:translateY(9px)}100%{transform:translateY(9px)}}
.rg0{animation:rg 1.8s steps(1) infinite}.rg1{animation:rg 1.8s steps(1) -1.2s infinite}.rg2{animation:rg 1.8s steps(1) -.6s infinite}
@keyframes rg{0%{opacity:1}33.3%{opacity:0}}
.scroll{animation:scroll .8s steps(4) infinite}@keyframes scroll{from{transform:translateX(0)}to{transform:translateX(-4px)}}
.shot{animation:shot .9s steps(6) infinite}@keyframes shot{from{transform:translateX(0)}to{transform:translateX(12px)}}
.hit{animation:hit .9s steps(1) infinite}@keyframes hit{0%{opacity:1}80%{opacity:.2}}
.press{animation:bl 1.2s steps(1) infinite}.heart{animation:bl 1.2s steps(1) -.6s infinite}`)
  }


  const car = L()
  const cy = 300
  car.sprite(0, cy, [
    '.....kkkkkkkk.........',
    '....kwwwkkwwwk........',
    '...kwwwwkkwwwwk.......',
    'kkkrrrrrrrrrrrrrrrrk..',
    'yrrrrrrrrrrrrrrrrrrrr.',
    'krrrrrrrrrrrrrrrrrrrrR',
    'kkk..kkk.......kkk..kk',
    '....kgggk.....kgggk...',
    '.....kkk.......kkk....',
  ].map(s => s.split('').reverse().join('')), { k: '#141022', w: '#8fd8ff', r: '#e0794f', R: '#ff3b3b', y: '#fff2a8', g: '#5b5f7a' })

  const street = L()
  street.rect(0, 292, W, 1, '#6e6690').rect(0, 293, W, 7, (x, y) => (x % 12 === 0 ? '#3e3756' : '#4a4262')).rect(0, 300, W, 2, '#7a729a')
  street.rect(0, 302, W, 10, '#1a1629')
  for (let x = 4; x < W; x += 16) street.rect(x, 307, 8, 1, '#b9a456')
  const lampPost = L()
  lampPost.rect(4, 254, 1, 38, '#2c2a40').rect(4, 254, 7, 1, '#2c2a40').rect(8, 255, 4, 1, P.lamp ? '#fff2a8' : '#8a8a7a')
  if (P.lamp) for (let y = 256; y < 300; y++) for (let x = 2; x < 20; x++) if (Math.abs(x - 10) < (y - 254) * 0.25 && dith(x, y, 0.22)) lampPost.set(x, y, '#ffe9a840')

  const CY = 48
  const pct = s => +((s / CY) * 100).toFixed(2)
  const kf = (pairs, unit = 'px', prop = v => `transform:translateY(${v}${unit})`) => pairs.map(([p, v, st]) => `${p}%{${prop(v)}${st ? `;animation-timing-function:steps(${st})` : ''}}`).join('')
  const elev = L()
  const CAR_H = 34
  const ex = shaft.x + 3, ey = 104 + 56 - CAR_H
  elev.rect(ex + 18, ey - 200, 1, 197, '#4a4560').rect(ex + 20, ey - 200, 1, 197, '#3a3550')
  elev.rect(ex + 1, ey - 3, 22, 2, '#4a4f6e').rect(ex + 1, ey - 3, 22, 1, '#6a6f90')
  elev.disc(ex + 19, ey - 5, 2, '#8a8fb0').set(ex + 19, ey - 5, '#3a3550')
  for (const [gx, gy] of [[-1, 3], [24, 3], [-1, 26], [24, 26]]) elev.rect(ex + gx, ey + gy, 1, 4, '#8a8fb0')
  elev.rect(ex, ey, 24, CAR_H, '#6a6f90').rect(ex, ey, 24, 1, '#a3a8c6').rect(ex, ey + CAR_H - 3, 24, 2, '#4a4f6e').rect(ex, ey + CAR_H - 1, 24, 1, '#2e3248')
  elev.rect(ex + 1, ey + 1, 1, CAR_H - 3, '#8a8fb0').rect(ex + 22, ey + 1, 1, CAR_H - 3, '#4a4f6e')
  const inside = { x: ex + 2, y: ey + 3, w: 20, h: CAR_H - 6 }
  elev.rect(inside.x, inside.y, inside.w, inside.h, (x, y) => (dith(x, y, (y - inside.y) / 50) ? '#e3c486' : '#f2d9a0'))
  elev.rect(inside.x, inside.y, inside.w, 1, '#fff6d8').rect(inside.x + 6, inside.y, 8, 1, '#ffffff')
  elev.rect(inside.x, inside.y + 14, inside.w, 1, '#b08850')
  elev.rect(inside.x, inside.y + inside.h - 2, inside.w, 2, '#8a6a4a')
  elev.sprite(inside.x + 14, inside.y + inside.h - 7, ['k...k', 'kkkkk', 'kekek', 'kkkkk', '.kkk.'], { k: '#1a1420', e: '#c6f56a' })
  const meRide = { h: '#24161a', s: '#e9b48f', e: '#1a1020', b: '#3d7fb8', B: '#2b5d8a', p: '#2a2a44', k: '#151522' }
  const riderRows = [
    '.....hhhh..', '....hhhhhh.', '....sshhhh.', '....seshhh.', '....sssshh.', '......ss...',
    '.....bbbb..', '....bbbbbb.', '....bbbbbb.', '....bbbbbb.', '....bbbbbB.', '....bbbbbs.', '.....bbbb..',
    '.....pppp..', '.....pppp..', '......pp...', '......pp...', '......pp...', '......pp...', '......pp...', '......pp...', '.....kkkk..',
  ]
  const rider = L().sprite(inside.x - 3, inside.y + inside.h - 2 - riderRows.length, riderRows, meRide)
  const doorL = L(), doorR = L()
  const dh = inside.h - 2
  doorL.rect(inside.x, inside.y, 10, dh, '#b9bed8').rect(inside.x + 9, inside.y, 1, dh, '#8a8fb0').rect(inside.x + 2, inside.y + 4, 1, dh - 10, '#dde1f2')
  doorR.rect(inside.x + 10, inside.y, 10, dh, '#b9bed8').rect(inside.x + 10, inside.y, 1, dh, '#8a8fb0').rect(inside.x + 17, inside.y + 4, 1, dh - 10, '#dde1f2')
  defs.push(`<clipPath id="carclip"><rect x="${inside.x}" y="${inside.y}" width="${inside.w}" height="${inside.h}"/></clipPath>`)
  const stops = [[7.4, 9.6], [20, 21.8], [24.2, 25.8], [37.6, 38.8], [41.1, 43]]
  const doorKf = d => {
    const pairs = [[0, 0]]
    for (const [a, b] of stops) pairs.push([pct(a), 0, 5], [pct(a + 0.4), d], [pct(b - 0.4), d, 5], [pct(b), 0])
    pairs.push([100, 0])
    return kf(pairs, 'px', v => `transform:translateX(${v}px)`)
  }
  css.push(`.dl{animation:dl ${CY}s infinite}.dr{animation:dr ${CY}s infinite}@keyframes dl{${doorKf(-10)}}@keyframes dr{${doorKf(10)}}`)
  css.push(`.rider{opacity:0;animation:rider ${CY}s steps(1) infinite}@keyframes rider{0%{opacity:0}${pct(21.5)}%{opacity:1}${pct(24.6)}%{opacity:0}${pct(38.2)}%{opacity:1}${pct(41.5)}%{opacity:0}}`)
  const liftPath = [[0, 0], [pct(5), 0, 32], [pct(7), 64], [pct(10), 64, 32], [pct(12), 0], [pct(22), 0, 64], [pct(24), 128], [pct(38.9), 128, 64], [pct(40.9), 0], [100, 0]]
  css.push(`.lift{animation:lift ${CY}s infinite}.cw{animation:cw ${CY}s infinite}@keyframes lift{${kf(liftPath)}}@keyframes cw{${kf(liftPath.map(([p, v, s]) => [p, -v, s]))}}`)

  const liftExtras = []
  const atFloor = [
    `0%{opacity:1}${pct(5)}%{opacity:0}${pct(12)}%{opacity:1}${pct(22)}%{opacity:0}${pct(40.9)}%{opacity:1}`,
    `0%{opacity:0}${pct(7)}%{opacity:1}${pct(10)}%{opacity:0}`,
    `0%{opacity:0}${pct(24)}%{opacity:1}${pct(38.9)}%{opacity:0}`,
  ]
  const arrive = [[12, 40.9], [7], [24]]
  floors.forEach((y0, k) => {
    const lit = L()
    lit.rect(shaft.x + 3, y0 + 4, 13, 9, '#3a2f5a').frame(shaft.x + 3, y0 + 4, 13, 9, C.gold).text(`${3 - k}F`, shaft.x + 6, y0 + 6, '#fff4d6')
    lit.set(187, y0 + 37, C.green).set(187, y0 + 38, '#3a9a4a')
    liftExtras.push(lit.svg(`class="fl${k}"`))
    css.push(`.fl${k}{animation:fl${k} ${CY}s steps(1) infinite}@keyframes fl${k}{${atFloor[k]}}`)
    const ding = L().sprite(shaft.x + 17, y0 + 5, ['..y..', '.yyy.', '.yyy.', 'yyyyy', '..y..'], { y: C.gold })
    liftExtras.push(ding.svg(`class="dg${k}"`))
    css.push(`.dg${k}{opacity:0;animation:dg${k} ${CY}s steps(1) infinite}@keyframes dg${k}{0%{opacity:0}${arrive[k].map(t => `${pct(t)}%{opacity:1}${pct(t + 1.2)}%{opacity:0}`).join('')}}`)
  })
  const wc = { x: mach.x + 7, y: mach.y + 8 }
  const spokeA = L(), spokeB = L()
  for (let d = -2; d <= 2; d++) spokeA.set(wc.x + d, wc.y, '#8a8fb0').set(wc.x, wc.y + d, '#8a8fb0')
  for (const d of [-2, -1, 1, 2]) spokeB.set(wc.x + d, wc.y + d, '#8a8fb0').set(wc.x + d, wc.y - d, '#8a8fb0')
  liftExtras.push(spokeA.svg(), `<g class="mv"><g class="spin">${spokeB.svg()}</g></g>`)
  css.push(`.mv{opacity:0;animation:mv ${CY}s steps(1) infinite}@keyframes mv{0%{opacity:0}${[[5, 7], [10, 12], [22, 24], [38.9, 40.9]].map(([a, b]) => `${pct(a)}%{opacity:1}${pct(b)}%{opacity:0}`).join('')}}
.spin{animation:tg .25s steps(1) infinite}@keyframes tg{0%{opacity:1}50%{opacity:0}}`)
  const cw = L()
  cw.rect(shaft.x + 24, 270 - 200, 1, 200, '#3a3550').rect(shaft.x + 22, 270, 5, 14, '#55597a').rect(shaft.x + 22, 270, 5, 1, '#7a7f9e')
  defs.push(`<clipPath id="shaftclip"><rect x="${shaft.x}" y="104" width="${shaft.w}" height="188"/></clipPath>`)
  body.push(`<g clip-path="url(#shaftclip)"><g class="lift">${elev.svg()}${rider.svg('class="rider"')}<g clip-path="url(#carclip)"><g class="dl">${doorL.svg()}</g><g class="dr">${doorR.svg()}</g></g></g><g class="cw">${cw.svg()}</g></g>`)
  body.push(...liftExtras, ...late)

  body.push(street.svg(), lampPost.svg())
  body.push(`<g class="car">${car.svg()}</g>`)
  css.push(`.car{animation:car 16s infinite;transform:translateX(-30px)}
@keyframes car{0%{transform:translateX(-30px);animation-timing-function:steps(90)}22%{transform:translateX(250px)}100%{transform:translateX(250px)}}`)

  const cats = L()
  const shelfTop = 104 + 30
  cats.sprite(164, shelfTop - 5, [
    '.o.o........',
    '.ooo...ssoo.',
    'ocooc.ooosoo',
    'owwoooooooooo',
    '.oooooooooot.',
  ], { o: '#e8964a', s: '#b8662a', c: '#5a2a14', w: '#fff1dc', t: '#b8662a' })
  const zz = [L().text('Z', 177, shelfTop - 10, '#c9c3e6'), L().text('Z', 181, shelfTop - 12, '#8f86cf')]
  body.push(cats.svg(), zz[0].svg('class="z1"'), zz[1].svg('class="z2"'))
  css.push('.z1{animation:bl 2.4s steps(1) infinite}.z2{animation:bl 2.4s steps(1) -1.2s infinite}')

  const walkPal = { k: '#9aa0bd', d: '#5b5f7a', e: '#c6f56a', p: '#f2a0b0' }
  const walkY = 168 + 49
  const catA = L().sprite(20, walkY, [
    '.........d.d',
    'd........kkk',
    '.d.kkkkkkkek',
    '..kkkkkkkkkp',
    '..kkkkkkkk..',
    '..k.k...k.k.',
    '..d.d...d.d.',
  ], walkPal)
  const catB = L().sprite(20, walkY, [
    '.........d.d',
    'd........kkk',
    '.d.kkkkkkkek',
    '..kkkkkkkkkp',
    '..kkkkkkkk..',
    '...kk...kk..',
    '...dd...dd..',
  ], walkPal)
  const catFlip = rows => rows.map(r => [...r].reverse().join(''))
  const catRows = [['.........d.d', 'd........kkk', '.d.kkkkkkkek', '..kkkkkkkkkp', '..kkkkkkkk..', '..k.k...k.k.', '..d.d...d.d.'], ['.........d.d', 'd........kkk', '.d.kkkkkkkek', '..kkkkkkkkkp', '..kkkkkkkk..', '...kk...kk..', '...dd...dd..']]
  const catL = catRows.map(r => L().sprite(20, walkY, catFlip(r), walkPal))
  body.push(`<g class="stroll"><g class="cr">${catA.svg('class="wa"')}${catB.svg('class="wb"')}</g><g class="cl">${catL[0].svg('class="wa"')}${catL[1].svg('class="wb"')}</g></g>`)
  css.push(`.stroll{animation:stroll 24s infinite}@keyframes stroll{0%{transform:translateX(0);animation-timing-function:steps(70)}42%{transform:translateX(140px)}50%{transform:translateX(140px);animation-timing-function:steps(70)}92%{transform:translateX(0)}100%{transform:translateX(0)}}
.cr{animation:cr 24s steps(1) infinite}@keyframes cr{0%{opacity:1}46%{opacity:0}96%{opacity:1}}
.cl{opacity:0;animation:cl 24s steps(1) infinite}@keyframes cl{0%{opacity:0}46%{opacity:1}96%{opacity:0}}`)

  const vendCat = L().sprite(169, 232 + 30 - 8, [
    '.w...w..',
    '.ww.ww..',
    '.wwwww..',
    '.wkwkw..',
    '.wwpww..',
    '..wwoo..',
    '.wwwooo.',
    '.wwwwww.',
  ], { w: '#f4f0f8', k: '#1a1020', p: '#f2a0b0', o: '#e8964a' })
  const vTailA = L().sprite(175, 232 + 30 - 6, ['..o', '.o.', 'o..', 'o..'], { o: '#e8964a' })
  const vTailB = L().sprite(175, 232 + 30 - 4, ['...o', '..o.', '.o..'], { o: '#e8964a' })
  body.push(vendCat.svg(), vTailA.svg('class="fa"'), vTailB.svg('class="fb"'))

  const ev = scene.event
  const skyX = []
  const flap = (x, y, col) => [L().sprite(x, y, ['#...#', '.#.#.'], { '#': col }), L().sprite(x, y, ['.....', '##.##'], { '#': col })]
  if (!wet && scene.phase !== 'night') {
    const birds = [[0, 22], [9, 18], [16, 24]].map(([dx, y]) => flap(dx, y, scene.phase === 'day' ? '#2a3a5a' : '#3a2448'))
    skyX.push(`<g class="birds">${birds.map(([a, b]) => a.svg('class="fa2"') + b.svg('class="fb2"')).join('')}</g>`)
    css.push(`.birds{animation:birds 26s infinite}@keyframes birds{0%{transform:translateX(-30px);animation-timing-function:steps(135)}70%{transform:translateX(250px)}100%{transform:translateX(250px)}}
.fa2{animation:tg .5s steps(1) infinite}.fb2{animation:tg .5s steps(1) -.25s infinite}`)
  }
  if (!wet && scene.phase !== 'day') {
    const plane = L().rect(0, 0, 9, 1, '#9aa0bd').rect(2, -1, 2, 1, '#9aa0bd').rect(7, 1, 2, 1, '#9aa0bd')
    const lights = L().set(0, 0, '#ff4d5e').set(8, 0, '#6dff8a')
    skyX.push(`<g class="plane" transform="translate(0 34)"><g class="pl">${plane.svg()}${lights.svg('class="spin"')}</g></g>`)
    css.push('.pl{animation:plane 34s infinite}@keyframes plane{0%{transform:translateX(250px);animation-timing-function:steps(135)}60%{transform:translateX(-20px)}100%{transform:translateX(-20px)}}')
  }
  if (!wet && scene.phase === 'night') {
    const ff = [[22, 86], [30, 82], [44, 90], [52, 84], [6, 262], [16, 270], [10, 280], [228 + 4, 270]]
    ff.forEach(([x, y], i) => {
      skyX.push(L().set(x, y, '#d6ff6a').svg(`class="ff ff${i}"`))
      css.push(`.ff${i}{animation:ffly ${2 + (i % 3) * 0.75}s steps(1) ${(i * 0.375).toFixed(3)}s infinite}`)
    })
    css.push('@keyframes ffly{0%{opacity:.1;transform:translate(0,0)}25%{opacity:.6;transform:translate(1px,0)}50%{opacity:1;transform:translate(1px,-1px)}75%{opacity:.4;transform:translate(2px,0)}}')
  }

  if (ev === 'christmas') {
    const bulbs = [L(), L()]
    const cols = ['#ff4d5e', '#6dff8a', '#ffd166', '#5ab8ff']
    const wire = L()
    for (let x = 14, k = 0; x < 226; x += 4, k++) {
      bulbs[k % 2].set(x, 98 + (k % 2), cols[k % 4])
      wire.set(x + 1, 98, '#2a2440').set(x + 2, 98, '#2a2440')
    }
    skyX.push(wire.svg())
    skyX.push(bulbs[0].svg('class="xa"'), bulbs[1].svg('class="xb"'))
    skyX.push(L().rect(cat.x + 1, 89, 5, 2, '#d92f3c').rect(cat.x + 2, 88, 3, 1, '#d92f3c').set(cat.x + 6, 88, '#ffffff').rect(cat.x, 91, 7, 1, '#ffffff').svg())
    css.push('.xa{animation:tg 1s steps(1) infinite}.xb{animation:tg 1s steps(1) -.5s infinite}')
  }
  if (ev === 'halloween') {
    skyX.push(L().sprite(150, 93, ['..g..', '.ooo.', 'ooooo', 'okoko', 'oooko', '.ooo.'].map(r => r.replace(/k/g, 'y')), { g: '#5fbf6a', o: '#ff8a2a', y: '#ffe27a' }).svg('class="pump"'))
    const bats = [[0, 14], [12, 20], [22, 12]].map(([dx, y]) => flap(dx, y, '#120b1a'))
    skyX.push(`<g class="bats">${bats.map(([a, b]) => a.svg('class="fa2"') + b.svg('class="fb2"')).join('')}</g>`)
    css.push(`.pump{animation:bl 1.4s steps(1) infinite}.bats{animation:bats 18s infinite}@keyframes bats{0%{transform:translateX(250px);animation-timing-function:steps(135)}60%{transform:translateX(-30px)}100%{transform:translateX(-30px)}}`)
  }
  if (ev === 'valentine') {
    ;[[56, 30], [118, 24], [182, 34]].forEach(([x, y], i) => {
      skyX.push(L().sprite(x, y, ['.p.p.', 'ppppp', '.ppp.', '..p..'], { p: '#ff6f9e' }).svg(`class="hrt hrt${i}"`))
      css.push(`.hrt${i}{animation:hrt 4s ${i * 1.3}s infinite}`)
    })
    css.push('@keyframes hrt{0%{opacity:0;transform:translateY(8px)}20%{opacity:1}100%{opacity:0;transform:translateY(-14px)}}')
  }
  if (ev === 'lunar') {
    ;[36, 202].forEach((x, i) => {
      skyX.push(`<g class="lan lan${i}">${L().rect(x + 2, 69, 1, 2, '#3d3563').sprite(x, 71, ['.yyy.', 'rrrrr', 'rrrrr', 'rrrrr', '.yyy.', '..y..'], { r: '#e8323c', y: '#ffd166' }).svg()}</g>`)
    })
    css.push('.lan{animation:lan 2.4s steps(1) infinite}.lan1{animation-delay:-1.2s}@keyframes lan{0%{transform:translateX(0)}50%{transform:translateX(1px)}}')
  }
  if (ev === 'newyear') {
    ;[[52, 26, '#ffd166'], [124, 14, '#ff6fae'], [188, 30, '#5fe3c8']].forEach(([cx, cy, col], i) => {
      const frames = [1, 3, 6].map((rad, k) => {
        const l = L()
        for (let a = 0; a < 12; a++) {
          const ang = (a / 12) * Math.PI * 2
          l.set(Math.round(cx + Math.cos(ang) * rad), Math.round(cy + Math.sin(ang) * rad), k === 2 && a % 2 ? '#ffffff' : col)
        }
        return l
      })
      const rocket = L().rect(cx, cy + 10, 1, 3, '#fff4d6')
      skyX.push(`<g class="fw fw${i}">${rocket.svg('class="fwr"')}${frames.map((f, k) => f.svg(`class="fwk${k}"`)).join('')}</g>`)
      css.push(`.fw${i} *{animation-delay:${(i * 0.9).toFixed(1)}s}`)
    })
    css.push(`.fwr{opacity:0;animation:fwr 2.8s steps(1) infinite}@keyframes fwr{0%{opacity:1;transform:translateY(0)}10%{transform:translateY(-4px)}20%{opacity:0}}
.fwk0{opacity:0;animation:fwk0 2.8s steps(1) infinite}@keyframes fwk0{0%{opacity:0}20%{opacity:1}30%{opacity:0}}
.fwk1{opacity:0;animation:fwk1 2.8s steps(1) infinite}@keyframes fwk1{0%{opacity:0}30%{opacity:1}42%{opacity:0}}
.fwk2{opacity:0;animation:fwk2 2.8s steps(1) infinite}@keyframes fwk2{0%{opacity:0}42%{opacity:1}52%{opacity:.4}62%{opacity:0}}`)
  }
  body.push(...skyX)

  if (wet) {
    const drops = L()
    const dr = rng(77)
    for (let k = 0; k < 140; k++) {
      const x = Math.floor(dr() * W), y = Math.floor(dr() * 48)
      for (let ty = -48; ty < H; ty += 48) drops.set(x, ty + y, P.rain).set(x, ty + y + 1, P.rain)
    }
    defs.push(`<clipPath id="outclip"><rect x="0" y="0" width="${W}" height="100"/><rect x="0" y="100" width="12" height="192"/><rect x="228" y="100" width="12" height="192"/><rect x="0" y="292" width="${W}" height="20"/></clipPath>`)
    body.push(`<g clip-path="url(#outclip)" opacity=".7"><g class="pour">${drops.svg()}</g></g>`)
    css.push('.pour{animation:pour .6s steps(12) infinite}@keyframes pour{from{transform:translateY(0)}to{transform:translateY(48px)}}')
  }
  const when = { night: 'night', dusk: 'dusk', day: 'daytime' }[scene.phase]
  return doc(W, H, 4, `Pixel art ${when}${wet ? ', rainy' : ''} scene of a building. A neon sign on the roof reads Marvel Collin, marvelcollin.com, fullstack developer, AI engineer and DevOps. Inside: a desk floor with a sleeping cat, a server room listing the tech stack with live GitHub stats, and an arcade with three game cabinets.`, defs.join(''), css.join('\n'), compose(body, W, H))
}

function about() {
  const W = 240, H = 56
  const r = L()
  r.rect(1, 0, W - 2, H, C.ink).rect(0, 1, W, H - 2, C.ink)
  r.rect(2, 1, W - 4, H - 2, '#cbb8ff').rect(1, 2, W - 2, H - 4, '#cbb8ff')
  r.rect(3, 3, W - 6, H - 6, '#5a4a9a')
  r.rect(4, 4, W - 8, H - 8, (x, y) => (dith(x, y, Math.max(0, 0.35 - (y - 4) / 40)) ? '#1d1840' : '#151233'))
  r.rect(4, H - 5, W - 8, 1, '#0f0c26')
  const pf = { x: 9, y: 9, s: 38 }
  r.rect(pf.x - 1, pf.y - 1, pf.s + 2, pf.s + 2, '#0c0a22').rect(pf.x, pf.y, pf.s, pf.s, '#cbb8ff').rect(pf.x + 1, pf.y + 1, pf.s - 2, pf.s - 2, '#2a2160')
  r.rect(pf.x + 2, pf.y + 2, pf.s - 4, pf.s - 4, (x, y) => (dith(x, y, (y - pf.y) / 60) ? '#3a2b78' : '#2a2160'))
  const face = [
    '................',
    '.....hhhhhh.....',
    '...hhhhHHhhhh...',
    '..hhhhHhhhhhhh..',
    '..hhhhhhhhhhhhh.',
    '.hhhhhhhhhhhhhh.',
    '.hhhsshhhhhsshh.',
    '.hhssssssssssshh',
    '.hsseesssseesh..',
    '..sseesssseesS..',
    '..sppssssssppS..',
    '..sssssmmssssS..',
    '...SsssssssssS..',
    '....SSssssSS....',
    '..BBbbcbbcbbBB..',
    '.BbbbbcbbcbbbbB.',
  ].map(s => s.padEnd(16, '.').slice(0, 16))
  const fpal = { h: '#24161a', H: '#4a3440', s: '#f0bf98', S: '#cf9672', e: '#1a1020', p: '#ef9a9a', m: '#a4484e', b: '#3d7fb8', B: '#2b5d8a', c: '#e8e8f0' }
  r.sprite(pf.x + 3, pf.y + 3, face, fpal, 2)
  const blink = L()
  for (const ex of [3, 10]) blink.rect(pf.x + 3 + ex * 2, pf.y + 3 + 8 * 2, 4, 4, fpal.s).rect(pf.x + 3 + ex * 2, pf.y + 3 + 9 * 2, 4, 1, '#8a5a44')
  const shine = L()
  for (const ex of [3, 10]) shine.rect(pf.x + 3 + ex * 2, pf.y + 3 + 8 * 2, 1, 1, '#ffffff')

  const lines = [
    ["HEY, I'M COLLIN!", C.gold],
    ["NICE TO MEET YOU, LET'S CONNECT! :3", C.text],
  ]
  const tx = 54
  const txt = L()
  const covers = []
  const typeCss = []
  const CYCLE = 30
  let t = 0.625
  lines.forEach(([s, c], i) => {
    const y = 20 + i * 10
    txt.text(s, tx, y, c)
    const dur = s.length * TICK
    covers.push(`<rect class="cv${i}" x="${tx - 1}" y="${y - 1}" width="${W - tx}" height="7" fill="#151233"/>`)
    const a = ((t / CYCLE) * 100).toFixed(2), b = (((t + dur) / CYCLE) * 100).toFixed(2)
    typeCss.push(`.cv${i}{animation:type${i} ${CYCLE}s infinite}@keyframes type${i}{0%{transform:translateX(0)}${a}%{transform:translateX(0);animation-timing-function:steps(${s.length})}${b}%{transform:translateX(${s.length * 4}px)}97%{transform:translateX(${s.length * 4}px);animation-timing-function:steps(1)}100%{transform:translateX(0)}}`)
    t += dur + 0.25
  })
  const arrow = L().sprite(226, 46, ['#####', '.###.', '..#..'], { '#': C.gold })
  const defs = `<clipPath id="tclip"><rect x="${tx - 1}" y="8" width="${W - tx - 6}" height="40"/></clipPath>`
  const css = `${typeCss.join('')}
.arrow{animation:arrow 1s steps(1) ${t.toFixed(2)}s infinite both}@keyframes arrow{0%{opacity:1;transform:translateY(0)}50%{opacity:1;transform:translateY(1px)}}
.blink{opacity:0;animation:eye 4.5s steps(1) 1s infinite}@keyframes eye{0%{opacity:0}92%{opacity:1}96%{opacity:0}}`
  const body = compose([r.svg(), shine.svg()], W, H) + blink.svg('class="blink"') + `<g clip-path="url(#tclip)">${txt.svg()}${covers.join('')}</g>` + arrow.svg('class="arrow"')
  return doc(W, H, 4, "Hey, I'm Collin! Nice to meet you, let's connect! :3", defs, css, body)
}

function button(label, icon, face, shade) {
  const W = 76, H = 20
  const r = L()
  r.rect(1, 0, W - 2, H, C.ink).rect(0, 1, W, H - 2, C.ink)
  r.rect(1, 1, W - 2, H - 3, face).rect(2, 1, W - 4, 1, '#ffffffaa').rect(1, 2, 1, H - 5, '#ffffff66')
  r.rect(1, H - 4, W - 2, 2, shade).rect(W - 2, 2, 1, H - 5, shade)
  const iw = 9, lw = tw(label, F5)
  const x0 = Math.floor((W - iw - 4 - lw) / 2)
  r.sprite(x0, 5, icon, { '#': C.ink, o: face })
  r.text(label, x0 + iw + 4, 5, C.ink, F5)
  const sheen = L()
  for (let y = 1; y < H - 3; y++) for (let k = 0; k < 3; k++) sheen.set(-12 + k + Math.floor((H - y) / 2), y, '#ffffff')
  const defs = `<clipPath id="bclip"><rect x="1" y="1" width="${W - 2}" height="${H - 4}"/></clipPath>`
  const css = `.sh{opacity:.35;animation:sh 5s steps(45) ${(label.length % 3) * 0.7}s infinite}@keyframes sh{0%{transform:translateX(0)}30%{transform:translateX(${W + 14}px)}100%{transform:translateX(${W + 14}px)}}`
  const ptr = pointer(x0 + iw + 4 + lw - 6, 10, 'bp', 1 + (label.length % 3) * 0.8)
  return doc(W, H, 4, label, defs, `${css}\n${ptr.css}`, compose([r.svg()], W, H) + `<g clip-path="url(#bclip)">${sheen.svg('class="sh"')}</g>` + ptr.svg)
}

const ICONS = {
  globe: ['..###....', '.#.#.#...', '#..#..#..', '#######..', '#..#..#..', '.#.#.#...', '..###....'].map(s => '.' + s.slice(0, 8)),
  linkedin: ['#######..', '#o##ooo#.', '#######..', '#o#oo#o#.', '#o#o#oo#.', '#o#o#oo#.', '#######..'].map(s => s.slice(0, 8)),
  mail: ['########.', '##....##.', '#.#..#.#.', '#..##..#.', '#......#.', '########.', '.........'],
}

function card(p, i) {
  const W = 116, H = 60
  const r = L()
  const shell = '#8d88a8', hl = '#b9b4d2', sh = '#635e80', ol = C.ink
  r.rect(2, 0, W - 4, H, ol).rect(0, 2, W, H - 8, ol).rect(1, 1, W - 2, H - 6, ol)
  r.rect(4, H - 6, W - 8, 6, ol)
  r.rect(2, 1, W - 4, H - 8, shell).rect(1, 2, W - 2, H - 10, shell).rect(5, H - 7, W - 10, 6, shell)
  r.rect(2, 1, W - 4, 1, hl).rect(1, 2, 1, H - 10, hl)
  r.rect(W - 2, 2, 1, H - 10, sh).rect(5, H - 2, W - 10, 1, sh)
  for (let k = 0; k < 3; k++) r.rect(10, 3 + k * 2, W - 20, 1, k % 2 ? hl : sh)
  r.sprite(Math.floor(W / 2) - 2, H - 6, ['#####', '.###.', '..#..'], { '#': sh })
  const lb = { x: 6, y: 10, w: W - 12, h: 42 }
  r.rect(lb.x - 1, lb.y - 1, lb.w + 2, lb.h + 2, sh)
  r.rect(lb.x, lb.y, lb.w, lb.h, (x, y) => (dith(x, y, (y - lb.y) / (lb.h * 1.6)) ? p.dark : p.color))
  r.rect(lb.x, lb.y, lb.w, 1, '#ffffff55')
  r.rect(lb.x + 3, lb.y + 3, 18, 18, '#00000040').rect(lb.x + 4, lb.y + 4, 16, 16, '#120d24')
  r.sprite(lb.x + 4, lb.y + 4, p.icon.map(s => s.padEnd(16, '.')), p.pal)
  r.text(p.title, lb.x + 26, lb.y + 5, '#00000066', F5).text(p.title, lb.x + 25, lb.y + 4, '#ffffff', F5)
  r.text(p.kind, lb.x + 25, lb.y + 14, '#ffffffcc')
  p.desc.forEach((d, k) => r.text(d, lb.x + 4, lb.y + 24 + k * 7, '#ffffff'))
  r.rect(lb.x, lb.y + lb.h - 1, lb.w, 1, '#00000055')
  const stars = data.repoStars?.[p.repo] ?? p.stars
  const st = `${stars}`
  r.rect(lb.x + lb.w - 14 - tw(st), lb.y + 13, tw(st) + 11, 7, '#00000055')
  r.sprite(lb.x + lb.w - 12 - tw(st), lb.y + 14, ['..#..', '.###.', '#####', '.###.', '.#.#.'], { '#': C.gold })
  r.text(st, lb.x + lb.w - 5 - tw(st), lb.y + 14, C.gold)
  return doc(W, H, 4, `${p.title}: ${p.desc.join(' ').toLowerCase()}`, '', '', compose([r.svg()], W, H))
}

const PROJECTS = [
  {
    file: 'tetrimosuv', repo: 'tetriMosuV', title: 'TETRIMOSUV', kind: 'THREE.JS GAME', stars: 18, color: '#6a4fe0', dark: '#4a34b0',
    desc: ['3D TETRIS MEETS OSU!,', 'PLAYABLE IN THE BROWSER'],
    icon: ['................', '..aaa...........', '..aaa...........', '..aaabbbbbb.....', '..aaabbbbbb.....', '..aaabbbbbb.....', '.....bbb........', '.....bbb.....pp.', '.....bbb....p..p', '.ccc........p..p', '.ccc.........pp.', '.cccccc.........', '.cccccc.........', '.cccccc.ddddddd.', '........ddddddd.', '................'],
    pal: { a: '#5fe3c0', b: '#ffd166', c: '#ff7ab6', d: '#8ab4ff', p: '#ffffff' },
  },
  {
    file: 'claudedeck', repo: 'ClaudeDeck', title: 'CLAUDEDECK', kind: 'CLAUDE MOD · TS', stars: 8, color: '#d9714a', dark: '#a8512f',
    desc: ['SWITCH CLAUDE ACCOUNTS', 'AND WATCH LIVE USAGE'],
    icon: ['................', '......wwwwwww...', '......wkkkkkw...', '...wwwwwwwkkw...', '...wkkkkkwkkw...', 'wwwwwwwwkwkkw...', 'woooooowkwkkw...', 'wo....owkwkkw...', 'wo.oo.owkwwww...', 'wo....owkw......', 'woooooowkw......', 'wo.oo.owww......', 'woooooow........', 'wwwwwwww........', '................', '................'],
    pal: { w: '#ffe8d6', k: '#c96a44', o: '#ffb07c' },
  },
  {
    file: 'overleaf-mcp', repo: 'overleaf-claude-mcp', title: 'OVERLEAF MCP', kind: 'MCP SERVER · TS', stars: 7, color: '#3a9a62', dark: '#2a7449',
    desc: ['CLAUDE READS, EDITS AND', 'COMPILES LATEX PROJECTS'],
    icon: ['................', '..........ggg...', '........ggGGg...', '......ggGGGgg...', '.....gGGGGgg....', '....gGGGggg.....', '...gGGgg.g......', '...gGgg.g.......', '..gGg..g........', '..gg..g.........', '.....g..........', '....g...........', '...g............', '..g.............', '................', '................'],
    pal: { g: '#7ee08f', G: '#c8ffd0' },
  },
  {
    file: 'kd-quant', repo: 'knowledge-distillation-quantization', title: 'KD + QUANT', kind: 'LLM RESEARCH', stars: 4, color: '#3784c8', dark: '#265f96',
    desc: ['DISTILL AND QUANTIZE', 'LLMS FOR REASONING'],
    icon: ['................', '..bbbb..........', '.bwwwwb.........', 'bwwbbwwb........', 'bwbwwbwb........', 'bwwbbwwb........', '.bwwwwb.........', '..bbbb.yy.......', '.........yy.....', '...........yy...', '...........sss..', '..........swwws.', '..........swbws.', '..........swwws.', '...........sss..', '................'],
    pal: { b: '#8ab4ff', w: '#d8e8ff', y: '#ffd166', s: '#5fe3c0' },
  },
  {
    file: 'misvord', repo: 'MisVord', title: 'MISVORD', kind: 'WEB APP · PHP', stars: 4, color: '#c84a74', dark: '#963456',
    desc: ['DISCORD-STYLE CHAT ON A', 'HOMEMADE PHP FRAMEWORK'],
    icon: ['................', '................', '..wwwwwwwwwwww..', '.wwwwwwwwwwwwww.', '.wwwwwwwwwwwwww.', '.wwkkwwkkwwkkww.', '.wwkkwwkkwwkkww.', '.wwwwwwwwwwwwww.', '.wwwwwwwwwwwwww.', '..wwwwwwwwwwww..', '....www.........', '...ww...........', '..w.............', '................', '................', '................'],
    pal: { w: '#ffd6e6', k: '#c84a74' },
  },
  {
    file: 'metalvlug', repo: 'MetalVlug', title: 'METALVLUG', kind: 'GAME · TS', stars: 1, color: '#b08a1e', dark: '#836614',
    desc: ['RUN AND GUN ARCADE', 'SHOOTER IN THE BROWSER'],
    icon: ['................', '................', '................', '......gggg......', '.....gggggg.....', '.....gggggggmmmm', '...gggggggggg...', '..gggggggggggg..', '.dddddddddddddd.', 'dkkdkkdkkdkkdkkd', 'dkkdkkdkkdkkdkkd', '.dddddddddddddd.', '................', '................', '................', '................'],
    pal: { g: '#8fbf5a', d: '#4a5a2a', k: '#2a2a1a', m: '#c9cfe8' },
  },
]

function icon() {
  const W = 32
  const r = L()
  r.rect(2, 0, W - 4, W, C.ink).rect(0, 2, W, W - 4, C.ink).rect(1, 1, W - 2, W - 2, C.ink)
  r.rect(1, 1, W - 2, W - 2, (x, y) => (dith(x, y, Math.max(0, (y - 14) / 26)) ? '#2e1f66' : '#120f35'))
  for (const [x, y] of [[5, 5], [26, 4], [22, 9], [7, 25], [27, 22]]) r.set(x, y, '#fff4d6')
  const glyph = L().text('M', 8, 6, C.pink, F5, 3)
  const core = L()
  F5.g.M.split('/').forEach((row, j) => [...row].forEach((bit, k) => { if (bit === '#') core.set(9 + k * 3, 7 + j * 3, '#ffd3e7') }))
  const body = compose([r.svg(), bloom(glyph, '#ff5fa2').svg(), glyph.svg(), core.svg()], W, W)
  return doc(W, W, 8, 'MC', '', '', body)
}

export function githubRank({ commits = 0, prs = 0, issues = 0, reviews = 0, stars = 0, followers = 0 }) {
  const exp = x => 1 - 2 ** -x
  const logn = x => x / (1 + x)
  const score = 2 * exp(commits / 250) + 3 * exp(prs / 50) + exp(issues / 25) + exp(reviews / 2) + 4 * logn(stars / 50) + logn(followers / 10)
  const percentile = (1 - score / 12) * 100
  const levels = ['S', 'A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C']
  const level = levels[[1, 12.5, 25, 37.5, 50, 62.5, 75, 87.5, 100].findIndex(t => percentile <= t)]
  return { level, percentile }
}

function stats() {
  const W = 240, H = 70
  const r = L()
  r.rect(1, 0, W - 2, H, C.ink).rect(0, 1, W, H - 2, C.ink)
  r.rect(2, 1, W - 4, H - 2, '#cbb8ff').rect(1, 2, W - 2, H - 4, '#cbb8ff')
  r.rect(3, 3, W - 6, H - 6, '#5a4a9a')
  r.rect(4, 4, W - 8, H - 8, (x, y) => (y % 2 === 0 ? '#120f2b' : '#151233'))
  r.text('GITHUB HIGH SCORE', 10, 8, C.gold)
  r.rect(10, 15, tw('GITHUB HIGH SCORE'), 1, '#5a4a9a')
  const fmt = n => Number(n || 0).toLocaleString('en-US')
  const rows = [
    ['STARS EARNED', data.stars],
    ['COMMITS (LAST YEAR)', data.commits],
    ['PULL REQUESTS', data.prs],
    ['ISSUES', data.issues],
    ['CONTRIBUTED TO', data.contributedTo],
    ['FOLLOWERS', data.followers],
  ]
  const colR = 150
  rows.forEach(([label, value], i) => {
    const y = 19 + i * 7
    r.text(label, 10, y, C.text)
    const v = fmt(value)
    const vx = colR - tw(v)
    for (let x = 10 + tw(label) + 3; x < vx - 3; x += 2) r.set(x, y + 4, '#5a4a9a')
    r.text(v, vx, y, C.teal)
  })
  const { level, percentile } = githubRank(data)
  const cx = 194, cy = 33, R0 = 17, R1 = 20
  const lit = Math.max(0, Math.min(1, (100 - percentile) / 100))
  const ring = Array.from({ length: 10 }, () => L())
  for (let y = -R1; y <= R1; y++) for (let x = -R1; x <= R1; x++) {
    const d = Math.hypot(x, y)
    if (d < R0 - 0.5 || d > R1 + 0.4) continue
    const a = ((Math.atan2(x, -y) / (2 * Math.PI)) + 1) % 1
    if (a <= lit) ring[Math.min(9, Math.floor((a / lit) * 10))].set(cx + x, cy + y, d > R1 - 1 ? '#ff8fc0' : C.pink)
    else r.set(cx + x, cy + y, '#2a2350')
  }
  const lvW = tw(level, F5, 2)
  const letter = L().text(level, cx - Math.floor(lvW / 2), cy - 7, C.gold, F5, 2)
  const top = `TOP ${Math.max(1, Math.round(percentile))}%`
  r.text(top, cx - Math.floor(tw(top) / 2), cy + R1 + 4, C.dim)
  const defs = ''
  const css = [
    ...ring.map((_, k) => `.rg${k}{animation:on .3s steps(1) ${(0.4 + k * 0.12).toFixed(2)}s both}`),
    `@keyframes on{0%{opacity:0}100%{opacity:1}}`,
    `.lv{animation:lv 4s steps(1) 1.8s infinite both}@keyframes lv{0%{opacity:1}2%{opacity:.2}4%{opacity:1}6%{opacity:.2}8%{opacity:1}}`,
  ].join('\n')
  const body = compose([r.svg()], W, H) + ring.map((l, k) => l.svg(`class="rg${k}"`)).join('') + `<g class="lv">${bloom(letter, '#ffd166').svg()}${letter.svg()}</g>`
  return doc(W, H, 4, `GitHub rank ${level} (top ${Math.round(percentile)}%): ${fmt(data.stars)} stars, ${fmt(data.commits)} commits in the last year, ${fmt(data.prs)} pull requests, ${fmt(data.issues)} issues, contributed to ${fmt(data.contributedTo)} repos, ${fmt(data.followers)} followers.`, defs, css, body)
}

function graph() {
  const W = 240, H = 92
  const r = L()
  r.rect(1, 0, W - 2, H, C.ink).rect(0, 1, W, H - 2, C.ink)
  r.rect(2, 1, W - 4, H - 2, '#cbb8ff').rect(1, 2, W - 2, H - 4, '#cbb8ff')
  r.rect(3, 3, W - 6, H - 6, '#5a4a9a')
  r.rect(4, 4, W - 8, H - 8, (x, y) => (y % 2 === 0 ? '#120f2b' : '#151233'))
  const title = 'CONTRIBUTIONS · LAST 31 DAYS'
  r.text(title, 10, 8, C.gold)
  r.rect(10, 15, tw(title), 1, '#5a4a9a')
  const days = data.daily?.length ? data.daily : Array.from({ length: 31 }, () => ['', 0])
  const peak = Math.max(1, ...days.map(([, c]) => c))
  const step = peak > 100 ? 50 : peak > 40 ? 20 : peak > 20 ? 10 : 5
  const top = Math.ceil(peak / step) * step
  const box = { x: 26, y: 22, w: 204, h: 48 }
  const bottom = box.y + box.h
  for (let k = 0; k <= 4; k++) {
    const v = Math.round((top * k) / 4)
    const y = bottom - Math.round((box.h * k) / 4)
    for (let x = box.x; x < box.x + box.w; x += 2) r.set(x, y, k === 0 ? '#5a4a9a' : '#2a2350')
    const label = `${v}`
    r.text(label, box.x - 3 - tw(label), y - 2, C.dim)
  }
  const pts = days.map(([, c], i) => [box.x + Math.round((i * (box.w - 1)) / (days.length - 1)), bottom - Math.round((c / top) * box.h)])
  const area = L(), line = L(), dots = L()
  const colTop = new Map()
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]
    for (let x = x0; x <= x1; x++) colTop.set(x, Math.min(colTop.get(x) ?? Infinity, Math.round(y0 + ((y1 - y0) * (x - x0)) / Math.max(1, x1 - x0))))
    line.line(x0, y0, x1, y1, C.pink).line(x0, y0 - 1, x1, y1 - 1, '#ff9cc8')
  }
  for (const [x, yTop] of colTop) for (let y = yTop + 1; y < bottom; y++) if (dith(x, y, 0.3 - ((y - yTop) / box.h) * 0.2)) area.set(x, y, '#ff5fa2')
  pts.forEach(([x, y]) => dots.rect(x - 1, y - 1, 3, 3, C.gold).set(x, y, '#fff4d6'))
  days.forEach(([date], i) => {
    if (!date || (i % 5 !== 0 && i !== days.length - 1)) return
    const label = String(Number(date.slice(8, 10)))
    const x = pts[i][0] - Math.floor(tw(label) / 2)
    r.text(label, x, bottom + 4, C.dim).set(pts[i][0], bottom + 1, '#5a4a9a').set(pts[i][0], bottom + 2, '#5a4a9a')
  })
  const total = days.reduce((n, [, c]) => n + c, 0).toLocaleString('en-US')
  r.text(`${total} TOTAL`, W - 10 - tw(`${total} TOTAL`), 8, C.teal)
  const [lx, ly] = pts[pts.length - 1]
  const ping = L().rect(lx - 2, ly - 2, 5, 1, '#ffd166').rect(lx - 2, ly + 2, 5, 1, '#ffd166').rect(lx - 2, ly - 2, 1, 5, '#ffd166').rect(lx + 2, ly - 2, 1, 5, '#ffd166')
  const CYCLE = 20
  const segs = pts.map(() => L())
  const segOf = x => { let k = 0; while (k < pts.length - 1 && x > pts[k][0]) k++; return k }
  for (const layer of [area, line, dots]) for (const [y, row] of layer.rows) for (const [x, c] of row) segs[segOf(x)].set(x, y, c)
  const css = [
    ...segs.map((_, k) => { const a = (((0.4 + k * 0.07) / CYCLE) * 100).toFixed(2); return `.s${k}{animation:s${k} ${CYCLE}s steps(1) infinite}@keyframes s${k}{0%{opacity:0}${a}%{opacity:1}97%{opacity:1}}` }),
    `.ping{animation:ping 1.2s steps(1) infinite}@keyframes ping{0%{opacity:1}50%{opacity:0}}`,
    '.tip,.hl{opacity:0;pointer-events:none}.day:hover .tip,.day:hover .hl{opacity:1}.day{cursor:crosshair}',
  ].join('')
  const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']
  const colW = Math.ceil(box.w / days.length)
  const hover = days.map(([date, c], i) => {
    const [x, y] = pts[i]
    const label = date ? `${MON[Number(date.slice(5, 7)) - 1]} ${Number(date.slice(8, 10))} · ${c}` : `${c}`
    const w = tw(label) + 4
    const tx = Math.max(box.x - 2, Math.min(box.x + box.w - w + 2, x - Math.floor(w / 2)))
    const ty = y - 12 < box.y - 4 ? y + 4 : y - 12
    const tip = L().rect(tx, ty, w, 9, '#0c0a22').frame(tx, ty, w, 9, C.gold).text(label, tx + 2, ty + 2, '#fff4d6')
    const hl = L()
    for (let yy = box.y; yy < bottom; yy += 2) hl.set(x, yy, '#ffd166')
    hl.rect(x - 2, y - 2, 5, 5, '#fff4d6').rect(x - 1, y - 1, 3, 3, C.gold)
    return `<g class="day"><title>${date}: ${c} contributions</title><rect x="${x - Math.floor(colW / 2)}" y="${box.y - 4}" width="${colW}" height="${box.h + 8}" fill="transparent" pointer-events="all"/>${hl.svg('class="hl"')}${tip.svg('class="tip"')}</g>`
  }).join('')
  const body = compose([r.svg()], W, H) + segs.map((l, k) => l.svg(`class="s${k}"`)).join('') + ping.svg('class="ping"') + hover
  const defs = ''
  return doc(W, H, 4, `Pixel line graph of my GitHub contributions over the last 31 days, ${total} in total.`, defs, css, body)
}

function visits() {
  const W = 136, H = 24
  const r = L()
  r.rect(1, 0, W - 2, H, C.ink).rect(0, 1, W, H - 2, C.ink)
  r.rect(2, 1, W - 4, H - 2, '#cbb8ff').rect(1, 2, W - 2, H - 4, '#cbb8ff')
  r.rect(3, 3, W - 6, H - 6, '#5a4a9a')
  r.rect(4, 4, W - 8, H - 8, (x, y) => (y % 2 === 0 ? '#120f2b' : '#151233'))
  r.sprite(9, 9, ['.###.', '#.#.#', '.###.'].map(s => s.replace(/#/g, 'e')), { e: C.teal })
  r.text('VISITORS', 17, 9, C.gold)
  const n = Number.isFinite(data.visits) ? data.visits : null
  const digits = n === null ? '------' : String(n).padStart(6, '0')
  const x0 = W - 8 - digits.length * 9 + 1
  const box = i => ({ x: x0 + i * 9, y: 6 })
  for (let i = 0; i < digits.length; i++) {
    const b = box(i)
    r.rect(b.x, b.y, 8, 12, '#0c0a22').frame(b.x, b.y, 8, 12, '#3a3060')
    if (i < digits.length - 1) r.text(digits[i], b.x + 2, b.y + 3, '#fff4d6', F5, 1)
    r.rect(b.x + 1, b.y + 6, 6, 1, '#00000080')
  }
  const last = box(digits.length - 1)
  const cur = digits[digits.length - 1]
  const prev = n === null ? '-' : String((n + 9) % 10)
  const roll = L().text(prev, last.x + 2, last.y + 3, '#fff4d6', F5, 1).text(cur, last.x + 2, last.y + 15, C.gold, F5, 1)
  const defs = `<clipPath id="vclip"><rect x="${last.x + 1}" y="${last.y + 1}" width="6" height="10"/></clipPath>`
  const css = '.roll{animation:roll .6s steps(6) .6s both}@keyframes roll{from{transform:translateY(0)}to{transform:translateY(-12px)}}'
  const body = compose([r.svg()], W, H) + `<g clip-path="url(#vclip)"><g class="roll">${roll.svg()}</g></g>` + L().rect(last.x + 1, last.y + 6, 6, 1, '#00000080').svg()
  return doc(W, H, 4, n === null ? 'Profile visitors' : `${n.toLocaleString('en-US')} profile visitors`, defs, css, body)
}

const MAKERS = {
  'icon.svg': () => icon(),
  'tower.svg': scene => tower(scene),
  'about.svg': () => about(),
  'stats.svg': () => stats(),
  'graph.svg': () => graph(),
  'visits.svg': () => visits(),
  'btn-portfolio.svg': () => button('PORTFOLIO', ICONS.globe, '#ffc65c', '#c98a2a'),
  'btn-linkedin.svg': () => button('LINKEDIN', ICONS.linkedin, '#5fe3c8', '#2fa892'),
  'btn-email.svg': () => button('EMAIL', ICONS.mail, '#ff8fb8', '#c95a86'),
  ...Object.fromEntries(PROJECTS.map((p, i) => [`card-${p.file}.svg`, () => card(p, i)])),
}

export const NAMES = Object.keys(MAKERS)
export const LIVE = new Set(['tower.svg', 'stats.svg', 'graph.svg', ...NAMES.filter(n => n.startsWith('card-'))])

export function render(name, d, scene = sceneAt()) {
  if (!Object.hasOwn(MAKERS, name)) return null
  STATIC.clear()
  const make = MAKERS[name]
  data = d
  const svg = make(scene)
  if (!svg.startsWith('<svg') || !svg.trimEnd().endsWith('</svg>')) throw new Error(`bad svg ${name}`)
  return svg
}
