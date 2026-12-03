import type { Lesson, Scene, Step } from '../../../engine/types'
import { at, cast } from './cast'

const chats = { id: 'chats', kind: 'database' as const, label: 'Chat store', sub: 'chats · saved chats', glyph: 'clock' as const, ...at(-2.4, 0.4) }

const links: Scene['links'] = [
  { from: 'alice', to: 'snap' },
  { from: 'snap', to: 'bob' },
  { from: 'snap', to: 'chats' },
  { from: 'snap', to: 'media' },
  { from: 'snap', to: 'story' },
  { from: 'story', to: 'cdn' },
  { from: 'snap', to: 'memories' },
  { from: 'memories', to: 'meo' },
  { from: 'snap', to: 'ai' },
]

/** Every row of the map, in the order the steps add them. */
const ROWS: string[][] = [
  ['Opened snap', 'deleted from servers', 'once opened by all'],
  ['Unopened snap', 'servers', 'up to 31 days'],
  ['Chat', 'servers + phones', 'per chat setting'],
  ['Saved chat', 'servers + phones', 'while saved'],
  ['Story', 'servers + CDN', 'usually 24 hours'],
  ['Spotlight', 'servers + CDN', 'until you delete it'],
  ['Memories', 'Snap’s cloud', 'until you delete it'],
  ['My Eyes Only', 'Snap’s cloud, encrypted', 'until you delete it'],
  ['My AI chats', 'servers', 'until you delete them'],
]
const table = (n: number) => ({ head: ['Content', 'Where', 'How long'], rows: ROWS.slice(0, n) })

function mapStep(n: number, s: Omit<Step, 'scene' | 'table'> & { scene: Scene }): Step {
  return { ...s, table: table(n), scene: { links, ...s.scene } }
}

