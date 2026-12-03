import type { ActorDef, Chip } from '../../../engine/types'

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
  sessions: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'sessions', kind: 'database', label: 'Session registry', sub: 'who is connected where', glyph: 'antenna', ...at(col, row), ...e }),
  bobWeb: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'bob_web', kind: 'laptop', label: "Bob's laptop", sub: 'linked device', ...at(col, row), ...e }),
  carol: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'carol', kind: 'phone', label: "Carol's phone", tone: 'secondary', ...at(col, row), ...e }),
  dave: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'dave', kind: 'phone', label: "Dave's phone", tone: 'secondary', ...at(col, row), ...e }),
  backup: (col: number, row: number, e: Extra = {}): ActorDef => ({ id: 'backup', kind: 'cloud', label: 'Cloud backup', sub: 'Google Drive / iCloud', glyph: 'shield', ...at(col, row), ...e }),
}

/** The standard 1:1 messaging stage used across Module 02 and 05. */
export const stage = {
  alice: cast.alice(-2.7, 3.4),
  aliceDb: cast.aliceDb(-2.7, 5.7),
  edge: cast.edge(0, 3),
  bob: cast.bob(2.7, 3.4),
  bobDb: cast.bobDb(2.7, 5.7),
}
export const stageLinks = {
  dbs: [
    { from: 'alice', to: 'alice_db' },
    { from: 'bob', to: 'bob_db' },
  ],
  alice: { from: 'alice', to: 'edge', flow: 'request' as const, dashed: true },
  bob: { from: 'edge', to: 'bob', flow: 'request' as const, dashed: true },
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

/** Group stage: Alice on the left, three members fanned out on the right (Modules 06–07). */
export const groupStage = {
  alice: cast.alice(-3, 3.2),
  edge: cast.edge(0, 3.1),
  bob: cast.bob(3, 0.5),
  carol: cast.carol(3.3, 3.4),
  dave: cast.dave(3, 6.7),
  queue: cast.queue(0, 6.3),
  meta: cast.meta(0, 0.2, { label: 'Group info', sub: 'name · members · admins', glyph: 'user' }),
}
export const groupLinks = {
  alice: { from: 'alice', to: 'edge', flow: 'request' as const, dashed: true },
  members: (['bob', 'carol', 'dave'] as const).map((to) => ({ from: 'edge', to, flow: 'request' as const, dashed: true })),
}
