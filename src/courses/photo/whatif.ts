import type { Bubble, Chip, Lesson, Move, Scene } from '../../engine/types'
import { cast } from './lessons/cast'

/* ------------------------------------------------------------ settings */

export type Kind = 'post' | 'story' | 'close' | 'reel' | 'message'
export type Account = 'public' | 'private'
export type Viewer = 'follower' | 'stranger' | 'blocked'
export type Then = 'nothing' | 'archive' | 'delete' | 'edit'
export type Also = 'nothing' | 'screenshot' | 'share'

export interface Settings {
  kind: Kind
  account: Account
  /** Who Bob is to Alice. “Follower” means an approved follower. */
  viewer: Viewer
  /** What Alice does after Bob has had his first look. */
  then: Then
  /** What Bob does when he first sees it. */
  also: Also
  /** Index into `times`: how long after posting we look. */
  time: number
}

const HOUR = 60
const DAY = 24 * HOUR

export const times: { label: string; minutes: number }[] = [
  { label: '1 minute', minutes: 1 },
  { label: '1 hour', minutes: HOUR },
  { label: '25 hours', minutes: 25 * HOUR },
  { label: '10 days', minutes: 10 * DAY },
  { label: '31 days', minutes: 31 * DAY },
]

export const defaults: Settings = { kind: 'post', account: 'public', viewer: 'follower', then: 'nothing', also: 'nothing', time: 0 }

/** Limits the simulator applies (see the Time limits cheatsheet). */
export const LIMITS = { story: DAY, deletedPost: 30 * DAY, deletedStory: DAY }

const isStory = (k: Kind) => k === 'story' || k === 'close'

/** Some choices don't apply to every kind; fix them up so the model never sees a contradiction. */
export function normalise(s: Settings): Settings {
  const n = { ...s }
  if (n.kind === 'message' && n.viewer === 'blocked') n.viewer = 'follower'
  if (isStory(n.kind) && (n.then === 'archive' || n.then === 'edit')) n.then = 'nothing'
  if (n.kind === 'message' && n.then === 'archive') n.then = 'nothing'
  if ((isStory(n.kind) || n.kind === 'message') && n.also === 'share') n.also = 'nothing'
  return n
}

/** Whether Bob is allowed to see it at all, and why (before Alice changes anything). */
export function audience(s: Settings): { allowed: boolean; why: string } {
  if (s.kind === 'message') return { allowed: true, why: s.viewer === 'follower' ? 'in his inbox' : 'in his message requests, because he doesn’t follow her' }
  if (s.viewer === 'blocked') return { allowed: false, why: 'Alice blocked him' }
  if (s.kind === 'close') return s.viewer === 'follower' ? { allowed: true, why: 'he is on her Close Friends list' } : { allowed: false, why: 'only her Close Friends list sees it' }
  if (s.kind === 'story') return s.viewer === 'follower' ? { allowed: true, why: 'Stories appear for her followers' } : { allowed: false, why: 'he doesn’t follow her, so it isn’t in his Stories row' }
  if (s.account === 'public') return { allowed: true, why: s.viewer === 'follower' ? 'he follows her' : 'her account is public' }
  return s.viewer === 'follower' ? { allowed: true, why: 'he is an approved follower' } : { allowed: false, why: 'her account is private and he isn’t an approved follower' }
}

/* ------------------------------------------------------------- results */

export type CopyState = 'readable' | 'stored' | 'locked' | 'gone' | 'none'

export interface Place {
  id: string
  label: string
  state: CopyState
  detail: string
}

export interface Outcome {
  places: Place[]
  bobSees: string
  story: string[]
  lesson: Lesson
}

const names: Record<Kind, string> = { post: 'post', story: 'Story', close: 'Close Friends Story', reel: 'Reel', message: 'message' }

