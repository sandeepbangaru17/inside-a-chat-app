import type { ActorDef, Bubble, Chip, Lesson, Move, Scene } from '../../engine/types'
import { cast, CIPHER } from './lessons/cast'

/* ------------------------------------------------------------ settings */

export type MsgKind = 'text' | 'photo' | 'viewonce'
export type Action = 'none' | 'edit' | 'deleteMe' | 'deleteAll'
export type Chat = 'direct' | 'group'

export interface Settings {
  /** 1:1 with Bob, or a group with Bob and Carol (Carol is always online and reads it). */
  chat: Chat
  msg: MsgKind
  action: Action
  bobOnline: boolean
  bobOpens: boolean
  receipts: boolean
  laptop: boolean
  backup: boolean
  /** Disappearing timer in minutes; 0 = off. */
  disappearing: number
  /** Index into `times`: how long after sending we look (and when Alice acts). */
  time: number
}

const MIN = 1
const HOUR = 60
const DAY = 24 * HOUR

export const times: { label: string; minutes: number }[] = [
  { label: '1 minute', minutes: 1 * MIN },
  { label: '1 hour', minutes: 1 * HOUR },
  { label: '1 day', minutes: 1 * DAY },
  { label: '3 days', minutes: 3 * DAY },
  { label: '10 days', minutes: 10 * DAY },
  { label: '20 days', minutes: 20 * DAY },
  { label: '31 days', minutes: 31 * DAY },
]

export const disappearingOptions = [
  { label: 'Off', minutes: 0 },
  { label: '24 hours', minutes: DAY },
  { label: '7 days', minutes: 7 * DAY },
  { label: '90 days', minutes: 90 * DAY },
]

export const defaults: Settings = {
  chat: 'direct',
  msg: 'text',
  action: 'none',
  bobOnline: true,
  bobOpens: true,
  receipts: true,
  laptop: false,
  backup: false,
  disappearing: 0,
  time: 0,
}

/** Limits the simulator applies (see the Time limits cheatsheet). */
export const LIMITS = {
  edit: 15 * MIN,
  deleteForEveryone: 2 * DAY,
  queue: 30 * DAY,
  viewOnce: 14 * DAY,
}

/* ------------------------------------------------------------- results */

export type CopyState = 'readable' | 'encrypted' | 'placeholder' | 'gone' | 'none'

export interface Place {
  id: string
  label: string
  state: CopyState
  detail: string
}

export interface Outcome {
  places: Place[]
  /** What Alice's bubble shows. */
  ticks: 'sent' | 'delivered' | 'read' | null
  ticksLabel: string
  story: string[]
  lesson: Lesson
}

const ORIGINAL = 'See you at 6?'
const EDITED = 'See you at 7?'

