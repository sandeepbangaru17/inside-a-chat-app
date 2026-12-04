import type { Bubble, Chip, Lesson, Move, Scene } from '../../engine/types'
import { cast } from './lessons/cast'

/* ------------------------------------------------------------ settings */

export type Plan = 'basic' | 'professional' | 'advanced'
export type Then = 'nothing' | 'edit' | 'delete'
export type BobState = 'online' | 'offline' | 'edits'
export type Also = 'nothing' | 'download'
export type Link = 'none' | 'link'

export interface Settings {
  /** Alice's plan sets how long version history and deleted files last. */
  plan: Plan
  /** What Alice does to report.docx, in the folder she shares with Bob. */
  then: Then
  /** Bob's laptop: online, offline until the next day, or offline and editing the same file. */
  bob: BobState
  /** Whether Bob also saved a copy outside his Dropbox folder. */
  also: Also
  /** Whether Alice sent Carol (no account) a shared link to the file. */
  link: Link
  /** Index into `times`: how long after Alice's change we look. */
  time: number
}

const DAY = 24 * 60

export const times: { label: string; minutes: number }[] = [
  { label: '1 minute', minutes: 1 },
  { label: '1 day', minutes: DAY },
  { label: '31 days', minutes: 31 * DAY },
  { label: '200 days', minutes: 200 * DAY },
  { label: '400 days', minutes: 400 * DAY },
]

export const defaults: Settings = { plan: 'basic', then: 'edit', bob: 'online', also: 'nothing', link: 'none', time: 0 }

/** Version history and deleted-file recovery, in days, by plan (Help Center; see the Time limits cheatsheet). */
export const WINDOW: Record<Plan, number> = { basic: 30, professional: 180, advanced: 365 }
export const planName: Record<Plan, string> = { basic: 'Basic', professional: 'Professional', advanced: 'Advanced' }

/** Bob editing at the same time only makes sense if Alice edits too. */
export function normalise(s: Settings): Settings {
  const n = { ...s }
  if (n.bob === 'edits' && n.then !== 'edit') n.bob = 'offline'
  return n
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
  story: string[]
  lesson: Lesson
}