/** Pure model: settings in, copies + story + diagram out. */
export function simulate(input: Settings): Outcome {
  const s = normalise(input)
  const T = times[s.time].minutes
  const what = names[s.kind]
  const msg = s.kind === 'message'
  const story = isStory(s.kind)
  const { allowed, why } = audience(s)
  const deleted = s.then === 'delete'
  const archived = s.then === 'archive'
  const expired = story && T > LIMITS.story
  const window = story ? LIMITS.deletedStory : LIMITS.deletedPost
  const purged = deleted && !msg && T > window
  const live = !deleted && !archived && !expired
  const lines: string[] = []
  const places: Place[] = []

  /* The live copy on Instagram's servers */
  const server = msg ? 'Direct (chat history)' : story ? 'Story store' : 'Instagram servers'
  if (msg) {
    places.push(
      deleted
        ? { id: 'live', label: server, state: 'gone', detail: 'unsent: removed from the chat' }
        : { id: 'live', label: server, state: 'stored', detail: `${s.then === 'edit' ? 'edited text, marked “Edited”' : 'kept in the chat'}; not end-to-end encrypted` },
    )
  } else if (live) {
    places.push({ id: 'live', label: server, state: 'stored', detail: s.then === 'edit' ? 'live, with the new caption' : story ? `live for 24 hours${s.kind === 'close' ? ', Close Friends only' : ''}` : `live${s.account === 'private' ? ' for approved followers' : ' for anyone'}` })
  } else {
    places.push({ id: 'live', label: server, state: 'gone', detail: deleted ? 'deleted from her profile' : archived ? 'hidden: archived' : 'expired after 24 hours' })
  }

  /* Archive and Recently Deleted */
  if (archived) places.push({ id: 'archive', label: 'Archive', state: 'stored', detail: 'only Alice can see it; she can show it again' })
  if (expired && !deleted) places.push({ id: 'archive', label: 'Stories archive', state: 'stored', detail: 'only Alice can see it (unless she turned the archive off)' })
  if (deleted && !msg) {
    places.push(
      purged
        ? { id: 'deleted', label: 'Recently Deleted', state: 'gone', detail: `removed after ${story ? 'up to 24 hours' : '30 days'}` }
        : { id: 'deleted', label: 'Recently Deleted', state: 'stored', detail: `only Alice can see or restore it, for ${story ? 'up to 24 hours' : '30 days'}` },
    )
  }

  /* CDN edges (media only, once someone has viewed it) */
  if (!msg && allowed) places.push(live ? { id: 'cdn', label: 'CDN edges', state: 'stored', detail: 'cached near viewers' } : { id: 'cdn', label: 'CDN edges', state: 'gone', detail: 'no longer served; cached copies expire' })

  /* Bob */
  let bobSees: string
  if (!allowed) {
    places.push({ id: 'bob', label: 'Bob’s phone', state: 'none', detail: `never shown: ${why}` })
    bobSees = 'nothing'
  } else if (msg) {
    places.push(
      deleted
        ? { id: 'bob', label: 'Bob’s phone', state: 'gone', detail: 'unsent; but he may already have read it' }
        : { id: 'bob', label: 'Bob’s phone', state: 'readable', detail: `${why}${s.then === 'edit' ? ', now marked “Edited”' : ''}` },
    )
    bobSees = deleted ? 'nothing now' : s.then === 'edit' ? 'edited message' : 'the message'
  } else {
    places.push(live ? { id: 'bob', label: 'Bob’s phone', state: 'readable', detail: `he can see it: ${why}` } : { id: 'bob', label: 'Bob’s phone', state: 'gone', detail: 'he saw it earlier; it’s no longer shown' })
    bobSees = live ? `the ${what}` : 'nothing now'
  }

  /* Carol, via Bob's share */
  if (s.also === 'share' && allowed) {
    const opens = live && s.account === 'public'
    places.push({
      id: 'carol',
      label: 'Carol’s chat with Bob',
      state: opens ? 'readable' : 'none',
      detail: opens ? 'the shared post opens for her' : !live ? 'the share points to the original, which no longer opens' : 'it’s from a private account she doesn’t follow, so it won’t open',
    })
  }

  /* Outside the app */
  if (s.also === 'screenshot' && allowed) places.push({ id: 'outside', label: 'Outside the app', state: 'readable', detail: 'Bob’s screenshot, in his photos' })

  /* What happened */
  if (msg) lines.push(s.viewer === 'follower' ? 'Alice messaged Bob, who follows her, so it landed in his inbox.' : 'Alice messaged Bob, who doesn’t follow her, so it waited in his message requests.')
  else if (story) lines.push(`Alice posted a ${what}. It is shown for 24 hours, unless she adds it to a Highlight.`)
  else lines.push(`Alice shared a ${what} from her ${s.account} account.`)
  if (!msg) lines.push(allowed ? `Bob saw it: ${why}.` : `Bob never saw it: ${why}.`)
  if (s.also === 'screenshot' && allowed) lines.push('Bob took a screenshot. That copy is in his photos, outside Instagram, where nothing Alice does can reach it.')
  if (s.also === 'share' && allowed) lines.push('Bob shared it with Carol in a message. A shared post is a link to the original, so it only opens while the post is live and Carol is allowed to see it.')
  if (s.then === 'archive') lines.push('Alice then archived it. Nothing was deleted; it is hidden from everyone but her.')
  if (s.then === 'edit') lines.push(msg ? 'Alice edited the message within 15 minutes. The chat now shows the new text, labelled “Edited”, but Bob may have read the first version.' : 'Alice edited the caption. Only the post record changed; the photo files stayed as they were.')
  if (deleted) {
    if (msg) lines.push('Alice unsent it. It disappeared from the chat, but Bob may already have read it, or seen it in a notification.')
    else lines.push(purged ? `Alice deleted it. After ${story ? 'up to 24 hours' : '30 days'} in Recently Deleted, it was removed.` : `Alice deleted it. It sits in Recently Deleted, where only she can see or restore it, for ${story ? 'up to 24 hours' : '30 days'}.`)
  }
  if (expired && !deleted) lines.push('24 hours passed, so the Story disappeared for viewers and moved to Alice’s Stories archive.')
  if (msg && !deleted) lines.push('Instagram chats aren’t end-to-end encrypted (since 8 May 2026), so this message sits in a chat history Instagram’s systems can read.')

  return { places, bobSees, story: lines, lesson: buildLesson(s, places, bobSees, allowed) }
}

