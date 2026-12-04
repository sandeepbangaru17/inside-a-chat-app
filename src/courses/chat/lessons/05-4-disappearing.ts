import type { Chip, Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage, stageLinks as L } from './cast'

const TEXT = 'Door code is 4821'
const links: Scene['links'] = [...L.dbs, L.alice, L.bob]
const base = ['alice', 'alice_db', 'edge', 'bob', 'bob_db']
const aCopy: Chip = { id: 'a', at: 'alice_db', text: `⏱ ${TEXT}`, flow: 'request' }
const bCopy: Chip = { id: 'b', at: 'bob_db', text: `⏱ ${TEXT}`, flow: 'request' }

export const disappearing: Lesson = {
  id: '5.4',
  title: 'Disappearing Messages',
  summary: 'Each phone runs its own timer and deletes its own copy; nothing is erased centrally.',
  minutes: 8,
  level: 'Intermediate',
  metrics: ['TIMER', 'ALICE’S COPY', 'BOB’S COPY'],
  youWillLearn: [
    'Who actually deletes a disappearing message',
    'What “Keep in chat” does',
    'Which copies survive the timer',
  ],
  actors: [
    cast.backup(1.5, 0.4, { sub: 'Bob’s Google Drive / iCloud' }),
    stage.alice,
    stage.aliceDb,
    stage.edge,
    stage.bob,
    stage.bobDb,
    cast.carol(0.1, 6.7),
  ],
  steps: [
    {
      title: 'Turn on the timer',
      badge: 'documented',
      body: [
        'Alice turns on disappearing messages in her chat with Bob. The options are 24 hours, 7 days or 90 days.',
        'It only applies to new messages sent after the setting is on.',
      ],
      scene: {
        show: base,
        links,
        focus: [{ id: 'alice', note: 'Timer: 7 days' }],
        bubbles: { alice: { text: 'Disappearing messages: 7 days', muted: true } },
        metrics: { TIMER: '7 days', 'ALICE’S COPY': '—', 'BOB’S COPY': '—' },
      },
    },
    {
      title: 'Everyone in the chat is told',
      badge: 'documented',
      body: [
        'The setting change is sent as a small control message, so Bob’s phone switches on the same timer and both chats show a notice.',
        'Either person can change or turn off the timer.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: 'Disappearing messages: 7 days', muted: true }, bob: { text: 'Alice turned on: 7 days', muted: true } },
        chips: [enc('s', 'bob', { text: 'timer = 7d', flow: 'control' })],
        animate: [{ chip: 's', path: ['alice', 'edge', 'bob'] }],
        metrics: { TIMER: '7 days', 'ALICE’S COPY': '—', 'BOB’S COPY': '—' },
      },
    },
    {
      title: 'Each phone runs its own timer',
      badge: 'model',
      body: [
        'Alice sends a door code. Each phone stores its copy along with the timer. The countdown starts when the message is sent.',
        'There is no central “delete” command: every device is responsible for deleting its own copy on time.',
      ],
      keyIdea: 'Disappearing = each device deletes its own copy on schedule.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        chips: [aCopy, bCopy, enc('m', 'bob')],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'bob'] }],
        metrics: { TIMER: '7 days', 'ALICE’S COPY': '⏱ 7d left', 'BOB’S COPY': '⏱ 7d left' },
      },
    },
    {
      title: 'The server never had it',
      badge: 'documented',
      body: [
        'The server didn’t keep the delivered message anyway, so there is nothing to clean up centrally. Disappearing messages are about the copies on phones.',
      ],
      scene: {
        show: base,
        links,
        focus: [{ id: 'edge', note: 'Delivered: already gone here' }],
        chips: [aCopy, bCopy],
        metrics: { TIMER: '7 days', 'ALICE’S COPY': '⏱ 6d left', 'BOB’S COPY': '⏱ 6d left' },
      },
    },
    {
      title: 'Time’s up',
      badge: 'documented',
      body: [
        'Seven days after sending, each phone deletes the message from its chat. If Bob hasn’t opened the app in that time the message still disappears, though a notification preview might have shown it.',
      ],
      scene: {
        show: base,
        links,
        chips: [
          { ...aCopy, flow: 'danger', erased: true },
          { ...bCopy, flow: 'danger', erased: true },
        ],
        metrics: { TIMER: '7 days', 'ALICE’S COPY': 'deleted', 'BOB’S COPY': 'deleted' },
      },
    },
    {
      title: '“Keep in chat”',
      badge: 'documented',
      body: [
        'Before it expires, someone can choose Keep in chat for a message. It then stays for everyone in the chat. The sender is notified and has the final say: they can unkeep it for about 30 days.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { bob: { text: `${TEXT} · Kept` } },
        chips: [
          { ...aCopy, text: `📌 ${TEXT}` },
          { ...bCopy, text: `📌 ${TEXT}` },
          enc('k', 'alice', { text: 'keep msg', flow: 'control' }),
        ],
        animate: [{ chip: 'k', path: ['bob', 'edge', 'alice'] }],
        metrics: { TIMER: '7 days', 'ALICE’S COPY': 'kept', 'BOB’S COPY': 'kept' },
      },
    },
    {
      title: 'What survives the timer',
      badge: 'documented',
      body: [
        'A screenshot, a forward to a chat without disappearing messages, or a quoted reply are copies the timer doesn’t control.',
        'A backup made before the message disappeared includes it, but disappearing messages are removed when that backup is restored.',
      ],
      keyIdea: 'The timer deletes the message, not every copy of it.',
      scene: {
        show: [...base, 'backup', 'carol'],
        links: [...links!, { from: 'bob', to: 'backup' }, { from: 'edge', to: 'carol', flow: 'request', dashed: true }],
        bubbles: { carol: { text: `Forwarded · ${TEXT}`, muted: true } },
        chips: [
          { id: 'k', at: 'backup', text: 'in last backup', flow: 'request' },
          { id: 'c', at: 'carol', text: 'forwarded copy', flow: 'request' },
        ],
        metrics: { TIMER: '7 days', 'ALICE’S COPY': 'deleted', 'BOB’S COPY': 'deleted' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Disappearing messages are a chat setting (24 hours, 7 days or 90 days) shared with everyone in the chat. Each phone deletes its own copies on time. Keep in chat, screenshots, forwards and earlier backups can preserve the content.',
      ],
      keyIdea: 'A shared timer, enforced by every phone.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: 'Disappearing messages: 7 days', muted: true }, bob: { text: 'Disappearing messages: 7 days', muted: true } },
        metrics: { TIMER: '7 days', 'ALICE’S COPY': 'auto-deleted', 'BOB’S COPY': 'auto-deleted' },
      },
    },
  ],
}
