import type { ReactNode } from 'react'
import type { ActorDef, Glyph } from './types'
import { ISO_RY, p, planeRect, pts } from './iso'

/**
 * Isometric actor drawings. Each actor is drawn around its ground centre (0,0)
 * and reports `top` (highest y, negative) and `bottom` (lowest y) so the diagram
 * can place chips above and labels below.
 */
export interface ActorShape {
  body: ReactNode
  top: number
  bottom: number
}

interface Faces {
  top: string
  left: string
  right: string
  stroke?: string
}

const neutral: Faces = { top: 'var(--face-top)', left: 'var(--face-left)', right: 'var(--face-right)', stroke: 'var(--face-stroke)' }
const green: Faces = { top: 'var(--brand-300)', left: 'var(--brand-500)', right: 'var(--brand-700)', stroke: 'var(--brand-700)' }
const deep: Faces = { top: 'var(--brand-700)', left: 'var(--brand-900)', right: 'var(--cipher)', stroke: 'var(--brand-900)' }

function Box({ w, d, h, z = 0, f }: { w: number; d: number; h: number; z?: number; f: Faces }) {
  const a = w / 2
  const b = d / 2
  return (
    <g stroke={f.stroke} strokeWidth={1} strokeLinejoin="round">
      <polygon points={pts([p(-a, b, z), p(a, b, z), p(a, b, z + h), p(-a, b, z + h)])} fill={f.left} />
      <polygon points={pts([p(a, b, z), p(a, -b, z), p(a, -b, z + h), p(a, b, z + h)])} fill={f.right} />
      <polygon points={pts([p(-a, -b, z + h), p(a, -b, z + h), p(a, b, z + h), p(-a, b, z + h)])} fill={f.top} />
    </g>
  )
}

/** Regular n-sided prism (hexagonal server pucks). */
function Prism({ r, h, z = 0, n = 6, f }: { r: number; h: number; z?: number; n?: number; f: Faces }) {
  const corners = Array.from({ length: n }, (_, k) => {
    const t = (k * 2 * Math.PI) / n + Math.PI / n
    return [r * Math.cos(t), r * Math.sin(t)] as const
  })
  const sides: ReactNode[] = []
  corners.forEach(([a1, b1], k) => {
    const [a2, b2] = corners[(k + 1) % n]
    const mid = (k * 2 * Math.PI) / n + (2 * Math.PI) / n
    const nx = Math.cos(mid)
    const ny = Math.sin(mid)
    if (nx + ny <= 0.01) return
    sides.push(
      <polygon
        key={k}
        points={pts([p(a1, b1, z), p(a2, b2, z), p(a2, b2, z + h), p(a1, b1, z + h)])}
        fill={nx > ny ? f.right : f.left}
      />,
    )
  })
  return (
    <g stroke={f.stroke} strokeWidth={1} strokeLinejoin="round">
      {sides}
      <polygon points={pts(corners.map(([a, b]) => p(a, b, z + h)))} fill={f.top} />
    </g>
  )
}

function Cylinder({ rx, h, z = 0, f, rings = 0 }: { rx: number; h: number; z?: number; f: Faces; rings?: number }) {
  const ry = rx * ISO_RY
  const yb = -z
  const yt = -z - h
  return (
    <g stroke={f.stroke} strokeWidth={1}>
      <path d={`M ${-rx} ${yt} L ${-rx} ${yb} A ${rx} ${ry} 0 0 0 ${rx} ${yb} L ${rx} ${yt} Z`} fill="url(#cyl-side)" />
      {Array.from({ length: rings }, (_, i) => {
        const y = yt + ((i + 1) * h) / (rings + 1)
        return <path key={i} d={`M ${-rx} ${y} A ${rx} ${ry} 0 0 0 ${rx} ${y}`} fill="none" opacity={0.6} />
      })}
      <ellipse cx={0} cy={yt} rx={rx} ry={ry} fill={f.top} />
    </g>
  )
}