/** Pure model: settings in, copies + story + diagram out. */
export function simulate(s: Settings): Outcome {
  const T = times[s.time].minutes
  const group = s.chat === 'group'
  const media = s.msg !== 'text'
  const delivered = s.bobOnline
  const opened = delivered && s.bobOpens
  const queueExpired = !delivered && T > LIMITS.queue
  const disappeared = s.disappearing > 0 && T >= s.disappearing
  const viewExpired = s.msg === 'viewonce' && !opened && T > LIMITS.viewOnce
  const viewedAway = s.msg === 'viewonce' && opened
  // Alice can only act on a message that still exists on her phone.
  const canAct = !disappeared
  const editOk = s.action === 'edit' && canAct && s.msg === 'text' && T <= LIMITS.edit
  const revokeOk = s.action === 'deleteAll' && canAct && T <= LIMITS.deleteForEveryone
  const deletedForMe = s.action === 'deleteMe' && canAct
  const what = s.msg === 'text' ? 'message' : s.msg === 'photo' ? 'photo' : 'view-once photo'
  const text = editOk ? EDITED : s.msg === 'text' ? ORIGINAL : s.msg === 'photo' ? 'Photo' : 'Photo · view once'

  const story: string[] = []

  /* Alice's phone */
  let alice: Place
  if (deletedForMe) alice = { id: 'alice', label: 'Alice’s phone', state: 'gone', detail: 'deleted for me' }
  else if (disappeared) alice = { id: 'alice', label: 'Alice’s phone', state: 'gone', detail: 'disappeared on timer' }
  else if (revokeOk) alice = { id: 'alice', label: 'Alice’s phone', state: 'placeholder', detail: '“You deleted this message”' }
  else if (s.msg === 'viewonce') alice = { id: 'alice', label: 'Alice’s phone', state: 'placeholder', detail: 'sent; she can’t reopen it' }
  else alice = { id: 'alice', label: 'Alice’s phone', state: 'readable', detail: editOk ? 'edited text' : 'original' }

  /* Server: offline queue */
  let queue: Place
  if (delivered) queue = { id: 'offline_q', label: 'Offline queue', state: 'none', detail: 'removed once delivered' }
  else if (queueExpired) queue = { id: 'offline_q', label: 'Offline queue', state: 'gone', detail: 'dropped after 30 days' }
  else {
    const extra = revokeOk ? ' + revoke' : editOk ? ' + edit' : ''
    queue = { id: 'offline_q', label: 'Offline queue', state: 'encrypted', detail: `waiting for Bob${extra}` }
  }

  /* Server: media store */
  let blob: Place | null = null
  if (media) {
    if (viewExpired) blob = { id: 'blob', label: 'Media store', state: 'gone', detail: 'expired unopened (14 days)' }
    else blob = { id: 'blob', label: 'Media store', state: 'encrypted', detail: 'encrypted blob, kept for a while' }
  }

  /* Recipients' devices */
  const memberState = (id: string, label: string, got: boolean, saw: boolean, isPhone: boolean): Place => {
    if (!got) return { id, label, state: 'none', detail: queueExpired ? 'never arrived' : 'offline: nothing yet' }
    if (disappeared) return { id, label, state: 'gone', detail: 'disappeared on timer' }
    if (revokeOk) return { id, label, state: 'placeholder', detail: '“This message was deleted”' }
    if (s.msg === 'viewonce') {
      if (!saw && T > LIMITS.viewOnce) return { id, label, state: 'gone', detail: 'expired unopened' }
      if (isPhone && saw) return { id, label, state: 'gone', detail: 'removed after viewing' }
      return { id, label, state: 'encrypted', detail: 'waiting to be opened' }
    }
    return { id, label, state: 'readable', detail: editOk ? 'edited text' : 'original' }
  }
  const bob = memberState('bob', 'Bob’s phone', delivered, opened, true)
  const laptop = s.laptop ? memberState('bob_web', 'Bob’s laptop', delivered, opened, false) : null
  // Carol is always online and opens it straight away.
  const carol = group ? memberState('carol', 'Carol’s phone', true, true, true) : null

  /* Bob's backup: taken after the message arrived, before anything else happened. */
  let backup: Place | null = null
  if (s.backup) {
    if (!delivered) backup = { id: 'backup', label: 'Bob’s backup', state: 'none', detail: 'nothing to back up yet' }
    else if (s.msg === 'viewonce') backup = { id: 'backup', label: 'Bob’s backup', state: 'none', detail: 'not modelled for view once' }
    else backup = { id: 'backup', label: 'Bob’s backup', state: 'readable', detail: disappeared ? 'still in the old backup' : 'original, as backed up' }
  }

  /* Ticks Alice sees */
  let ticks: Outcome['ticks'] = null
  if (!deletedForMe && !disappeared) ticks = !delivered ? 'sent' : opened && (group || s.receipts) ? 'read' : 'delivered'
  const ticksLabel =
    ticks === null ? 'no bubble' : revokeOk ? '“deleted” placeholder' : ticks === 'sent' ? 'one grey tick' : ticks === 'delivered' ? 'two grey ticks' : 'two blue ticks'

  /* Story: one line per thing that mattered */
  if (group) story.push('In a group, Alice encrypts the message once with her sender key, and the server fans a copy out to each member.')
  if (media) story.push(`The ${what} was encrypted on Alice’s phone and uploaded as a blob. Only the key and a pointer go in the message.`)
  if (group && !delivered) story.push('Carol got her copy straight away. In a group, Alice only sees two ticks once every member has it.')
  if (delivered) {
    story.push(`Bob was online, so the server handed the ${what} to his phone${s.laptop ? ' and his laptop (each gets its own encrypted copy)' : ''} and then deleted its copy.`)
  } else if (queueExpired) {
    story.push('Bob stayed offline for over 30 days, so the server dropped the queued message. Alice still sees one tick.')
  } else {
    story.push('Bob is offline, so the server holds the encrypted message in the offline queue, for up to 30 days.')
  }
  if (group && !s.receipts) story.push('Read receipts can’t be turned off for groups, so Bob’s setting makes no difference here.')
  if (!group && delivered && opened && !s.receipts) story.push('Bob read it, but his read receipts are off, so Alice only sees two grey ticks.')
  if (delivered && !opened) story.push(group ? 'Carol read it, but Bob hasn’t yet. Ticks turn blue only when every member has read it.' : 'Bob hasn’t opened the chat yet, so Alice sees two grey ticks.')
  if (viewedAway) story.push('Bob opened the view-once photo, so it was removed from his phone after viewing.')
  if (group && s.msg === 'viewonce' && !disappeared && !revokeOk) story.push('Carol opened the view-once photo, so it was removed from her phone after viewing.')
  if (viewExpired) story.push('Nobody opened the view-once photo within 14 days, so it expired.')
  if (disappeared) {
    story.push('The disappearing timer ran out, so each phone deleted its own copy. The server had nothing to delete.')
  }

  if (s.action === 'edit') {
    if (!canAct) story.push('Alice tried to edit, but the message had already disappeared.')
    else if (s.msg !== 'text') story.push('This playground only edits text messages. The Help Center says photos, videos and other media can’t be edited.')
    else if (!editOk) story.push(`Too late to edit: editing is only possible for 15 minutes, and this is ${times[s.time].label} later.`)
    else story.push(`Alice edited the text. The edit travels as its own encrypted message${delivered ? ' and Bob’s phone swaps the text' : ' and waits in the queue behind the original'}.`)
  }
  if (s.action === 'deleteMe' && canAct) story.push(`Delete for me only changed Alice’s phone. Nothing went to anyone else, so ${group ? 'the members’ copies are' : 'Bob’s copy is'} untouched.`)
  if (s.action === 'deleteAll') {
    if (!canAct) story.push('Alice tried to delete it, but the message had already disappeared.')
    else if (!revokeOk) story.push(`Too late for Delete for everyone: it’s only offered for 2 days, and this is ${times[s.time].label} later.`)
    else story.push(`Alice sent a revoke. ${group ? 'Carol’s phone replaced the message with a placeholder' + (delivered ? ', and so did Bob’s.' : '; Bob’s revoke waits in the queue.') : delivered ? 'Bob’s phone replaced the message with a placeholder.' : 'It waits in the queue and will replace the message when Bob comes back.'}`)
  }
  if (backup?.state === 'readable' && (revokeOk || editOk || disappeared)) {
    story.push('Bob’s backup was made earlier, so it still holds the original. Deletes and edits don’t reach backups, though disappearing messages are removed if a backup is restored.')
  }

  const places = [alice, queue, ...(blob ? [blob] : []), bob, ...(laptop ? [laptop] : []), ...(carol ? [carol] : []), ...(backup ? [backup] : [])]
  return { places, ticks, ticksLabel, story, lesson: buildLesson(s, { places, ticks, ticksLabel, editOk, revokeOk, deletedForMe, disappeared, delivered, text }) }
}