/** Pure model: settings in, copies + story + diagram out. */
export function simulate(input: Settings): Outcome {
  const s = normalise(input)
  const T = times[s.time].minutes
  const window = WINDOW[s.plan]
  const expired = T > window * DAY
  const edited = s.then === 'edit'
  const deleted = s.then === 'delete'
  /** Offline Bob reconnects the next day. */
  const bobSynced = s.bob === 'online' || T >= DAY
  const conflict = s.bob === 'edits' && bobSynced
  const lines: string[] = []
  const places: Place[] = []

  /* Alice's laptop */
  places.push(
    deleted
      ? { id: 'laptop', label: 'Alice’s laptop', state: 'gone', detail: 'removed from her Dropbox folder' }
      : { id: 'laptop', label: 'Alice’s laptop', state: 'readable', detail: edited ? 'her edited version' : 'the file, synced' },
  )
  if (conflict) places.push({ id: 'conflict', label: 'A conflicted copy', state: 'readable', detail: 'Bob’s version, saved beside hers with his name, “conflicted copy” and the date' })

  /* Dropbox's copies */
  places.push(
    deleted
      ? { id: 'servers', label: 'Dropbox servers', state: 'gone', detail: 'no longer listed in the folder' }
      : { id: 'servers', label: 'Dropbox servers', state: 'stored', detail: edited ? 'the latest version' : 'the current version' },
  )
  if (edited) {
    places.push(
      expired
        ? { id: 'history', label: 'Version history', state: 'gone', detail: `the earlier version is past the ${window}-day window and can’t be restored` }
        : { id: 'history', label: 'Version history', state: 'stored', detail: `the earlier version, restorable for ${window} days (${planName[s.plan]})` },
    )
  }
  if (deleted) {
    places.push(
      expired
        ? { id: 'deleted', label: 'Deleted files', state: 'gone', detail: `past the ${window}-day recovery period: can’t be recovered` }
        : { id: 'deleted', label: 'Deleted files', state: 'stored', detail: `Alice can recover it for ${window} days (${planName[s.plan]})` },
    )
  }

  /* Bob's laptop */
  if (!bobSynced) {
    places.push({ id: 'bob', label: 'Bob’s laptop', state: 'readable', detail: s.bob === 'edits' ? 'his own edits, not yet synced' : deleted ? 'still there: he’s offline and hasn’t synced the deletion' : 'the old version: he’s offline and hasn’t synced yet' })
  } else if (deleted) {
    places.push({ id: 'bob', label: 'Bob’s laptop', state: 'gone', detail: 'removed from the shared folder when his laptop synced' })
  } else {
    places.push({ id: 'bob', label: 'Bob’s laptop', state: 'readable', detail: conflict ? 'Alice’s version, plus the conflicted copy' : edited ? 'Alice’s edited version' : 'the file' })
  }

  /* Carol, through a shared link */
  if (s.link === 'link') {
    places.push(
      deleted
        ? { id: 'carol', label: 'Carol (shared link)', state: 'none', detail: 'the link points to a file that is no longer there' }
        : { id: 'carol', label: 'Carol (shared link)', state: 'readable', detail: edited ? 'the link shows the latest version' : 'she can view it without an account' },
    )
  }

  /* Outside Dropbox */
  if (s.also === 'download') places.push({ id: 'outside', label: 'Outside Dropbox', state: 'readable', detail: 'Bob’s downloaded copy: nothing in Dropbox changes it' })

  /* What happened */
  lines.push(`Alice keeps report.docx in a folder she shares with Bob, on a ${planName[s.plan]} plan.`)
  if (s.bob === 'offline') lines.push('Bob’s laptop is offline until the next day, so it only catches up then.')
  if (s.also === 'download') lines.push('Bob had saved a copy outside his Dropbox folder. It is an ordinary file now; Dropbox doesn’t track it.')
  if (s.link === 'link') lines.push('Alice sent Carol a shared link. Carol has no account, so she sees whatever the link points to.')
  if (edited) lines.push('Alice edited the file. Only the changed blocks were uploaded, and the earlier version went into version history.')
  if (s.bob === 'edits') lines.push(conflict ? 'Bob edited the same file while offline. When his laptop synced, both edits were kept: his became a conflicted copy.' : 'Bob is editing the same file offline. Nothing has synced yet, so neither of them knows.')
  if (deleted) lines.push('Alice deleted the file. It stopped being listed everywhere the folder syncs, and went to deleted files.')
  if (edited && expired) lines.push(`${times[s.time].label} later, the earlier version is past ${planName[s.plan]}’s ${window}-day version history.`)
  if (deleted) lines.push(expired ? `${times[s.time].label} later, the ${window}-day recovery period is over: Dropbox says it can’t be recovered.` : `Alice can still recover it: ${planName[s.plan]} keeps deleted files for ${window} days.`)

  return { places, story: lines, lesson: buildLesson(s, places, bobSynced) }
}

/* ------------------------------------------------------------- diagram */

const actors = {
  laptop: cast.laptop(-3, 3.2),
  api: cast.api(0, 3),
  meta: cast.meta(-0.8, 0.2),
  history: cast.history(-3.4, 6.4),
  deleted: cast.deleted(-3.4, 6.4),
  bob: cast.bob(3, 3.6),
  carol: cast.carol(2.6, 0.6),
  outside: cast.outside(2.8, 7),
}

