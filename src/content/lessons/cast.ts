import type { ActorDef, Chip } from '../../engine/types'

/**
 * Place an actor by screen column/row instead of raw isometric grid.
 * One column ≈ 111px across, one row = 64px down.
 */
export function at(col: number, row: number) {
  return { x: (row + col) / 2, y: (row - col) / 2 }
}

type Extra = Partial<Omit<ActorDef, 'id' | 'x' | 'y'>>

/** The diagram cast (spec §5). Each helper takes a screen position. */
export const cast = {
  alice: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'alice', kind: 'phone', label: "Alice's phone", tone: 'primary', ...at(col, row), ...e }),
  bob: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'bob', kind: 'phone', label: "Bob's phone", tone: 'secondary', ...at(col, row), ...e }),
  aliceDb: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'alice_db', kind: 'database', label: 'On-phone DB', sub: 'Alice', small: true, ...at(col, row), ...e }),
  bobDb: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'bob_db', kind: 'database', label: 'On-phone DB', sub: 'Bob', small: true, ...at(col, row), ...e }),
  edge: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'edge', kind: 'server', label: 'Chat servers', sub: 'edge', ...at(col, row), ...e }),
  keys: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'keys', kind: 'keys', label: 'Key directory', sub: 'public keys only', ...at(col, row), ...e }),
  blob: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'blob', kind: 'blob', label: 'Media store', sub: 'encrypted blobs', ...at(col, row), ...e }),
  meta: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'meta_db', kind: 'database', label: 'Account store', sub: 'metadata', glyph: 'user', ...at(col, row), ...e }),
  push: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'push', kind: 'push', label: 'Push service', sub: 'Apple / Google', ...at(col, row), ...e }),
  queue: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'offline_q', kind: 'queue', label: 'Offline queue', sub: '≤ 30 days', ...at(col, row), ...e }),
}

/** Ciphertext placeholder for encrypted chips. */
export const CIPHER = '▒▒▒▒▒'

export const enc = (id: string, at: string, extra: Partial<Chip> = {}): Chip => ({
  id,
  at,
  text: CIPHER,
  encrypted: true,
  flow: 'request',
  ...extra,
})
