import type { Bubble, Chip, Flow, Lesson, Move, Scene } from '../../engine/types'
import { cast } from './lessons/cast'

/* ------------------------------------------------------------ settings */

export type Kind = 'snap' | 'chat' | 'story'
export type To = 'bob' | 'group'
export type BobDoes = 'never' | 'opens' | 'replays'
export type BobAlso = 'nothing' | 'screenshot' | 'save' | 'film'
export type ChatTimer = 'view' | 'day' | 'week'
export type AliceSaves = 'nothing' | 'memories' | 'meo'

export interface Settings {
  kind: Kind
  /** Bob alone, or a group with Bob and Carol (Carol always opens straight away). Stories go to friends. */
  to: To
  bob: BobDoes
  also: BobAlso
  timer: ChatTimer
  saves: AliceSaves
  /** Index into `times`: how long after sending we look. */
  time: number
}

const HOUR = 60
const DAY = 24 * HOUR

export const times: { label: string; minutes: number }[] = [
  { label: '1 minute', minutes: 1 },
  { label: '1 hour', minutes: HOUR },
  { label: '25 hours', minutes: 25 * HOUR },
  { label: '2 days', minutes: 2 * DAY },
  { label: '10 days', minutes: 10 * DAY },
  { label: '32 days', minutes: 32 * DAY },
]

export const timerOptions: { value: ChatTimer; label: string; minutes: number }[] = [
  { value: 'view', label: 'After viewing', minutes: 0 },
  { value: 'day', label: '24 h after viewing', minutes: DAY },
  { value: 'week', label: '7 days after viewing', minutes: 7 * DAY },
]

export const defaults: Settings = { kind: 'snap', to: 'bob', bob: 'opens', also: 'nothing', timer: 'day', saves: 'nothing', time: 0 }

/** Limits the simulator applies (see the Time limits cheatsheet). */
export const LIMITS = { unopened: 31 * DAY, story: 24 * HOUR }

/** Some choices don't apply to every kind; fix them up so the model never sees a contradiction. */
export function normalise(s: Settings): Settings {
  const n = { ...s }
  if (n.kind === 'story') n.to = 'bob'
  if (n.kind !== 'snap' && n.bob === 'replays') n.bob = 'opens'
  if (n.bob === 'never') n.also = 'nothing'
  if (n.kind === 'story' && n.also === 'save') n.also = 'nothing'
  if (n.kind === 'chat') n.saves = 'nothing'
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
  aliceSees: string
  story: string[]
  lesson: Lesson
}