/* ------------------------------------------------------------- diagram */

const actors = {
  alice: cast.alice(-3, 3.2),
  ig: cast.ig(0, 3),
  posts: cast.posts(-0.8, 0.2),
  story: cast.story(-0.8, 0.2),
  direct: cast.direct(-0.8, 0.2),
  bob: cast.bob(3, 3.6),
  carol: cast.carol(2.6, 0.6),
  archive: cast.archive(-3.4, 6.4),
  deleted: cast.deleted(-3.4, 6.4),
  outside: cast.outside(2.8, 7),
}

function buildLesson(s: Settings, places: Place[], bobSees: string, allowed: boolean): Lesson {
  const state = Object.fromEntries(places.map((p) => [p.id, p.state]))
  const msg = s.kind === 'message'
  const store = msg ? 'direct' : isStory(s.kind) ? 'story' : 'posts'
  const vault = state.deleted ? 'deleted' : state.archive ? 'archive' : null
  const carol = 'carol' in state
  const outside = 'outside' in state
  const show = ['alice', 'ig', store, 'bob', ...(vault ? [vault] : []), ...(carol ? ['carol'] : []), ...(outside ? ['outside'] : [])]
  const flow = msg ? 'request' : 'media'

  const links: Scene['links'] = [
    { from: 'alice', to: 'ig', flow, dashed: true },
    { from: 'ig', to: store },
    { from: 'ig', to: 'bob', flow, dashed: true },
  ]
  if (vault) links.push({ from: store, to: vault, flow: vault === 'deleted' ? 'danger' : undefined, dashed: true })
  if (carol) links.push({ from: 'bob', to: 'carol', flow: 'request', dashed: true })
  if (outside) links.push({ from: 'bob', to: 'outside', flow: 'danger', dashed: true })

  const label = names[s.kind]
  const chips: Chip[] = [{ id: 'c', at: store, text: label, flow, erased: state.live === 'gone' }]
  const animate: (Move | Move[])[] = [{ chip: 'c', path: ['alice', 'ig', store] }]
  if (allowed) {
    chips.push({ id: 'b', at: 'bob', text: label, flow, erased: state.bob === 'gone' })
    animate.push({ chip: 'b', path: [store, 'ig', 'bob'] })
  }
  if (vault) {
    chips.push({ id: 'v', at: vault, text: vault === 'deleted' ? 'deleted copy' : 'archived', flow: vault === 'deleted' ? 'danger' : 'media', erased: state[vault] === 'gone' })
    animate.push({ chip: 'v', path: [store, vault] })
  }
  if (carol) {
    chips.push({ id: 'k', at: 'carol', text: 'shared link', flow: 'request', erased: state.carol !== 'readable' })
    animate.push({ chip: 'k', path: ['bob', 'carol'] })
  }
  if (outside) {
    chips.push({ id: 'o', at: 'outside', text: 'screenshot', flow: 'danger' })
    animate.push({ chip: 'o', path: ['bob', 'outside'] })
  }

  const bubbles: Record<string, Bubble> = {}
  if (!allowed) bubbles.bob = { text: s.viewer === 'blocked' ? 'Blocked' : s.account === 'private' && !isStory(s.kind) ? 'This account is private' : 'Not shown', muted: true }

  const onServers = places.filter((p) => ['live', 'archive', 'deleted'].includes(p.id) && p.state === 'stored').length

  return {
    id: 'whatif',
    title: 'What if?',
    summary: '',
    minutes: 0,
    level: 'Beginner',
    metrics: ['BOB SEES', 'ON INSTAGRAM’S SERVERS', 'OUTSIDE THE APP'],
    youWillLearn: [],
    actors: show.map((id) => actors[id as keyof typeof actors]),
    steps: [
      {
        title: 'Result',
        badge: 'model',
        body: [],
        scene: {
          show,
          links,
          chips,
          animate,
          bubbles,
          metrics: {
            'BOB SEES': bobSees,
            'ON INSTAGRAM’S SERVERS': onServers ? `${onServers} cop${onServers > 1 ? 'ies' : 'y'}` : 'nothing',
            'OUTSIDE THE APP': outside ? '1 copy' : 'nothing',
          },
        },
      },
    ],
  }
}

