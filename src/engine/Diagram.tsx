import { useEffect, useMemo, useRef, useState } from 'react'
import { drawActor, glyphFor, GlyphBadge, type ActorShape } from './actors'
import { easeInOut, grid, textWidth, wrap } from './iso'
import type { ActorDef, Bubble, Chip, Flow, Lesson, Move, Scene } from './types'

/* ------------------------------------------------------------------ timing */

const HOP = 820 // ms per hop between two actors
const MORPH = 700 // plaintext → ciphertext morph before moves start
const ERASE = 750 // red dissolve after moves finish
const GAP = 160 // pause between sequential phases

interface MoveTiming {
  start: number
  end: number
  path: string[]
}

interface Plan {
  morphEnd: number
  eraseStart: number
  total: number
  moves: Record<string, MoveTiming[]>
}

function planScene(scene: Scene): Plan {
  const chips = scene.chips ?? []
  const morphEnd = chips.some((c) => c.morphFrom) ? MORPH : 0
  let t = morphEnd
  const moves: Record<string, MoveTiming[]> = {}
  for (const phase of scene.animate ?? []) {
    const group: Move[] = Array.isArray(phase) ? phase : [phase]
    let longest = 0
    for (const m of group) {
      const dur = Math.max(1, m.path.length - 1) * HOP
      longest = Math.max(longest, dur)
      ;(moves[m.chip] ??= []).push({ start: t, end: t + dur, path: m.path })
    }
    t += longest + GAP
  }
  const eraseStart = t
  const total = t + (chips.some((c) => c.erased) ? ERASE : 0)
  return { morphEnd, eraseStart, total, moves }
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false)
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const on = () => setReduced(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return reduced
}