const glyphPaths: Record<Glyph, ReactNode> = {
  key: (
    <>
      <circle cx="8" cy="12" r="4" />
      <path d="M12 12h9M18 12v3M21 12v2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  lock: (
    <>
      <rect x="6" y="11" width="12" height="9" rx="2" />
      <path d="M9 11V8a3 3 0 0 1 6 0v3" />
    </>
  ),
  bell: (
    <>
      <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15Z" />
      <path d="M10 20.5a2 2 0 0 0 4 0" />
    </>
  ),
  image: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2" />
      <circle cx="9" cy="10" r="1.5" />
      <path d="m20 16-5-5-9 8" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  shield: <path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6Z" />,
  antenna: (
    <>
      <path d="M12 21V11" />
      <path d="M8.5 8.5a5 5 0 0 1 7 0M5.5 5.5a9 9 0 0 1 13 0" />
    </>
  ),
  chat: <path d="M4 5h16v11H9l-5 4Z" />,
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  sparkle: (
    <>
      <path d="M11 3.5 12.8 9l5.7 1.8-5.7 1.9L11 18.5 9.2 12.7 3.5 10.8 9.2 9Z" />
      <path d="M18.5 15.5v5M16 18h5" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4Z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" />,
  file: (
    <>
      <path d="M6 3.5h8l4 4V20.5H6Z" />
      <path d="M14 3.5v4h4M9 12.5h6M9 16h6" />
    </>
  ),
  link: (
    <>
      <path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1" />
      <path d="M13.5 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1" />
    </>
  ),
  history: (
    <>
      <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
      <path d="M4.5 4.5V9H9M12 8v4l3 2" />
    </>
  ),
}

/** Round icon badge in screen space. */
export function GlyphBadge({ glyph, x, y, size = 22 }: { glyph: Glyph; x: number; y: number; size?: number }) {
  const s = size / 24
  return (
    <g transform={`translate(${x} ${y})`} className="glyph">
      <circle r={size / 2 + 3} fill="var(--surface)" stroke="var(--brand-500)" strokeWidth={1.5} />
      <g
        transform={`translate(${-size / 2 + size * 0.12} ${-size / 2 + size * 0.12}) scale(${s * 0.76})`}
        fill="none"
        stroke="var(--brand-700)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyphPaths[glyph]}
      </g>
    </g>
  )
}

function phone(def: ActorDef): ActorShape {
  const f = def.tone === 'secondary' ? neutral : green
  const w = 54
  const d = 92
  const h = 9
  return {
    top: p(-w / 2, -d / 2, h)[1],
    bottom: p(w / 2, d / 2)[1],
    body: (
      <>
        <Box w={w} d={d} h={h} f={f} />
        <polygon points={planeRect(-21, 21, -38, 34, h + 0.5)} fill="var(--surface)" stroke={f.stroke} strokeWidth={0.8} />
        {/* chat bars: incoming (grey, left) and outgoing (green, right) */}
        <polygon points={planeRect(-17, 4, -30, -24, h + 1)} fill="var(--face-right)" />
        <polygon points={planeRect(-4, 17, -18, -12, h + 1)} fill="var(--brand-300)" />
        <polygon points={planeRect(-17, 0, -6, 0, h + 1)} fill="var(--face-right)" />
        <polygon points={planeRect(2, 17, 6, 12, h + 1)} fill="var(--brand-300)" />
        <polygon points={planeRect(-15, 15, 24, 30, h + 1)} fill="var(--surface-2)" stroke="var(--border)" strokeWidth={0.6} />
      </>
    ),
  }
}

function laptop(): ActorShape {
  const w = 86
  const d = 58
  const sh = 56
  return {
    top: p(-w / 2, -d / 2, sh + 5)[1],
    bottom: p(w / 2, d / 2)[1],
    body: (
      <>
        <g stroke="var(--face-stroke)" strokeWidth={1} strokeLinejoin="round">
          <polygon points={pts([p(-w / 2, -d / 2, 5), p(w / 2, -d / 2, 5), p(w / 2, -d / 2, sh + 5), p(-w / 2, -d / 2, sh + 5)])} fill="var(--face-left)" />
          <polygon points={pts([p(-w / 2 + 5, -d / 2 + 0.5, 10), p(w / 2 - 5, -d / 2 + 0.5, 10), p(w / 2 - 5, -d / 2 + 0.5, sh), p(-w / 2 + 5, -d / 2 + 0.5, sh)])} fill="var(--surface)" />
          <polygon points={pts([p(-w / 2 + 12, -d / 2 + 1, sh - 14), p(w / 2 - 30, -d / 2 + 1, sh - 14), p(w / 2 - 30, -d / 2 + 1, sh - 20), p(-w / 2 + 12, -d / 2 + 1, sh - 20)])} fill="var(--face-right)" stroke="none" />
          <polygon points={pts([p(-w / 2 + 30, -d / 2 + 1, sh - 26), p(w / 2 - 12, -d / 2 + 1, sh - 26), p(w / 2 - 12, -d / 2 + 1, sh - 32), p(-w / 2 + 30, -d / 2 + 1, sh - 32)])} fill="var(--brand-300)" stroke="none" />
        </g>
        <Box w={w} d={d} h={5} f={neutral} />
        <polygon points={planeRect(-34, 34, -22, 6, 5.5)} fill="var(--surface-2)" />
      </>
    ),
  }
}

function server(): ActorShape {
  const r = 44
  const puck = 13
  const gap = 5
  return {
    top: -(3 * puck + 2 * gap) - r * 0.72,
    bottom: r * 0.72,
    body: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Prism r={r} h={puck} z={i * (puck + gap)} f={neutral} />
            {/* status light on each puck */}
            <circle cx={p(r * 0.62, r * 0.62, i * (puck + gap) + puck / 2)[0] - 14} cy={p(r * 0.62, r * 0.62, i * (puck + gap) + puck / 2)[1] - 3} r={2.2} fill="var(--brand-500)" stroke="none" />
          </g>
        ))}
      </>
    ),
  }
}