/* ------------------------------------------------------------- presets */

export const presets: { id: string; title: string; blurb: string; settings: Partial<Settings> }[] = [
  { id: 'private', title: 'Private account, a stranger looks', blurb: 'Alice is private; Bob doesn’t follow her.', settings: { account: 'private', viewer: 'stranger' } },
  { id: 'story', title: 'A Story 25 hours later', blurb: 'Alice posts a Story; a day passes.', settings: { kind: 'story', time: 2 } },
  { id: 'shot', title: 'Deleted, but screenshotted', blurb: 'Bob screenshots the post; Alice deletes it.', settings: { also: 'screenshot', then: 'delete', time: 3 } },
  { id: 'gone', title: '31 days after deleting', blurb: 'Recently Deleted runs out.', settings: { then: 'delete', time: 4 } },
  { id: 'share', title: 'Shared from a private account', blurb: 'Bob shares Alice’s private post with Carol.', settings: { account: 'private', also: 'share', time: 1 } },
  { id: 'archive', title: 'Archived, not deleted', blurb: 'Alice archives her post; 10 days pass.', settings: { then: 'archive', time: 3 } },
  { id: 'close', title: 'Close Friends, a non-follower', blurb: 'A Close Friends Story, and Bob isn’t on the list.', settings: { kind: 'close', viewer: 'stranger' } },
  { id: 'unsend', title: 'A message, unsent', blurb: 'Alice messages Bob, who doesn’t follow her, then unsends.', settings: { kind: 'message', viewer: 'stranger', then: 'delete', time: 1 } },
]