/** Pure model: settings in, copies + story + diagram out. */
export function simulate(input: Settings): Outcome {
  const s = normalise(input)
  const T = times[s.time].minutes
  const group = s.to === 'group'
  const opened = s.bob !== 'never'
  const saved = s.also === 'save'
  const what = s.kind === 'snap' ? 'snap' : s.kind === 'chat' ? 'chat' : 'Story'
  const story: string[] = []
  const places: Place[] = []

  /* Alice's phone */
  if (s.kind === 'chat') {
    // Filled in below, once we know whether the chat timer has run.
  } else {
    places.push(
      s.kind === 'snap' && saved
        ? { id: 'alice', label: 'Alice’s phone', state: 'readable', detail: 'saved in the chat' }
        : { id: 'alice', label: 'Alice’s phone', state: 'none', detail: s.kind === 'snap' ? 'sent; the app doesn’t keep it for her' : 'posted; she can watch it while it lasts' },
    )
  }

  /* Server copy */
  let server: Place
  let bobPlace: Place
  let carolPlace: Place | null = null
  let gone = false

  if (s.kind === 'snap') {
    const allOpened = opened // Carol always opens.
    if (saved) server = { id: 'media', label: 'Snap servers', state: 'stored', detail: 'saved in chat: kept while it stays saved' }
    else if (allOpened) { server = { id: 'media', label: 'Snap servers', state: 'gone', detail: 'deleted once everyone opened it' }; gone = true }
    else if (T > LIMITS.unopened) { server = { id: 'media', label: 'Snap servers', state: 'gone', detail: 'deleted unopened after 31 days' }; gone = true }
    else server = { id: 'media', label: 'Snap servers', state: 'stored', detail: group ? 'Carol opened it; waiting for Bob' : 'waiting for Bob to open it' }

    if (!opened) bobPlace = { id: 'bob', label: 'Bob’s phone', state: 'none', detail: T > LIMITS.unopened ? 'it expired before he opened it' : 'a “New Snap” he hasn’t opened' }
    else if (saved) bobPlace = { id: 'bob', label: 'Bob’s phone', state: 'readable', detail: 'saved in the chat' }
    else bobPlace = { id: 'bob', label: 'Bob’s phone', state: 'gone', detail: s.bob === 'replays' ? 'viewed, replayed once, then gone' : 'viewed, then gone' }
    if (group) carolPlace = { id: 'carol', label: 'Carol’s phone', state: 'gone', detail: 'viewed, then gone' }
  } else if (s.kind === 'chat') {
    const after = timerOptions.find((o) => o.value === s.timer)!.minutes
    const expired = opened ? T >= after : T > LIMITS.unopened
    const kept = saved
    const timerText = timerOptions.find((o) => o.value === s.timer)!.label.toLowerCase()
    if (kept) server = { id: 'media', label: 'Snap servers', state: 'stored', detail: 'saved in chat: kept while it stays saved' }
    else if (expired) { server = { id: 'media', label: 'Snap servers', state: 'gone', detail: opened ? `deleted ${timerText}` : 'deleted unviewed after 31 days' }; gone = true }
    else server = { id: 'media', label: 'Snap servers', state: 'stored', detail: opened ? `kept until ${timerText}` : 'waiting for Bob to view it' }

    const phone = (id: string, label: string, viewed: boolean): Place =>
      kept ? { id, label, state: 'readable', detail: 'saved in the chat' }
      : expired ? { id, label, state: 'gone', detail: viewed ? 'deleted on the chat timer' : 'never viewed; expired' }
      : viewed || id === 'alice' ? { id, label, state: 'readable', detail: 'in the chat for now' }
      : { id, label, state: 'none', detail: 'not viewed yet' }
    places.push(phone('alice', 'Alice’s phone', true))
    bobPlace = phone('bob', 'Bob’s phone', opened)
    if (group) carolPlace = phone('carol', 'Carol’s phone', true)
  } else {
    const expired = T > LIMITS.story
    server = expired
      ? saved
        ? { id: 'story', label: 'Snap servers', state: 'stored', detail: 'the Story expired; the copy Bob saved in chat stays while saved' }
        : { id: 'story', label: 'Snap servers', state: 'gone', detail: 'expired after 24 hours' }
      : { id: 'story', label: 'Snap servers', state: 'stored', detail: saved ? 'live for 24 hours, and saved in Bob’s chat' : 'live for 24 hours' }
    gone = expired && !saved
    if (!opened) bobPlace = { id: 'bob', label: 'Bob’s phone', state: 'none', detail: expired ? 'expired before he watched it' : 'not watched yet' }
    else if (saved) bobPlace = { id: 'bob', label: 'Bob’s phone', state: 'readable', detail: 'saved in his chat with Alice' }
    else bobPlace = { id: 'bob', label: 'Bob’s phone', state: expired ? 'gone' : 'readable', detail: expired ? 'watched; now expired' : 'can rewatch until it expires' }
    carolPlace = { id: 'carol', label: 'Carol’s phone', state: expired ? 'gone' : 'readable', detail: expired ? 'watched; now expired' : 'watched it' }
  }
  places.push(server, bobPlace)
  if (carolPlace) places.push(carolPlace)

  /* Alice's own saves */
  if (s.saves === 'memories') places.push({ id: 'memories', label: 'Memories', state: 'stored', detail: 'cloud backup, kept until she deletes it' })
  if (s.saves === 'meo') places.push({ id: 'meo', label: 'My Eyes Only', state: 'locked', detail: 'encrypted; Snap says it can’t decrypt it' })

  /* Outside the app */
  if (s.also === 'screenshot') places.push({ id: 'outside', label: 'Outside the app', state: 'readable', detail: 'Bob’s screenshot, in his photos' })
  if (s.also === 'film') places.push({ id: 'outside', label: 'Outside the app', state: 'readable', detail: 'a video Bob took with another phone' })

  /* What Alice sees */
  let aliceSees: string
  if (s.kind === 'story') {
    const views = 1 + (opened ? 1 : 0)
    aliceSees = T > LIMITS.story ? 'Story expired' : `${views} view${views > 1 ? 's' : ''}${s.also === 'screenshot' ? ' · 1 screenshot' : ''}`
  } else if (!opened) aliceSees = 'Delivered'
  else if (s.also === 'screenshot') aliceSees = 'Screenshot'
  else if (saved) aliceSees = 'Saved'
  else if (s.bob === 'replays') aliceSees = 'Replayed'
  else aliceSees = 'Opened'

  /* Story: one line per thing that mattered */
  if (s.kind === 'snap') {
    story.push(group ? 'Alice sent the snap to Bob and Carol. The photo went to Snap’s media store once; each of them fetches it when they open it.' : 'Alice’s photo went to Snap’s media store, and Bob got a “New Snap” notice.')
    if (group) story.push('Carol opened it straight away.')
    if (!opened) story.push(T > LIMITS.unopened ? 'Bob never opened it, so after 31 days Snap’s servers deleted it anyway.' : 'Bob hasn’t opened it, so Snap keeps it for him, for up to 31 days.')
    else if (!saved) story.push(`Bob opened it${s.bob === 'replays' ? ' and replayed it once' : ''}. Once everyone has opened a snap, Snap’s servers delete it.`)
  } else if (s.kind === 'chat') {
    story.push(group ? 'Alice sent a chat to the group. In groups, the chat timer starts once everyone has viewed it.' : 'Alice sent Bob a chat.')
    if (!opened) story.push(T > LIMITS.unopened ? 'Bob never viewed it, so it was deleted after 31 days.' : 'Bob hasn’t viewed it yet. Unviewed chats are deleted after 31 days.')
    else if (!saved) story.push(gone ? `Everyone viewed it, and the chat setting (${timerOptions.find((o) => o.value === s.timer)!.label.toLowerCase()}) has run its course, so it was deleted.` : `Everyone viewed it. The chat setting is “${timerOptions.find((o) => o.value === s.timer)!.label}”, and that time hasn’t passed yet.`)
  } else {
    story.push('Alice posted to My Story for her friends. It is uploaded once, and each friend fetches it when they watch.')
    story.push(opened ? 'Bob and Carol watched it. Alice can see who viewed it.' : 'Carol watched it; Bob hasn’t.')
    if (T > LIMITS.story) story.push('After 24 hours the Story expired and was deleted from Snap’s servers.')
  }
  if (saved) story.push(`Bob saved it in the chat, so it ignores the usual delete${s.kind === 'chat' ? ' timer' : ''} and stays while it is saved. Everyone in the chat can see that it was saved.`)
  if (s.also === 'screenshot') story.push('Bob took a screenshot. Alice is told, but the copy is in Bob’s photos, where Snap’s delete can’t reach it.')
  if (s.also === 'film') story.push('Bob filmed the screen with another phone. The app can’t detect that, so Alice isn’t told.')
  if (s.saves === 'memories') story.push(`Alice saved the ${what} to Memories, Snap’s cloud backup. That copy stays until she deletes it.`)
  if (s.saves === 'meo') story.push(`Alice moved the ${what} to My Eyes Only. Snap says it can’t decrypt it, and if she forgets her passcode, resetting it deletes what’s inside.`)

  return { places, aliceSees, story, lesson: buildLesson(s, places, aliceSees, opened) }
}

