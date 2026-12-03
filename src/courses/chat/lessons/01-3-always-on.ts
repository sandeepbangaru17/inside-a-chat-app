import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

type Links = NonNullable<Scene['links']>

const base: Links = [
  { from: 'edge', to: 'presence' },
  { from: 'edge', to: 'push' },
]
const aliceLive: Links = [{ from: 'alice', to: 'edge', flow: 'request', dashed: true }]
const bobLive: Links = [{ from: 'edge', to: 'bob', flow: 'request', dashed: true }]

export const alwaysOn: Lesson = {
  id: '1.3',
  title: 'The Always-On Connection',
  summary: 'One long-lived encrypted connection carries everything; push wakes the app when it is closed.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['CONNECTION', 'ALICE IS', 'RETRY IN'],
  youWillLearn: [
    'How the app stays reachable without polling',
    'What happens when the phone goes to sleep',
    'Why reconnects back off on a bad network',
  ],
  actors: [
    { id: 'presence', kind: 'database', label: 'Presence', sub: 'online · last seen', glyph: 'user', ...at(-1.5, 0.5) },
    cast.alice(-2.6, 3.4),
    cast.edge(0, 3),
    cast.bob(2.6, 3.4),
    cast.push(-1.3, 6.2),
  ],
  steps: [
    {
      title: 'Opening the app: a secure handshake',
      badge: 'documented',
      body: [
        'When Alice opens the app, her phone connects to a chat server and runs a handshake based on the Noise Protocol Framework.',
        'Both sides agree on fresh keys for this connection. Everything sent over it is encrypted in transit, on top of the end-to-end encryption on each message.',
      ],
      keyIdea: 'Two layers: the pipe is encrypted, and so is every message inside it.',
      scene: {
        show: ['alice', 'edge', 'presence'],
        links: [{ from: 'edge', to: 'presence' }, { from: 'alice', to: 'edge' }],
        chips: [
          { id: 'h1', at: 'edge', text: 'hello', flow: 'control' },
          { id: 'h2', at: 'alice', text: 'hello back', flow: 'response' },
        ],
        animate: [
          { chip: 'h1', path: ['alice', 'edge'] },
          { chip: 'h2', path: ['edge', 'alice'] },
        ],
        metrics: { CONNECTION: 'handshake', 'ALICE IS': 'connecting', 'RETRY IN': '—' },
      },
    },
    {
      title: 'Keeping the line open',
      badge: 'model',
      body: [
        'After the handshake the connection stays open. Small keep-alive signals stop routers and the OS from treating it as idle and closing it.',
        'Exact intervals aren’t public; the idea is what matters. The server can push data down at any moment instead of the phone asking every few seconds.',
      ],
      keyIdea: 'Push down an open pipe beats polling.',
      scene: {
        show: ['alice', 'edge', 'presence'],
        links: [{ from: 'edge', to: 'presence' }, ...aliceLive],
        chips: [
          { id: 'ping', at: 'edge', text: 'ping', flow: 'control' },
          { id: 'pong', at: 'alice', text: 'pong', flow: 'response' },
        ],
        animate: [
          { chip: 'ping', path: ['alice', 'edge'] },
          { chip: 'pong', path: ['edge', 'alice'] },
        ],
        metrics: { CONNECTION: 'open', 'ALICE IS': 'connected', 'RETRY IN': '—' },
      },
    },
    {
      title: '“Online”',
      badge: 'documented',
      body: [
        'While Alice has the app open, the service marks her as online. Contacts with an open chat to her can see “online”, subject to her privacy settings.',
        'This presence information is metadata the server has to know in order to show it.',
      ],
      scene: {
        show: ['alice', 'edge', 'presence', 'bob'],
        links: [{ from: 'edge', to: 'presence' }, ...aliceLive, ...bobLive],
        focus: [{ id: 'presence', note: 'Alice · online' }],
        chips: [
          { id: 'on', at: 'presence', text: 'Alice: online', flow: 'control' },
          { id: 'on2', at: 'bob', text: 'Alice: online', flow: 'control' },
        ],
        animate: [{ chip: 'on', path: ['alice', 'edge', 'presence'] }, { chip: 'on2', path: ['edge', 'bob'] }],
        metrics: { CONNECTION: 'open', 'ALICE IS': 'online', 'RETRY IN': '—' },
      },
    },
    {
      title: 'Into the background',
      badge: 'model',
      body: [
        'Alice locks her phone. To save battery, the operating system can pause the app and its connection soon after.',
        'The server records when she was last active; that becomes her “last seen”, again filtered by her privacy settings.',
      ],
      keyIdea: 'A closed app is unreachable until something wakes it.',
      scene: {
        show: ['alice', 'edge', 'presence', 'bob'],
        dim: ['alice'],
        links: [{ from: 'edge', to: 'presence' }, ...bobLive],
        focus: [{ id: 'presence', note: 'Alice · last seen 10:42' }],
        chips: [{ id: 'last', at: 'presence', text: 'last seen 10:42', flow: 'control' }],
        metrics: { CONNECTION: 'closed', 'ALICE IS': 'asleep', 'RETRY IN': '—' },
      },
    },
    {
      title: 'Push wakes the app',
      badge: 'model',
      body: [
        'Bob sends Alice a message. The servers can’t reach her app, so they ask Apple’s or Google’s push service to wake it.',
        'Alice’s app wakes, reconnects to a chat server and pulls the waiting message over its own encrypted connection.',
      ],
      keyIdea: 'Push is the doorbell; the message comes in through the app’s own door.',
      scene: {
        show: ['alice', 'edge', 'presence', 'bob', 'push'],
        links: [...base, ...bobLive, { from: 'push', to: 'alice', flow: 'control', dashed: true }, ...aliceLive],
        focus: [{ id: 'push', note: 'Wake-up signal' }],
        chips: [enc('msg', 'alice'), { id: 'wake', at: 'alice', text: 'wake up', flow: 'control' }],
        animate: [
          { chip: 'msg', path: ['bob', 'edge'] },
          { chip: 'wake', path: ['edge', 'push', 'alice'] },
          { chip: 'msg', path: ['edge', 'alice'] },
        ],
        metrics: { CONNECTION: 'reconnected', 'ALICE IS': 'online', 'RETRY IN': '—' },
      },
    },
    {
      title: 'Bad network: back off and retry',
      badge: 'model',
      body: [
        'On a weak signal, connection attempts fail. If every phone retried instantly, millions of devices would hammer the servers after an outage.',
        'So clients wait longer after each failure (for example 1s, 2s, 4s) with a little randomness. Messages wait safely on the phone until a connection succeeds.',
      ],
      keyIdea: 'Exponential backoff keeps a reconnect storm from becoming an outage.',
      scene: {
        show: ['alice', 'edge', 'presence', 'bob'],
        links: [{ from: 'edge', to: 'presence' }, ...bobLive, { from: 'alice', to: 'edge', flow: 'danger', dashed: true }],
        chips: [
          { id: 'r1', at: 'edge', text: 'try 1 ✗', flow: 'danger', erased: true },
          { id: 'r2', at: 'edge', text: 'try 2 ✗', flow: 'danger', erased: true },
          { id: 'r3', at: 'edge', text: 'try 3 ✓', flow: 'response' },
        ],
        animate: [
          { chip: 'r1', path: ['alice', 'edge'] },
          { chip: 'r2', path: ['alice', 'edge'] },
          { chip: 'r3', path: ['alice', 'edge'] },
        ],
        metrics: { CONNECTION: 'retrying', 'ALICE IS': 'connecting', 'RETRY IN': '1s → 2s → 4s' },
      },
    },
    {
      title: 'Recap: one pipe, many signals',
      badge: 'model',
      body: [
        'The same connection carries encrypted messages, delivery and read receipts, “typing…” indicators and presence updates.',
        'Receipts and typing are tiny messages of their own. You’ll see them again in Module 02.',
      ],
      keyIdea: 'One connection carries messages, receipts, typing and presence.',
      scene: {
        show: ['alice', 'edge', 'presence', 'bob', 'push'],
        links: [...base, ...aliceLive, ...bobLive],
        chips: [
          enc('c1', 'bob'),
          { id: 'c2', at: 'bob', text: 'receipt ✓✓', flow: 'response' },
          { id: 'c3', at: 'bob', text: 'typing…', flow: 'control' },
          { id: 'c4', at: 'bob', text: 'online', flow: 'control' },
        ],
        animate: [
          { chip: 'c1', path: ['alice', 'edge', 'bob'] },
          { chip: 'c2', path: ['alice', 'edge', 'bob'] },
          { chip: 'c3', path: ['alice', 'edge', 'bob'] },
          { chip: 'c4', path: ['alice', 'edge', 'bob'] },
        ],
        metrics: { CONNECTION: 'open', 'ALICE IS': 'online', 'RETRY IN': '—' },
      },
    },
  ],
}
