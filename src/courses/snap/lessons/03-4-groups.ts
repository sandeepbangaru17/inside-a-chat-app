import type { Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const store = { id: 'chats', kind: 'database' as const, label: 'Group chat store', sub: 'members · messages · saves', glyph: 'clock' as const, ...at(0, 0.2) }
const all = ['alice', 'snap', 'bob', 'carol', 'chats']
const wire = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
  { from: 'snap', to: 'carol', dashed: true },
  { from: 'snap', to: 'chats', dashed: true },
]
const fan = [
  { from: 'alice', to: 'snap', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'bob', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'carol', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'chats', dashed: true },
]

export const groups: Lesson = {
  id: '3.4',
  title: 'Group Chats',
  summary: 'One message, many phones: fan-out, a status per member, and what leaving takes with you.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['MEMBERS', 'VIEWED BY', 'DELETED'],
  youWillLearn: [
    'How one message reaches every member',
    'When group messages are deleted',
    'What happens to your messages when you leave',
  ],
  actors: [store, cast.alice(-2.6, 3.4), cast.snap(0, 3), cast.bob(2.6, 3.4), cast.carol(0.2, 6.6, { label: "Carol's phone" })],
  steps: [
    {
      title: 'A group of friends',
      badge: 'documented',
      body: [
        'Alice makes a group for the weekend trip with Bob and Carol. Snap’s support pages say a group chat can hold you plus up to 200 friends.',
        'The server keeps the member list. Every message to the group is checked against it.',
      ],
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'g', at: 'chats', text: 'Trip: Alice, Bob, Carol', flow: 'control' }],
        focus: [{ id: 'chats', note: 'Member list lives here' }],
        metrics: { MEMBERS: '3', 'VIEWED BY': '—', DELETED: '—' },
      },
    },
    {
      title: 'One send, many deliveries',
      badge: 'model',
      body: [
        'Alice sends one message. Her phone uploads it once, and the servers deliver it to each member: they fan it out.',
        'With 3 members that is 2 deliveries; with 200 it is 199. Fanning out on the server saves Alice’s phone from sending the same thing 199 times.',
      ],
      keyIdea: 'Upload once, the server fans out.',
      scene: {
        show: all,
        links: fan,
        chips: [
          { id: 'b', at: 'bob', text: 'Chat: train at 9', flow: 'request' },
          { id: 'c', at: 'carol', text: 'Chat: train at 9', flow: 'request' },
        ],
        animate: [[{ chip: 'b', path: ['alice', 'snap', 'bob'] }, { chip: 'c', path: ['alice', 'snap', 'carol'] }]],
        metrics: { MEMBERS: '3', 'VIEWED BY': 'nobody yet', DELETED: '—' },
      },
    },
    {
      title: 'A status per member',
      badge: 'model',
      body: [
        'Each member’s phone sends its own receipts. Bob views the message straight away; Carol is busy.',
        'The server tracks each member separately, and the group shows who has viewed. Until Carol views it, it isn’t viewed by everyone.',
      ],
      scene: {
        show: all,
        links: [...wire, { from: 'bob', to: 'snap', flow: 'response', dashed: true }],
        chips: [{ id: 'r', at: 'alice', text: 'Bob viewed', flow: 'response' }],
        animate: [{ chip: 'r', path: ['bob', 'snap', 'alice'] }],
        dim: ['carol'],
        metrics: { MEMBERS: '3', 'VIEWED BY': 'Bob (1 of 2)', DELETED: '—' },
      },
    },
    {
      title: 'Deleted 24 hours after everyone has viewed',
      badge: 'documented',
      body: [
        'By default, group chat messages are deleted 24 hours after everyone in the group has viewed them.',
        'Carol views it that evening, so the 24 hours start then. In a big group, one member who never opens the chat keeps the clock from starting, but the 31-day limit still applies.',
      ],
      keyIdea: 'In a group, the slowest reader starts the clock.',
      scene: {
        show: all,
        links: [...wire, { from: 'carol', to: 'snap', flow: 'response', dashed: true }],
        chips: [
          { id: 'r', at: 'alice', text: 'Carol viewed', flow: 'response' },
          { id: 't', at: 'chats', text: 'train at 9 · 24 h', flow: 'request' },
        ],
        animate: [{ chip: 'r', path: ['carol', 'snap', 'alice'] }],
        metrics: { MEMBERS: '3', 'VIEWED BY': 'everyone', DELETED: 'in 24 h' },
      },
    },
    {
      title: 'Saves are public in a group too',
      badge: 'documented',
      body: [
        'Bob saves the train time. As in a one-to-one chat, everyone in the group sees that it was saved, and it stays while it is saved.',
        'In a group of 200, that means 199 people can see what you chose to keep.',
      ],
      scene: {
        show: all,
        links: [
          { from: 'bob', to: 'snap', flow: 'control', dashed: true },
          { from: 'snap', to: 'alice', flow: 'control', dashed: true },
          { from: 'snap', to: 'carol', flow: 'control', dashed: true },
          { from: 'snap', to: 'chats', flow: 'control', dashed: true },
        ],
        chips: [
          { id: 'a', at: 'alice', text: 'Bob saved', flow: 'control' },
          { id: 'c', at: 'carol', text: 'Bob saved', flow: 'control' },
        ],
        animate: [[{ chip: 'a', path: ['bob', 'snap', 'alice'] }, { chip: 'c', path: ['bob', 'snap', 'carol'] }]],
        metrics: { MEMBERS: '3', 'VIEWED BY': 'everyone', DELETED: 'not while saved' },
      },
    },
    {
      title: 'Leaving takes your messages with you',
      badge: 'documented',
      body: [
        'After the trip, Carol leaves the group. Snap says the snaps and chats you sent are cleared from the group when you leave, even ones someone saved.',
        'The server removes them and tells every remaining phone to do the same. Anything that was screenshotted stays outside the app, as always.',
      ],
      keyIdea: 'Leave a group, and what you sent leaves with you.',
      scene: {
        show: all,
        links: [
          { from: 'carol', to: 'snap', flow: 'danger', dashed: true },
          { from: 'snap', to: 'alice', flow: 'danger', dashed: true },
          { from: 'snap', to: 'bob', flow: 'danger', dashed: true },
          { from: 'snap', to: 'chats', flow: 'danger', dashed: true },
        ],
        chips: [{ id: 'x', at: 'chats', text: 'Carol’s messages', flow: 'danger', erased: true }],
        dim: ['carol'],
        bubbles: { alice: { text: 'Carol left the group', muted: true } },
        metrics: { MEMBERS: '2', 'VIEWED BY': '—', DELETED: 'Carol’s, even saved' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A group message is uploaded once and fanned out to every member. Each member sends their own receipts, and the 24-hour timer starts only when everyone has viewed.',
        'Saves are visible to the whole group, and leaving clears what you sent.',
      ],
      keyIdea: 'Groups multiply deliveries, receipts and witnesses.',
      scene: {
        show: all,
        links: wire,
        metrics: { MEMBERS: 'up to 201', 'VIEWED BY': 'tracked per member', DELETED: '24 h after all viewed' },
      },
    },
  ],
}