function buildLesson(s: Settings, places: Place[], bobSynced: boolean): Lesson {
  const state = Object.fromEntries(places.map((p) => [p.id, p.state]))
  const vault = 'deleted' in state ? 'deleted' : 'history' in state ? 'history' : null
  const carol = 'carol' in state
  const outside = 'outside' in state
  const show = ['laptop', 'api', 'meta', 'bob', ...(vault ? [vault] : []), ...(carol ? ['carol'] : []), ...(outside ? ['outside'] : [])]
  const deleted = s.then === 'delete'

  const links: Scene['links'] = [
    { from: 'laptop', to: 'api', flow: deleted ? 'danger' : 'request', dashed: true },
    { from: 'api', to: 'meta' },
    { from: 'api', to: 'bob', flow: bobSynced ? 'response' : undefined, dashed: true },
  ]
  if (vault) links.push({ from: 'meta', to: vault, flow: vault === 'deleted' ? 'danger' : undefined, dashed: true })
  if (carol) links.push({ from: 'api', to: 'carol', flow: 'read', dashed: true })
  if (outside) links.push({ from: 'bob', to: 'outside', flow: 'danger', dashed: true })

  const text = s.then === 'edit' ? 'report · v2' : 'report.docx'
  const chips: Chip[] = [{ id: 'c', at: 'meta', text: deleted ? 'report · deleted' : text, flow: deleted ? 'danger' : 'request' }]
  const animate: (Move | Move[])[] = [{ chip: 'c', path: ['laptop', 'api', 'meta'] }]
  if (bobSynced) {
    chips.push({ id: 'b', at: 'bob', text: s.bob === 'edits' ? 'conflicted copy' : text, flow: s.bob === 'edits' ? 'control' : 'response', erased: state.bob === 'gone' })
    animate.push({ chip: 'b', path: ['meta', 'api', 'bob'] })
  } else {
    chips.push({ id: 'b', at: 'bob', text: s.bob === 'edits' ? 'Bob’s edit, offline' : 'old version', flow: 'read' })
  }
  if (vault) {
    chips.push({ id: 'v', at: vault, text: vault === 'deleted' ? 'deleted file' : 'v1', flow: vault === 'deleted' ? 'danger' : 'media', erased: state[vault] === 'gone' })
    animate.push({ chip: 'v', path: ['meta', vault] })
  }
  if (carol) {
    chips.push({ id: 'k', at: 'carol', text: 'shared link', flow: 'read', erased: state.carol !== 'readable' })
    animate.push({ chip: 'k', path: ['api', 'carol'] })
  }
  if (outside) {
    chips.push({ id: 'o', at: 'outside', text: 'downloaded copy', flow: 'danger' })
    animate.push({ chip: 'o', path: ['bob', 'outside'] })
  }

  const bubbles: Record<string, Bubble> = {}
  if (!bobSynced) bubbles.bob = { text: 'Offline', muted: true }
  if (carol && state.carol !== 'readable') bubbles.carol = { text: 'Link no longer works', muted: true }

  const kept = places.filter((p) => ['servers', 'history', 'deleted'].includes(p.id) && p.state === 'stored').length

  return {
    id: 'whatif',
    title: 'What if?',
    summary: '',
    minutes: 0,
    level: 'Beginner',
    metrics: ['ALICE’S FILE', 'DROPBOX KEEPS', 'OUTSIDE DROPBOX'],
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
            'ALICE’S FILE': deleted ? (state.deleted === 'gone' ? 'gone for good' : 'deleted, recoverable') : s.then === 'edit' ? 'edited' : 'unchanged',
            'DROPBOX KEEPS': kept ? `${kept} cop${kept > 1 ? 'ies' : 'y'}` : 'nothing',
            'OUTSIDE DROPBOX': outside ? '1 copy' : 'nothing',
          },
        },
      },
    ],
  }
}

/* ------------------------------------------------------------- presets */

export const presets: { id: string; title: string; blurb: string; settings: Partial<Settings> }[] = [
  { id: 'conflict', title: 'Two edits at once', blurb: 'Bob edits offline while Alice edits; a day later he reconnects.', settings: { bob: 'edits', time: 1 } },
  { id: 'offline', title: 'Bob is offline', blurb: 'Alice edits; Bob’s laptop hasn’t synced yet.', settings: { bob: 'offline', time: 0 } },
  { id: 'restore', title: 'Deleted, then regretted', blurb: 'Alice deletes the file on Basic; 31 days pass.', settings: { then: 'delete', time: 2 } },
  { id: 'longer', title: 'A longer plan', blurb: 'The same deletion on Professional, 31 days later.', settings: { then: 'delete', plan: 'professional', time: 2 } },
  { id: 'old', title: 'An old version', blurb: 'Alice edits on Advanced; 400 days pass.', settings: { plan: 'advanced', time: 4 } },
  { id: 'download', title: 'Deleted, but downloaded', blurb: 'Bob saved a copy outside Dropbox; Alice deletes.', settings: { then: 'delete', also: 'download', time: 1 } },
  { id: 'link', title: 'A link to a deleted file', blurb: 'Carol has a shared link; Alice deletes the file.', settings: { then: 'delete', link: 'link', time: 1 } },
]