/* ------------------------------------------------------------- diagram */

const actors = {
  alice: cast.alice(-3, 3.2),
  snap: cast.snap(0, 3),
  media: cast.media(-0.8, 0.2, { label: 'Media store', sub: 'until opened' }),
  chats: cast.media(-0.8, 0.2, { label: 'Chat store', sub: 'per chat setting', glyph: 'chat' }),
  story: cast.story(-0.8, 0.2),
  bob: cast.bob(3, 3.6),
  carol: cast.carol(2.6, 0.6),
  memories: cast.memories(-3.4, 6.4),
  meo: cast.meo(-3.4, 6.4),
  outside: cast.outside(2.8, 7),
}

function buildLesson(s: Settings, places: Place[], aliceSees: string, opened: boolean): Lesson {
  const state = Object.fromEntries(places.map((p) => [p.id, p.state]))
  const store = s.kind === 'story' ? 'story' : 'media'
  const group = s.to === 'group' || s.kind === 'story'
  const saveTo = s.saves === 'nothing' ? null : s.saves
  const outside = s.also === 'screenshot' || s.also === 'film'
  const show = ['alice', 'snap', store, 'bob', ...(group ? ['carol'] : []), ...(saveTo ? [saveTo] : []), ...(outside ? ['outside'] : [])]
  const dim = opened ? [] : ['bob']
  const flow: Flow = s.kind === 'chat' ? 'request' : 'media'

  const links: Scene['links'] = [
    { from: 'alice', to: 'snap', flow, dashed: true },
    { from: 'snap', to: store },
    { from: 'snap', to: 'bob', flow, dashed: true },
  ]
  if (group) links.push({ from: 'snap', to: 'carol', flow, dashed: true })
  if (saveTo) links.push({ from: 'snap', to: saveTo, flow: 'media', dashed: true })
  if (outside) links.push({ from: 'bob', to: 'outside', flow: 'danger', dashed: true })

  const label = s.kind === 'snap' ? 'snap' : s.kind === 'chat' ? 'chat' : 'Story'
  const chips: Chip[] = [{ id: 'c', at: store, text: label, flow, erased: state[store] === 'gone' }]
  const animate: (Move | Move[])[] = [{ chip: 'c', path: ['alice', 'snap', store] }]
  const hop: Move[] = []
  if (opened) {
    chips.push({ id: 'b', at: 'bob', text: label, flow, erased: state.bob === 'gone' })
    hop.push({ chip: 'b', path: [store, 'snap', 'bob'] })
  }
  if (group) {
    chips.push({ id: 'k', at: 'carol', text: label, flow, erased: state.carol === 'gone' })
    hop.push({ chip: 'k', path: [store, 'snap', 'carol'] })
  }
  if (hop.length) animate.push(hop)
  if (saveTo) {
    chips.push({ id: 's', at: saveTo, text: saveTo === 'meo' ? 'locked copy' : 'saved copy', flow: 'media', encrypted: saveTo === 'meo' })
    animate.push({ chip: 's', path: ['alice', 'snap', saveTo] })
  }
  if (outside) {
    chips.push({ id: 'o', at: 'outside', text: s.also === 'film' ? 'video of screen' : 'screenshot', flow: 'danger' })
    animate.push({ chip: 'o', path: ['bob', 'outside'] })
  }

  const bubbles: Record<string, Bubble> = { alice: { text: s.kind === 'story' ? aliceSees : `Bob · ${aliceSees}` } }
  if (!opened && state.bob === 'none' && s.kind === 'snap') bubbles.bob = { text: 'New Snap', muted: true }
  if (state.bob === 'readable' && s.also === 'save') bubbles.bob = { text: 'Saved in chat' }

  const onServers = places.filter((p) => ['media', 'story', 'memories', 'meo'].includes(p.id) && (p.state === 'stored' || p.state === 'locked')).length
  const outsideCount = places.filter((p) => p.id === 'outside').length

  return {
    id: 'whatif',
    title: 'What if?',
    summary: '',
    minutes: 0,
    level: 'Beginner',
    metrics: ['ALICE SEES', 'ON SNAP’S SERVERS', 'OUTSIDE THE APP'],
    youWillLearn: [],
    actors: show.map((id) => (id === 'media' && s.kind === 'chat' ? actors.chats : actors[id as keyof typeof actors])),
    steps: [
      {
        title: 'Result',
        badge: 'model',
        body: [],
        scene: {
          show,
          dim,
          links,
          chips,
          animate,
          bubbles,
          metrics: {
            'ALICE SEES': aliceSees,
            'ON SNAP’S SERVERS': onServers ? `${onServers} cop${onServers > 1 ? 'ies' : 'y'}` : 'nothing',
            'OUTSIDE THE APP': outsideCount ? '1 copy' : 'nothing',
          },
        },
      },
    ],
  }
}

