/**
 * Isometric projection helpers (30° axes).
 *
 * World coordinates: `a` runs down-right on screen, `b` runs down-left, `z` is up.
 * Grid coordinates on actors use the same axes, scaled by UNIT pixels.
 */
export const COS30 = Math.cos(Math.PI / 6)
export const SIN30 = 0.5
/** Pixels per grid unit. */
export const UNIT = 128
/** Vertical squash of a circle lying flat: ry = rx * ISO_RY. */
export const ISO_RY = Math.tan(Math.PI / 6)

export type Pt = [number, number]

/** Project a local world point (pixels) to screen. */
export function p(a: number, b: number, z = 0): Pt {
  return [(a - b) * COS30, (a + b) * SIN30 - z]
}

/** Screen position of an actor's grid cell. */
export function grid(x: number, y: number): { x: number; y: number } {
  const [sx, sy] = p(x * UNIT, y * UNIT)
  return { x: sx, y: sy }
}

export function pts(list: Pt[]): string {
  return list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

/** Flat rectangle on a horizontal plane at height z. */
export function planeRect(a1: number, a2: number, b1: number, b2: number, z: number): string {
  return pts([p(a1, b1, z), p(a2, b1, z), p(a2, b2, z), p(a1, b2, z)])
}

export function easeInOut(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

/** Approximate width of monospace text at a font size. */
export function textWidth(text: string, size = 11): number {
  return [...text].length * size * 0.62
}

/** Greedy word wrap to a max character count per line. */
export function wrap(text: string, max = 26): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  if (line) lines.push(line)
  return lines
}
