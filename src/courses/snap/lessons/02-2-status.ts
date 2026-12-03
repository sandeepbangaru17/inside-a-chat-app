import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'bob', 'carol', 'media']
const wire = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
]
const back = [
  { from: 'bob', to: 'snap', flow: 'response' as const, dashed: true },
  { from: 'snap', to: 'alice', flow: 'response' as const, dashed: true },
]

export const status: Lesson = {
  id: '2.2',
  title: 'Sent, Delivered, Opened, Replayed',
  summary: 'The small icons next to each chat, and the receipts that travel back to update them.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['ALICE SEES', 'RECEIPTS', 'KIND'],
  youWillLearn: [
    'What the status icons on the chat screen mean',
    'How Alice’s phone learns that Bob opened her snap',
    'When a snap can be replayed, and who finds out',
  ],
  actors: [
    cast.media(0, 0),
    cast.alice(-2.6, 3.4),
    cast.snap(0, 3),
    cast.bob(2.6, 3.4),
    cast.carol(2.6, 6.6, { label: "Carol's phone" }),
  ],
  steps: [
    {
      title: 'One icon per conversation',
      badge: 'documented',
      body: [
        'Next to each friend on the chat screen is a small icon showing the latest thing that happened: you sent something, they opened it, they sent you something, you viewed it.',
        'Snap’s icon guide has separate icons for a Snap without sound, a Snap with sound and a Chat. A grey icon means something is pending and may have expired.',
      ],
      keyIdea: 'The icon is a tiny summary of the last event.',
      scene: {
        show: all,
        dim: ['carol', 'media'],
        links: wire,
        bubbles: { alice: { text: 'Bob · Sent · 2m' } },
        metrics: { 'ALICE SEES': 'Sent', RECEIPTS: '0', KIND: 'Snap, no sound' },
      },
    },
    {
      title: 'Colours tell the kind apart',
      badge: 'reported',
      body: [
        'In the icons, colour shows the kind of message. As widely described: red for a Snap without sound, purple for a Snap with sound, and blue for a Chat.',
        'Shape shows the direction and state: an arrow for something you sent, a square for something you received, filled until it is opened, then an outline.',
      ],
      table: {
        head: ['Colour', 'Kind'],
        rows: [
          ['red', 'Snap without sound'],
          ['purple', 'Snap with sound'],
          ['blue', 'Chat'],
          ['grey', 'pending, may have expired'],
        ],
      },
      scene: {
        show: all,
        dim: ['carol', 'media'],
        links: wire,
        chips: [{ id: 's', at: 'bob', text: 'Snap · no sound', flow: 'request' }],
        animate: [{ chip: 's', path: ['alice', 'snap', 'bob'] }],
        bubbles: { alice: { text: 'Bob · Sent' } },
        metrics: { 'ALICE SEES': 'Sent', RECEIPTS: '0', KIND: 'Snap, no sound' },
      },
    },
    {
      title: 'Receipts travel back',
      badge: 'model',
      body: [
        'Alice’s phone only knows what it is told. When Bob’s phone receives the snap, and again when Bob opens it, his app sends a receipt back through the servers.',
        'Each receipt updates the server’s record and Alice’s icon: Sent, then Opened.',
      ],
      keyIdea: 'Status is news from the other phone.',
      scene: {
        show: all,
        dim: ['carol', 'media'],
        links: [...wire, ...back],
        chips: [{ id: 'r', at: 'alice', text: 'opened', flow: 'response' }],
        animate: [{ chip: 'r', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: 'Bob · Opened' } },
        metrics: { 'ALICE SEES': 'Opened', RECEIPTS: '1', KIND: 'Snap, no sound' },
      },
    },
    {
      title: 'Replaying a snap',
      badge: 'documented',
      body: [
        'Bob can replay a snap, but only right after viewing it: once he leaves the Chat screen, the chance is gone.',
        'A replay sends another receipt, and Alice sees a replay icon. Subscribers to Snap’s paid plan get an extra replay.',
      ],
      scene: {
        show: all,
        dim: ['carol'],
        links: [...wire, ...back, { from: 'snap', to: 'media', flow: 'media', dashed: true }],
        chips: [{ id: 'r', at: 'alice', text: 'replayed', flow: 'response' }],
        animate: [{ chip: 'r', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: 'Bob · Replayed' }, bob: { text: 'Replay?' } },
        metrics: { 'ALICE SEES': 'Replayed', RECEIPTS: '2', KIND: 'Snap, no sound' },
      },
    },
    {
      title: 'Receipts are tiny',
      badge: 'model',
      body: [
        'A receipt says only: this message, this person, this event, this time. That makes it a few dozen bytes, thousands of times smaller than the snap.',
        'Small control messages like this, for receipts, screenshots and typing, make up much of the traffic. They are cheap to send, so the app can afford to report every event.',
      ],
      scene: {
        show: all,
        dim: ['carol', 'media'],
        links: [...wire, ...back],
        chips: [{ id: 'r', at: 'snap', text: '#81 · Bob · opened · 14:02', flow: 'response' }],
        animate: [{ chip: 'r', path: ['bob', 'snap'] }],
        focus: [{ id: 'snap', note: 'Updates the record, forwards to Alice' }],
        metrics: { 'ALICE SEES': 'Opened', RECEIPTS: '≈ 40 bytes each', KIND: 'control message' },
      },
    },
    {
      title: 'One status per person',
      badge: 'model',
      body: [
        'Send a snap to a group, and the servers track each member separately. Bob may have opened it while Carol hasn’t yet.',
        'That is why a group snap isn’t “opened by all” until the last member opens it, and why the server copy stays until then.',
      ],
      keyIdea: 'Each recipient sends their own receipts.',
      scene: {
        show: all,
        links: [...wire, ...back, { from: 'snap', to: 'carol', dashed: true }, { from: 'snap', to: 'media', flow: 'media', dashed: true }],
        chips: [
          { id: 'r', at: 'alice', text: 'Bob: opened', flow: 'response' },
          { id: 'm', at: 'media', text: 'photo', flow: 'media' },
        ],
        animate: [{ chip: 'r', path: ['bob', 'snap', 'alice'] }],
        focus: [{ id: 'carol', note: 'Not opened yet' }],
        metrics: { 'ALICE SEES': 'Bob ✓ · Carol …', RECEIPTS: '1 of 2', KIND: 'group snap' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Every icon on the chat screen is built from receipts: small messages each phone sends when it receives, opens, replays or screenshots something.',
        'The next lesson asks what happens when no receipt ever comes back.',
      ],
      keyIdea: 'Status icons are receipts made visible.',
      scene: {
        show: all,
        links: [...wire, ...back, { from: 'snap', to: 'carol', dashed: true }],
        bubbles: { alice: { text: 'Bob · Opened' } },
        metrics: { 'ALICE SEES': 'Opened', RECEIPTS: 'one per event', KIND: 'any' },
      },
    },
  ],
}