/* ------------------------------------------------------------- diagram */

const actors: Record<string, ActorDef> = {
  alice: cast.alice(-2.7, 3.4),
  edge: cast.edge(0, 3),
  bob: cast.bob(2.7, 3.4),
  offline_q: cast.queue(0, 6.3),
  blob: cast.blob(-1.4, 0.3),
  bob_web: cast.bobWeb(2.4, 7),
  backup: cast.backup(5.2, 3.4),
  carol: cast.carol(2.6, 0.2),
}

interface Built {
  places: Place[]
  ticks: Outcome['ticks']
  ticksLabel: string
  editOk: boolean
  revokeOk: boolean
  deletedForMe: boolean
  disappeared: boolean
  delivered: boolean
  text: string
}

function buildLesson(s: Settings, o: Built): Lesson {
  const state = Object.fromEntries(o.places.map((p) => [p.id, p.state]))
  const media = s.msg !== 'text'
  const group = s.chat === 'group'
  const show = ['alice', 'edge', 'bob', 'offline_q', ...(group ? ['carol'] : []), ...(media ? ['blob'] : []), ...(s.laptop ? ['bob_web'] : []), ...(s.backup ? ['backup'] : [])]
  const dim = o.delivered ? [] : ['bob', ...(s.laptop ? ['bob_web'] : [])]

  const links: Scene['links'] = [
    { from: 'alice', to: 'edge', flow: 'request', dashed: true },
    { from: 'edge', to: 'bob', flow: 'request', dashed: true },
    { from: 'edge', to: 'offline_q', flow: 'control', dashed: true },
  ]
  if (media) links.push({ from: 'edge', to: 'blob', flow: 'media', dashed: true })
  if (s.laptop) links.push({ from: 'edge', to: 'bob_web', flow: 'request', dashed: true })
  if (s.backup) links.push({ from: 'bob', to: 'backup' })
  if (group) links.push({ from: 'edge', to: 'carol', flow: 'request', dashed: true })

  const chips: Chip[] = []
  const animate: Scene['animate'] = []
  const dest = o.delivered ? 'bob' : 'offline_q'
  const goneAt = (id: string) => state[id] === 'gone'

  if (media) {
    chips.push({ id: 'p', at: 'blob', text: 'photo', flow: 'media', encrypted: true, erased: goneAt('blob') })
    animate.push({ chip: 'p', path: ['alice', 'edge', 'blob'] })
  }
  // The message itself: one copy per receiving device.
  const msgChip = media ? 'key + pointer' : CIPHER
  chips.push({ id: 'm', at: dest, text: msgChip, encrypted: true, flow: 'request', morphFrom: media ? undefined : ORIGINAL, erased: goneAt(dest) })
  const firstHop: Move[] = [{ chip: 'm', path: ['alice', 'edge', dest] }]
  if (s.laptop && o.delivered) {
    chips.push({ id: 'm2', at: 'bob_web', text: msgChip, encrypted: true, flow: 'request', erased: goneAt('bob_web') })
    firstHop.push({ chip: 'm2', path: ['alice', 'edge', 'bob_web'] })
  }
  if (group) {
    chips.push({ id: 'm3', at: 'carol', text: msgChip, encrypted: true, flow: 'request', erased: goneAt('carol') })
    firstHop.push({ chip: 'm3', path: ['alice', 'edge', 'carol'] })
  }
  animate.push(firstHop)

  if (s.backup && o.delivered && s.msg !== 'viewonce') {
    chips.push({ id: 'k', at: 'backup', text: 'backup copy', flow: 'request' })
    animate.push({ chip: 'k', path: ['bob', 'backup'] })
  }
  if (o.editOk || o.revokeOk) {
    const id = o.editOk ? 'edit' : 'revoke'
    const flow = o.editOk ? ('control' as const) : ('danger' as const)
    chips.push({ id, at: dest, text: id, encrypted: true, flow })
    const hop: Move[] = [{ chip: id, path: ['alice', 'edge', dest] }]
    if (group) {
      chips.push({ id: `${id}C`, at: 'carol', text: id, encrypted: true, flow })
      hop.push({ chip: `${id}C`, path: ['alice', 'edge', 'carol'] })
    }
    animate.push(hop)
  }
  if (o.deletedForMe) chips.push({ id: 'dm', at: 'alice', text: 'delete for me', flow: 'danger', erased: true })
  if (o.disappeared) chips.push({ id: 'timer', at: 'alice', text: 'timer up', flow: 'danger', erased: true })

  const bubbles: Record<string, Bubble> = {}
  if (o.ticks) {
    bubbles.alice = state.alice === 'placeholder' && o.revokeOk
      ? { text: 'You deleted this message', muted: true }
      : { text: o.text, ticks: o.ticks }
  }
  if (o.delivered) {
    if (state.bob === 'readable') bubbles.bob = { text: o.text }
    else if (state.bob === 'placeholder') bubbles.bob = { text: 'This message was deleted', muted: true }
    else if (state.bob === 'encrypted') bubbles.bob = { text: 'Photo · view once' }
    else if (s.msg === 'viewonce' && !o.disappeared && state.bob === 'gone') bubbles.bob = { text: s.bobOpens ? 'Opened' : 'Expired', muted: true }
  }

  if (group) {
    if (state.carol === 'readable') bubbles.carol = { text: o.text }
    else if (state.carol === 'placeholder') bubbles.carol = { text: 'This message was deleted', muted: true }
    else if (s.msg === 'viewonce' && !o.disappeared && state.carol === 'gone') bubbles.carol = { text: 'Opened', muted: true }
  }

  const readable = o.places.filter((p) => p.state === 'readable').length
  const onServers = o.places.filter((p) => (p.id === 'offline_q' || p.id === 'blob') && p.state === 'encrypted').length

  return {
    id: 'whatif',
    title: 'What if?',
    summary: '',
    minutes: 0,
    level: 'Beginner',
    metrics: ['ALICE SEES', 'READABLE COPIES', 'ON SERVERS'],
    youWillLearn: [],
    actors: show.map((id) => actors[id]),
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
            'ALICE SEES': o.ticksLabel,
            'READABLE COPIES': String(readable),
            'ON SERVERS': onServers ? `${onServers} encrypted` : 'nothing',
          },
        },
      },
    ],
  }
}