export const dataMap: Lesson = {
  id: '4.1',
  title: 'The Data Map',
  summary: 'Every kind of content, where it lives, and how long it stays: one row at a time.',
  minutes: 8,
  level: 'Beginner',
  metrics: ['CONTENT', 'WHERE', 'HOW LONG'],
  youWillLearn: [
    'Which content disappears by default and which is kept',
    'Where each kind of content is stored',
    'Which deletions are up to you',
  ],
  actors: [
    chats,
    cast.media(0, 0),
    cast.story(2.4, 0.4),
    cast.alice(-3.2, 3.3),
    cast.snap(0, 3.1),
    cast.bob(3.2, 3.3),
    cast.cdn(3.6, 6.2),
    cast.ai(-3.2, 6.8),
    cast.memories(-0.6, 6.6),
    cast.meo(1.4, 7.6),
  ],
  steps: [
    mapStep(1, {
      title: 'Opened snaps',
      badge: 'documented',
      body: [
        'Start with the core promise. Once every recipient has opened a snap, Snap’s servers are designed to delete it, by default.',
        'The table on this page grows one row per step. By the end it shows every kind of content in the app.',
      ],
      keyIdea: 'The default is to forget.',
      scene: {
        chips: [{ id: 's', at: 'media', text: 'opened snap', flow: 'danger', erased: true }],
        metrics: { CONTENT: 'opened snap', WHERE: 'deleted', 'HOW LONG': 'until opened by all' },
      },
    }),
    mapStep(2, {
      title: 'Unopened snaps',
      badge: 'documented',
      body: [
        'A snap nobody has opened waits on the servers for its recipient (lesson 2.3).',
        'It doesn’t wait forever: unopened snaps are deleted after 31 days.',
      ],
      scene: {
        focus: [{ id: 'media', note: 'Waits up to 31 days' }],
        chips: [{ id: 's', at: 'media', text: 'unopened snap', flow: 'media' }],
        metrics: { CONTENT: 'unopened snap', WHERE: 'servers', 'HOW LONG': 'up to 31 days' },
      },
    }),
    mapStep(3, {
      title: 'Chats',
      badge: 'documented',
      body: [
        'Chats live on the phones in the conversation and on Snap’s servers until their timer runs out.',
        'The timer is the chat’s setting: after viewing, 24 hours after viewing (the default), 7 days, or never.',
      ],
      scene: {
        focus: [{ id: 'chats' }],
        chips: [{ id: 'c', at: 'chats', text: 'chats · 24 h', flow: 'request' }],
        metrics: { CONTENT: 'chat', WHERE: 'servers + phones', 'HOW LONG': 'per setting' },
      },
    }),
    mapStep(4, {
      title: 'Saved chats',
      badge: 'documented',
      body: [
        'A saved message ignores the timer. It stays on the servers and the phones while it is saved, and everyone in the chat can see it was saved (lesson 3.2).',
        'Snap adds one caveat: if two people stop being friends, saved messages between them may be removed over time.',
      ],
      scene: {
        focus: [{ id: 'chats', note: 'Kept while saved' }],
        chips: [{ id: 'c', at: 'chats', text: 'saved chat', flow: 'control' }],
        metrics: { CONTENT: 'saved chat', WHERE: 'servers + phones', 'HOW LONG': 'while saved' },
      },
    }),
    mapStep(5, {
      title: 'Stories',
      badge: 'documented',
      body: [
        'A Story is posted once and watched by many. It is stored on the servers, and Snap’s engineering blog says content partners bring media close to the people watching.',
        'Most Stories are set to expire after 24 hours, and the servers delete them when they do, unless the Story was saved: to Memories, to a Public Profile, or in a chat.',
      ],
      scene: {
        focus: [{ id: 'story', note: 'Usually 24 hours' }, { id: 'cdn' }],
        chips: [{ id: 's', at: 'story', text: 'Alice’s Story', flow: 'media' }],
        metrics: { CONTENT: 'Story', WHERE: 'servers + CDN', 'HOW LONG': 'usually 24 hours' },
      },
    }),
    mapStep(6, {
      title: 'Spotlight',
      badge: 'documented',
      body: [
        'Spotlight is for public videos meant to reach people you don’t know. Unlike Stories, a Spotlight video stays until you delete it.',
        'It is public and kept: the opposite of a snap.',
      ],
      scene: {
        focus: [{ id: 'cdn', note: 'Public, kept until deleted' }],
        chips: [{ id: 's', at: 'cdn', text: 'Spotlight video', flow: 'media' }],
        metrics: { CONTENT: 'Spotlight', WHERE: 'servers + CDN', 'HOW LONG': 'until you delete it' },
      },
    }),
    mapStep(7, {
      title: 'Memories',
      badge: 'documented',
      body: [
        'Memories is Snap’s cloud backup for snaps and Stories you choose to save. Snap keeps it as long as you need it; when you delete something, the servers are designed to erase it as soon as possible.',
        'Only you see your Memories, unless you share something from them again.',
      ],
      scene: {
        focus: [{ id: 'memories', note: 'Kept until you delete it' }],
        chips: [{ id: 'm', at: 'memories', text: 'saved snaps', flow: 'media' }],
        metrics: { CONTENT: 'Memories', WHERE: 'Snap’s cloud', 'HOW LONG': 'until you delete it' },
      },
    }),
    mapStep(8, {
      title: 'My Eyes Only',
      badge: 'documented',
      body: [
        'My Eyes Only is a locked part of Memories, opened with a passcode. Snap says the snaps in it are kept encrypted.',
        'If you forget the passcode, Snap says it can’t help you recover them (lesson 6.2).',
      ],
      scene: {
        focus: [{ id: 'meo', note: 'Lost passcode: no recovery' }],
        chips: [{ id: 'm', at: 'meo', text: 'locked', flow: 'media' }],
        metrics: { CONTENT: 'My Eyes Only', WHERE: 'Snap’s cloud, encrypted', 'HOW LONG': 'until you delete it' },
      },
    }),
    mapStep(9, {
      title: 'My AI, and the whole map',
      badge: 'documented',
      body: [
        'Conversations with My AI, Snap’s chatbot, don’t disappear like chats with friends: they are stored until you delete them, and Snap uses them to improve its products. (To reply, My AI only uses the last 24 hours.)',
        'Now the map is complete. The top rows vanish by default; everything below them stays until someone deletes it.',
      ],
      keyIdea: 'Ephemeral by default, permanent by choice.',
      scene: {
        focus: [{ id: 'ai', note: 'Kept until you delete it' }],
        chips: [{ id: 'a', at: 'ai', text: 'My AI chats', flow: 'request' }],
        metrics: { CONTENT: 'everything', WHERE: 'see the table', 'HOW LONG': 'see the table' },
      },
    }),
  ],
}