/* ------------------------------------------------------------- presets */

export const presets: { id: string; title: string; blurb: string; settings: Partial<Settings> }[] = [
  { id: 'month', title: 'Never opened for a month', blurb: 'Bob ignores Alice’s snap for 32 days.', settings: { bob: 'never', time: 5 } },
  { id: 'shot', title: 'Opened, then a screenshot', blurb: 'Bob opens the snap and screenshots it.', settings: { also: 'screenshot', time: 1 } },
  { id: 'saved', title: 'Saved in chat, then the timer runs', blurb: 'Bob saves a chat; we look 2 days later.', settings: { kind: 'chat', also: 'save', time: 3 } },
  { id: 'story', title: 'A Story 25 hours later', blurb: 'Alice posts to My Story; a day passes.', settings: { kind: 'story', time: 2 } },
  { id: 'film', title: 'Filmed with another phone', blurb: 'Bob records the screen with a second phone.', settings: { also: 'film', time: 3 } },
  { id: 'meo', title: 'Kept in My Eyes Only', blurb: 'Alice locks her own copy away, then 10 days pass.', settings: { saves: 'meo', time: 4 } },
  { id: 'group', title: 'Group snap, one never opens', blurb: 'Carol opens it, Bob doesn’t, 2 days later.', settings: { to: 'group', bob: 'never', time: 3 } },
]
