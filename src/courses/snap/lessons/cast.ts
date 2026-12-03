import type { ActorDef } from '../../../engine/types'

/**
 * Place an actor by screen column/row instead of raw isometric grid.
 * One column ≈ 111px across, one row = 64px down.
 */
export function at(col: number, row: number) {
  return { x: (row + col) / 2, y: (row - col) / 2 }
}

type Extra = Partial<Omit<ActorDef, 'id' | 'x' | 'y'>>
const make = (id: string, base: Omit<ActorDef, 'id' | 'x' | 'y'>) => (col: number, row: number, e: Extra = {}): ActorDef => ({ id, ...base, ...at(col, row), ...e })

/** The disappearing-photo course's diagram cast (plan §4). Each helper takes a screen position. */
export const cast = {
  alice: make('alice', { kind: 'phone', label: "Alice's phone", tone: 'primary' }),
  bob: make('bob', { kind: 'phone', label: "Bob's phone", tone: 'secondary' }),
  carol: make('carol', { kind: 'phone', label: "Carol's phone", tone: 'secondary' }),
  snap: make('snap', { kind: 'server', label: 'Snap servers', sub: 'route · track · delete' }),
  media: make('media', { kind: 'blob', label: 'Media store', sub: 'until opened' }),
  friends: make('friends', { kind: 'database', label: 'Friend graph', sub: 'who may send to whom', glyph: 'user' }),
  account: make('account', { kind: 'database', label: 'Accounts', sub: 'username · birthday · contact', glyph: 'user' }),
  push: make('push', { kind: 'push', label: 'Push service', sub: 'Apple / Google' }),
  queue: make('queue', { kind: 'queue', label: 'Unopened snaps', sub: 'waiting for the recipient' }),
  relay: make('relay', { kind: 'relay', label: 'Call relay', sub: 'forwards call audio and video' }),
  streaks: make('streaks', { kind: 'database', label: 'Streak counters', sub: 'one per pair of friends', glyph: 'clock' }),
  story: make('story', { kind: 'database', label: 'Story store', sub: '24 hours', glyph: 'clock' }),
  memories: make('memories', { kind: 'vault', label: 'Memories', sub: 'cloud backup' }),
  meo: make('meo', { kind: 'vault', label: 'My Eyes Only', sub: 'locked with your passcode', glyph: 'lock' }),
  ai: make('ai', { kind: 'server', label: 'My AI', sub: 'chatbot conversations', glyph: 'sparkle' }),
  cdn: make('cdn', { kind: 'cloud', label: 'CDN edge', sub: 'near the viewers' }),
  rank: make('rank', { kind: 'server', label: 'Review & ranking', sub: 'what goes to whom', glyph: 'shield' }),
  lens: make('lens', { kind: 'cloud', label: 'Lens CDN', sub: 'lens files', glyph: 'sparkle' }),
  map: make('map', { kind: 'map', label: 'Snap Map', sub: 'friends who share' }),
  outside: make('outside', { kind: 'outside', label: 'Outside the app', sub: 'screenshots · other cameras' }),
}