function database(def: ActorDef): ActorShape {
  const rx = def.small ? 22 : 34
  const h = def.small ? 24 : 46
  return {
    top: -h - rx * ISO_RY,
    bottom: rx * ISO_RY,
    body: <Cylinder rx={rx} h={h} f={neutral} rings={def.small ? 1 : 2} />,
  }
}

function blob(): ActorShape {
  return {
    top: p(-22, -22, 58)[1],
    bottom: p(30, 30)[1],
    body: (
      <>
        <g transform={`translate(${p(-16, 14)[0]} ${p(-16, 14)[1]})`}>
          <Box w={40} d={40} h={28} f={neutral} />
        </g>
        <g transform={`translate(${p(14, -14)[0]} ${p(14, -14)[1]})`}>
          <Box w={40} d={40} h={28} f={neutral} />
        </g>
        <g transform={`translate(${p(14, 16)[0]} ${p(14, 16)[1]})`}>
          <Box w={40} d={40} h={28} f={neutral} />
        </g>
        <Box w={40} d={40} h={26} z={30} f={{ ...neutral, top: 'var(--surface)' }} />
      </>
    ),
  }
}

function cloud(): ActorShape {
  return {
    top: -88,
    bottom: 20,
    body: (
      <>
        <ellipse cx={0} cy={4} rx={46} ry={14} fill="var(--ink)" opacity={0.06} />
        <path
          d="M-44 -26a20 20 0 0 1 12-34 26 26 0 0 1 48-8 20 20 0 0 1 30 18 16 16 0 0 1-4 24Z"
          fill="var(--surface)"
          stroke="var(--face-stroke)"
          strokeWidth={1.2}
          strokeLinejoin="round"
        />
      </>
    ),
  }
}