/** Elapsed ms for the current step; restarts whenever `key` changes. */
function useClock(total: number, key: string, paused: boolean, reduced: boolean): number {
  const [t, setT] = useState(reduced ? total : 0)
  const ref = useRef(t)
  useEffect(() => {
    ref.current = reduced ? total : 0
    setT(ref.current)
  }, [key, total, reduced])
  useEffect(() => {
    if (paused || reduced) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (ref.current < total) {
        ref.current = Math.min(total, ref.current + dt)
        setT(ref.current)
        raf = requestAnimationFrame(tick)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [key, total, paused, reduced])
  return t
}

/* ------------------------------------------------------------------ layout */

interface Placed {
  def: ActorDef
  x: number
  y: number
  shape: ActorShape
}

const flowColor: Record<Flow, string> = {
  request: 'var(--flow-request)',
  response: 'var(--flow-response)',
  read: 'var(--flow-read)',
  control: 'var(--flow-control)',
  danger: 'var(--flow-danger)',
  media: 'var(--flow-media)',
}

const CHIP_H = 24
const STACK = 29
const BUBBLE_H = 28

/** Callout box beside an actor, raised above any chips or bubble resting on it. */
function noteBox(a: Placed, note: string, scene: Scene) {
  const lines = wrap(note)
  const w = Math.max(...lines.map((l) => textWidth(l, 11))) + 24
  const h = lines.length * 16 + 14
  const n = (scene.chips ?? []).filter((c) => c.at === a.def.id).length
  const lift = scene.bubbles?.[a.def.id] ? BUBBLE_H + 12 : 0
  let bottom = a.y + a.shape.top - 16
  if (n > 0) bottom = a.y + a.shape.top - 18 - lift - (n - 1) * STACK - CHIP_H / 2 - 8
  else if (lift) bottom = a.y + a.shape.top - 10 - BUBBLE_H - 8
  return { lines, w, h, x: a.x + 58, y: bottom - h }
}

/** Ciphertext bars: [x offset, width, y] inside an encrypted chip. */
const SCRAMBLE: [number, number, number][] = [
  [0, 14, -5.5], [17, 9, -5.5], [29, 7, -5.5],
  [0, 8, -1.3], [11, 16, -1.3], [30, 6, -1.3],
  [0, 18, 2.9], [21, 7, 2.9], [31, 5, 2.9],
]
const SCRAMBLE_W = 36

function bubbleWidth(b: Bubble) {
  return Math.max(84, textWidth(b.text, 11) + (b.ticks ? 44 : 24))
}

/* ------------------------------------------------------------------ view */

interface Props {
  lesson: Lesson
  stepIndex: number
  replay: number
  paused: boolean
}

export function Diagram({ lesson, stepIndex, replay, paused }: Props) {
  const step = lesson.steps[stepIndex]
  const scene = step.scene
  const reduced = useReducedMotion()

  const placed = useMemo<Placed[]>(
    () =>
      lesson.actors
        .map((def) => ({ def, ...grid(def.x, def.y), shape: drawActor(def) }))
        .sort((a, b) => a.def.x + a.def.y - (b.def.x + b.def.y)),
    [lesson],
  )
  const byId = useMemo(() => new Map(placed.map((a) => [a.def.id, a])), [placed])

  // A viewBox that fits every step of the lesson, so nothing jumps between steps.
  const viewBox = useMemo(() => {
    let minX = Infinity
    let maxX = -Infinity
    let minY = Infinity
    let maxY = -Infinity
    for (const a of placed) {
      minX = Math.min(minX, a.x - 84)
      maxX = Math.max(maxX, a.x + 84)
      minY = Math.min(minY, a.y + a.shape.top - 96)
      maxY = Math.max(maxY, a.y + a.shape.bottom + 48)
    }
    for (const s of lesson.steps) {
      // Room for the tallest chip stack (plus bubble) above each actor.
      const stacks = new Map<string, number>()
      for (const c of s.scene.chips ?? []) stacks.set(c.at, (stacks.get(c.at) ?? 0) + 1)
      for (const [id, n] of stacks) {
        const a = byId.get(id)
        if (!a) continue
        const lift = s.scene.bubbles?.[id] ? BUBBLE_H + 12 : 0
        minY = Math.min(minY, a.y + a.shape.top - 18 - lift - (n - 1) * STACK - CHIP_H)
      }
      // Bubbles and plain chips can be wider than the actor; keep them inside the frame.
      const widen = (id: string, w: number) => {
        const a = byId.get(id)
        if (!a) return
        minX = Math.min(minX, a.x - w / 2 - 6)
        maxX = Math.max(maxX, a.x + w / 2 + 6)
      }
      for (const [id, b] of Object.entries(s.scene.bubbles ?? {})) widen(id, bubbleWidth(b))
      for (const c of s.scene.chips ?? []) {
        const text = c.encrypted ? c.morphFrom : c.text
        if (text) widen(c.at, textWidth(text, 12) + 28)
      }
      for (const f of s.scene.focus ?? []) {
        const a = byId.get(f.id)
        if (!a || !f.note) continue
        const box = noteBox(a, f.note, s.scene)
        maxX = Math.max(maxX, box.x + box.w + 8)
        minY = Math.min(minY, box.y - 8)
      }
    }
    return `${minX.toFixed(0)} ${minY.toFixed(0)} ${(maxX - minX).toFixed(0)} ${(maxY - minY).toFixed(0)}`
  }, [placed, byId, lesson])

  const plan = useMemo(() => planScene(scene), [scene])
  const t = useClock(plan.total, `${lesson.id}:${stepIndex}:${replay}`, paused, reduced)

  const shown = new Set(scene.show ?? lesson.actors.map((a) => a.id))
  const dimmed = new Set(scene.dim ?? [])
  const focus = new Map((scene.focus ?? []).map((f) => [f.id, f.note]))
  const bubbles = scene.bubbles ?? {}

  /** Point above an actor where chips travel and rest. */
  const anchor = (id: string) => {
    const a = byId.get(id)
    if (!a) return { x: 0, y: 0 }
    const lift = bubbles[id] && shown.has(id) ? BUBBLE_H + 12 : 0
    return { x: a.x, y: a.y + a.shape.top - 18 - lift }
  }

  // Resolve each chip's position for time t.
  type Resolved = { chip: Chip; x: number; y: number; opacity: number; scale: number; moving: boolean; plain: boolean; morph: number }
  const resting = new Map<string, number>()
  const resolved: Resolved[] = []
  for (const chip of scene.chips ?? []) {
    const timeline = plan.moves[chip.id]
    let x: number
    let y: number
    let moving = false
    let opacity = 1
    let restAt: string | undefined

    if (timeline?.length) {
      const first = timeline[0]
      if (t < first.start && first.start > plan.morphEnd) continue // appears when its move begins
      const cur = [...timeline].reverse().find((m) => t >= m.start) ?? first
      if (t < cur.end && t >= cur.start) {
        const elapsed = t - cur.start
        const seg = Math.min(cur.path.length - 2, Math.floor(elapsed / HOP))
        const local = easeInOut(Math.min(1, (elapsed - seg * HOP) / HOP))
        const from = anchor(cur.path[seg])
        const to = anchor(cur.path[seg + 1])
        x = from.x + (to.x - from.x) * local
        // Arc slightly upward while travelling.
        y = from.y + (to.y - from.y) * local - Math.sin(local * Math.PI) * 26
        moving = true
      } else {
        restAt = t < cur.start ? cur.path[0] : cur === timeline[timeline.length - 1] ? chip.at : cur.path[cur.path.length - 1]
      }
    } else {
      restAt = chip.at
    }

    if (restAt) {
      if (!shown.has(restAt)) continue
      const i = resting.get(restAt) ?? 0
      resting.set(restAt, i + 1)
      const a = anchor(restAt)
      x = a.x
      y = a.y - i * STACK
    }

    let scale = 1
    if (chip.erased && t >= plan.eraseStart) {
      const k = plan.total > plan.eraseStart ? (t - plan.eraseStart) / (plan.total - plan.eraseStart) : 1
      opacity = 1 - k
      scale = 1 + 0.35 * k
      if (k >= 1) continue
    }
    const morph = chip.morphFrom ? (plan.morphEnd ? Math.min(1, t / plan.morphEnd) : 1) : 1
    resolved.push({ chip, x: x!, y: y!, opacity, scale, moving, plain: !chip.encrypted, morph })
  }

  return (
    <svg className="diagram" viewBox={viewBox} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`Diagram: ${step.title}`}>
      <defs>
        <linearGradient id="cyl-side" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" style={{ stopColor: 'var(--face-left)' }} />
          <stop offset="0.55" style={{ stopColor: 'var(--face-left)' }} />
          <stop offset="1" style={{ stopColor: 'var(--face-right)' }} />
        </linearGradient>
        <filter id="chip-shadow" x="-20%" y="-40%" width="140%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* links */}
      <g className="links">
        {(scene.links ?? []).map((l, i) => {
          const a = byId.get(l.from)
          const b = byId.get(l.to)
          if (!a || !b || !shown.has(l.from) || !shown.has(l.to)) return null
          return (
            <line
              key={`${l.from}-${l.to}-${i}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={`link ${l.dashed ? 'dashed' : ''}`}
              stroke={l.flow ? flowColor[l.flow] : 'var(--face-stroke)'}
            />
          )
        })}
      </g>

      {/* actors, back to front */}
      {placed.map((a) => {
        const visible = shown.has(a.def.id)
        const isDim = dimmed.has(a.def.id)
        const isFocus = focus.has(a.def.id)
        const glyph = glyphFor(a.def)
        return (
          <g
            key={a.def.id}
            className={`actor ${isDim ? 'dim' : ''} ${visible ? '' : 'hidden'}`}
            transform={`translate(${a.x} ${a.y})`}
            aria-hidden={!visible}
          >
            {isFocus && <ellipse className="focus-glow" cx={0} cy={0} rx={84} ry={84 * 0.58} />}
            <ellipse cx={0} cy={a.shape.bottom * 0.35} rx={58} ry={58 * 0.5} fill="var(--ink)" opacity={0.05} />
            {a.shape.body}
            {glyph && <GlyphBadge glyph={glyph} x={0} y={a.def.kind === 'cloud' ? -50 : a.def.kind === 'push' ? -38 : (a.shape.top + a.shape.bottom) / 2 - 6} />}
            <text className="actor-label" x={0} y={a.shape.bottom + 20} textAnchor="middle">
              {a.def.label}
            </text>
            {a.def.sub && (
              <text className="actor-sub" x={0} y={a.shape.bottom + 34} textAnchor="middle">
                {a.def.sub}
              </text>
            )}
          </g>
        )
      })}

      {/* focus notes */}
      {[...focus].map(([id, note]) => {
        const a = byId.get(id)
        if (!a || !note || !shown.has(id)) return null
        const { lines, w, h, x, y } = noteBox(a, note, scene)
        return (
          <g key={`note-${id}`} className="note">
            <path d={`M ${a.x + 18} ${a.y + a.shape.top + 4} L ${x + 10} ${y + h}`} />
            <rect x={x} y={y} width={w} height={h} rx={8} />
            {lines.map((l, i) => (
              <text key={i} x={x + 12} y={y + 21 + i * 16}>
                {l}
              </text>
            ))}
          </g>
        )
      })}

      {/* chat bubbles */}
      {Object.entries(bubbles).map(([id, b]) => {
        const a = byId.get(id)
        if (!a || !shown.has(id)) return null
        const w = bubbleWidth(b)
        const x = a.x - w / 2
        const y = a.y + a.shape.top - 10 - BUBBLE_H
        return (
          <g key={`bubble-${id}`} className={`bubble ${b.muted ? 'muted' : ''}`}>
            <rect x={x} y={y} width={w} height={BUBBLE_H} rx={10} />
            <path d={`M ${a.x - 6} ${y + BUBBLE_H} l 6 7 l 6 -7`} className="bubble-tail" />
            <text x={x + 12} y={y + 18}>
              {b.text}
            </text>
            {b.ticks && <Ticks state={b.ticks} x={x + w - 26} y={y + 9} />}
          </g>
        )
      })}

      {/* packets */}
      {resolved.map((r) => (
        <ChipView key={r.chip.id} r={r} />
      ))}
    </svg>
  )
}

function Ticks({ state, x, y }: { state: NonNullable<Bubble['ticks']>; x: number; y: number }) {
  if (state === 'pending') {
    return (
      <g transform={`translate(${x + 4} ${y})`} fill="none" stroke="var(--ink-3)" strokeWidth={1.4} strokeLinecap="round">
        <circle cx={6} cy={5.5} r={5} />
        <path d="M6 3v3l2 1" />
      </g>
    )
  }
  const color = state === 'read' ? 'var(--flow-read)' : 'var(--ink-3)'
  const check = 'M0 5.5 3 8.5 9 1.5'
  return (
    <g transform={`translate(${x} ${y + 1})`} fill="none" stroke={color} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
      <path d={check} />
      {state !== 'sent' && <path d={check} transform="translate(5 0)" />}
    </g>
  )
}

function ChipView({
  r,
}: {
  r: { chip: Chip; x: number; y: number; opacity: number; scale: number; moving: boolean; plain: boolean; morph: number }
}) {
  const { chip } = r
  const color = chip.flow ? flowColor[chip.flow] : 'var(--flow-request)'
  const showCipher = chip.encrypted
  const morphing = chip.morphFrom !== undefined && r.morph < 1
  // Any readable part of an encrypted chip's text (e.g. an envelope ID or "photo").
  const label = chip.text.replace(/▒/g, '').trim()
  const cipherW = 24 + SCRAMBLE_W + (label ? 6 + textWidth(label, 11.5) : 0) + 12
  const erasing = chip.erased && r.opacity < 1
  const stroke = erasing ? 'var(--flow-danger)' : color

  const plainFace = (text: string, opacity: number) => {
    const w = textWidth(text, 12) + 28
    return (
      <g opacity={opacity}>
        <rect x={-w / 2} y={-CHIP_H / 2} width={w} height={CHIP_H} rx={CHIP_H / 2} className="chip-plain" stroke={stroke} />
        <circle cx={-w / 2 + 10} cy={0} r={3.2} fill={color} />
        <text x={5} y={4} textAnchor="middle" className="chip-text">
          {text}
        </text>
      </g>
    )
  }

  return (
    <g
      className={`chip ${r.moving ? 'moving' : ''} ${erasing ? 'erasing' : ''}`}
      transform={`translate(${r.x.toFixed(1)} ${r.y.toFixed(1)}) scale(${r.scale})`}
      opacity={r.opacity}
      filter="url(#chip-shadow)"
    >
      {/* morph source fades out: plaintext → ciphertext, or old text → new text */}
      {morphing && plainFace(chip.morphFrom!, 1 - r.morph)}
      {!showCipher && plainFace(chip.text, chip.morphFrom !== undefined ? r.morph : 1)}
      {showCipher && (
        <g opacity={r.morph}>
          <rect x={-cipherW / 2} y={-CHIP_H / 2} width={cipherW} height={CHIP_H} rx={CHIP_H / 2} className="chip-cipher" stroke={erasing ? 'var(--flow-danger)' : color} />
          <g transform={`translate(${-cipherW / 2 + 8} -6) scale(0.5)`} fill="none" stroke="var(--cipher-ink)" strokeWidth={2.4} strokeLinecap="round">
            <rect x="6" y="11" width="12" height="9" rx="2" />
            <path d="M9 11V8a3 3 0 0 1 6 0v3" />
          </g>
          {/* scrambled payload, drawn as uneven bars */}
          {SCRAMBLE.map(([dx, w, dy], i) => (
            <rect key={i} x={-cipherW / 2 + 24 + dx} y={dy} width={w} height={2.6} rx={1.3} fill="var(--cipher-ink)" opacity={0.75} />
          ))}
          {label && (
            <text x={-cipherW / 2 + 24 + SCRAMBLE_W + 6} y={4} className="chip-cipher-text">
              {label}
            </text>
          )}
        </g>
      )}
    </g>
  )
}
