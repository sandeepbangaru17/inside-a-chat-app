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

/** The photo course's diagram cast (plan §4). Each helper takes a screen position. */
export const cast = {
  alice: make('alice', { kind: 'phone', label: "Alice's phone", tone: 'primary' }),
  bob: make('bob', { kind: 'phone', label: "Bob's phone", tone: 'secondary' }),
  carol: make('carol', { kind: 'phone', label: "Carol's phone", tone: 'secondary' }),
  star: make('star', { kind: 'phone', label: 'Star’s phone', sub: '100 million followers', tone: 'primary' }),
  ig: make('ig', { kind: 'server', label: 'Instagram servers', sub: 'posts · follows · feeds' }),
  media: make('media', { kind: 'blob', label: 'Media store', sub: 'photos and videos' }),
  resize: make('resize', { kind: 'server', label: 'Resizer', sub: 'makes each size', glyph: 'image' }),
  cdn: make('cdn', { kind: 'cloud', label: 'CDN edge', sub: 'near the viewers' }),
  graph: make('graph', { kind: 'database', label: 'Social graph', sub: 'who follows whom', glyph: 'user' }),
  account: make('account', { kind: 'database', label: 'Accounts', sub: 'profile · birthday · contact', glyph: 'user' }),
  posts: make('posts', { kind: 'database', label: 'Post data', sub: 'IDs · captions · pointers' }),
  likes: make('likes', { kind: 'database', label: 'Likes & comments', sub: 'counts and lists', glyph: 'heart' }),
  feed: make('feed', { kind: 'queue', label: 'Feed candidates', sub: 'new posts per follower' }),
  rank: make('rank', { kind: 'server', label: 'Ranking', sub: 'orders what you see', glyph: 'sparkle' }),
  story: make('story', { kind: 'database', label: 'Story store', sub: '24 hours', glyph: 'clock' }),
  direct: make('direct', { kind: 'server', label: 'Direct', sub: 'messages', glyph: 'chat' }),
  push: make('push', { kind: 'push', label: 'Push service', sub: 'Apple / Google' }),
  archive: make('archive', { kind: 'vault', label: 'Archive', sub: 'only you can see it' }),
  deleted: make('deleted', { kind: 'vault', label: 'Recently Deleted', sub: '30 days', glyph: 'clock' }),
  laptop: make('laptop', { kind: 'laptop', label: "Alice's laptop", sub: 'web', tone: 'primary' }),
  shardA: make('shardA', { kind: 'database', label: 'Shard A', sub: 'some users’ data' }),
  shardB: make('shardB', { kind: 'database', label: 'Shard B', sub: 'other users’ data' }),
  cache: make('cache', { kind: 'queue', label: 'Cache', sub: 'popular data in memory' }),
  keys: make('keys', { kind: 'keys', label: 'Chat keys', sub: 'on the two phones only' }),
  outside: make('outside', { kind: 'outside', label: 'Outside the app', sub: 'screenshots · downloads' }),
}