function vault(): ActorShape {
  const s = 58
  const h = 50
  const [dx, dy] = p(s / 2, 0, h / 2)
  return {
    top: p(-s / 2, -s / 2, h)[1],
    bottom: p(s / 2, s / 2)[1],
    body: (
      <>
        <Box w={s} d={s} h={h} f={deep} />
        <ellipse cx={dx} cy={dy} rx={9} ry={12} transform={`rotate(-30 ${dx} ${dy})`} fill="none" stroke="var(--brand-300)" strokeWidth={2} />
      </>
    ),
  }
}

function push(): ActorShape {
  return {
    top: -58,
    bottom: 34 * ISO_RY,
    body: <Cylinder rx={34} h={8} f={neutral} />,
  }
}

function relay(): ActorShape {
  const [mx, my] = p(0, 0, 18)
  return {
    top: -78,
    bottom: 40 * 0.72,
    body: (
      <>
        <Prism r={40} h={18} f={neutral} />
        <path d={`M ${mx} ${my} V ${my - 46}`} stroke="var(--face-stroke)" strokeWidth={3} strokeLinecap="round" />
        <circle cx={mx} cy={my - 48} r={4} fill="var(--brand-500)" />
      </>
    ),
  }
}

/** A flat street-map tile: location data. */
function map(): ActorShape {
  const s = 92
  const roads = 'var(--surface-2)'
  return {
    top: p(-s / 2, -s / 2, 6)[1],
    bottom: p(s / 2, s / 2)[1],
    body: (
      <>
        <Box w={s} d={s} h={6} f={neutral} />
        <polygon points={planeRect(-s / 2, s / 2, -6, 6, 6.2)} fill={roads} />
        <polygon points={planeRect(10, 20, -s / 2, s / 2, 6.2)} fill={roads} />
        <polygon points={planeRect(-34, -14, -38, -14, 6.4)} fill="var(--brand-100)" />
      </>
    ),
  }
}

/** Dashed outline box: a copy that exists outside the app (screenshot, another camera). */
function outside(): ActorShape {
  const w = 62
  const h = 44
  const a = w / 2
  const dash = { fill: 'var(--surface)', fillOpacity: 0.35, stroke: 'var(--ink-3)', strokeWidth: 1.4, strokeDasharray: '5 4' }
  return {
    top: p(-a, -a, h)[1],
    bottom: p(a, a)[1],
    body: (
      <g strokeLinejoin="round">
        <polygon points={pts([p(-a, a, 0), p(a, a, 0), p(a, a, h), p(-a, a, h)])} {...dash} />
        <polygon points={pts([p(a, a, 0), p(a, -a, 0), p(a, -a, h), p(a, a, h)])} {...dash} />
        <polygon points={pts([p(-a, -a, h), p(a, -a, h), p(a, a, h), p(-a, a, h)])} {...dash} />
      </g>
    ),
  }
}

export function drawActor(def: ActorDef): ActorShape {
  switch (def.kind) {
    case 'phone':
      return phone(def)
    case 'laptop':
      return laptop()
    case 'server':
      return server()
    case 'database':
    case 'keys':
    case 'queue':
      return database(def)
    case 'blob':
      return blob()
    case 'cloud':
      return cloud()
    case 'vault':
      return vault()
    case 'push':
      return push()
    case 'relay':
      return relay()
    case 'map':
      return map()
    case 'outside':
      return outside()
  }
}

/** Default glyph per actor kind (actor can override). */
export function glyphFor(def: ActorDef): Glyph | undefined {
  if (def.glyph) return def.glyph
  switch (def.kind) {
    case 'keys':
      return 'key'
    case 'queue':
      return 'clock'
    case 'blob':
      return 'image'
    case 'vault':
      return 'shield'
    case 'push':
      return 'bell'
    case 'relay':
      return 'antenna'
    case 'map':
      return 'pin'
    case 'outside':
      return 'camera'
    default:
      return undefined
  }
}