/* ------------------------------------------------------------- presets */

export const presets: { id: string; title: string; blurb: string; settings: Partial<Settings> }[] = [
  {
    id: 'backup',
    title: 'Deleted, but backed up',
    blurb: 'Alice deletes for everyone after Bob’s nightly backup.',
    settings: { action: 'deleteAll', backup: true, time: 2 },
  },
  {
    id: 'month',
    title: 'Offline for a month',
    blurb: 'Bob’s phone stays off for 31 days.',
    settings: { bobOnline: false, time: 6 },
  },
  {
    id: 'late-edit',
    title: 'Edit too late',
    blurb: 'Alice spots a typo an hour later.',
    settings: { action: 'edit', time: 1 },
  },
  {
    id: 'viewonce',
    title: 'View once, never opened',
    blurb: 'Bob gets it but doesn’t open it for 20 days.',
    settings: { msg: 'viewonce', bobOpens: false, time: 5 },
  },
  {
    id: 'stealth',
    title: 'Read receipts off',
    blurb: 'Bob reads it with receipts turned off.',
    settings: { receipts: false },
  },
  {
    id: 'group',
    title: 'Group, one member offline',
    blurb: 'Bob and Carol in a group; Bob’s phone is off.',
    settings: { chat: 'group', bobOnline: false, time: 1 },
  },
  {
    id: 'vanish',
    title: 'Disappearing + laptop',
    blurb: '24-hour timer, Bob on two devices, checked after 3 days.',
    settings: { disappearing: DAY, laptop: true, time: 3 },
  },
]
