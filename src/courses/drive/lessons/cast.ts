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

/** The drive course's diagram cast (plan §4). Each helper takes a screen position. */
export const cast = {
  laptop: make('laptop', { kind: 'laptop', label: "Alice's laptop", sub: 'desktop app', tone: 'primary' }),
  local: make('local', { kind: 'database', label: 'Local folder', sub: 'files on the disk', glyph: 'file', small: true }),
  phone: make('phone', { kind: 'phone', label: "Alice's phone", sub: 'mobile app', tone: 'primary' }),
  work: make('work', { kind: 'laptop', label: "Alice's work laptop", sub: 'desktop app', tone: 'primary' }),
  tablet: make('tablet', { kind: 'phone', label: "Alice's tablet", sub: 'a fourth device', tone: 'primary' }),
  bob: make('bob', { kind: 'laptop', label: "Bob's laptop", tone: 'secondary' }),
  bobPhone: make('bobPhone', { kind: 'phone', label: "Bob's phone", tone: 'secondary' }),
  carol: make('carol', { kind: 'phone', label: "Carol's phone", sub: 'no account', tone: 'secondary' }),
  web: make('web', { kind: 'laptop', label: 'Web browser', sub: 'dropbox.com', tone: 'secondary' }),
  api: make('api', { kind: 'server', label: 'Dropbox servers', sub: 'accounts · metadata · sync' }),
  meta: make('meta', { kind: 'database', label: 'File metadata', sub: 'names · folders · versions', glyph: 'file' }),
  blocks: make('blocks', { kind: 'blob', label: 'Block storage', sub: 'file pieces, by hash' }),
  notify: make('notify', { kind: 'server', label: 'Notification server', sub: '“something changed”', glyph: 'bell' }),
  account: make('account', { kind: 'database', label: 'Accounts', sub: 'email · devices · plan', glyph: 'user' }),
  sharing: make('sharing', { kind: 'database', label: 'Sharing', sub: 'who can open which folder', glyph: 'user' }),
  links: make('links', { kind: 'database', label: 'Shared links', sub: 'anyone with the link', glyph: 'link' }),
  history: make('history', { kind: 'vault', label: 'Version history', sub: 'earlier versions', glyph: 'history' }),
  deleted: make('deleted', { kind: 'vault', label: 'Deleted files', sub: 'restorable for a while', glyph: 'clock' }),
  preview: make('preview', { kind: 'server', label: 'Previews', sub: 'thumbnails · viewers', glyph: 'image' }),
  search: make('search', { kind: 'server', label: 'Search index', sub: 'names and contents', glyph: 'sparkle' }),
  keys: make('keys', { kind: 'keys', label: 'Encryption keys', sub: 'held by Dropbox' }),
  push: make('push', { kind: 'push', label: 'Push service', sub: 'Apple / Google' }),
  shardA: make('shardA', { kind: 'database', label: 'Shard A', sub: 'some users’ metadata' }),
  shardB: make('shardB', { kind: 'database', label: 'Shard B', sub: 'other users’ metadata' }),
  outside: make('outside', { kind: 'outside', label: 'Outside Dropbox', sub: 'downloads · copies' }),
}
