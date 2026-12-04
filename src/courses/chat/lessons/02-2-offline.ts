import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage, stageLinks as L } from './cast'

const TEXT = 'Call me later'
const links: Scene['links'] = [...L.dbs, L.alice, { from: 'edge', to: 'offline_q', flow: 'request', dashed: true }, { from: 'edge', to: 'push' }]
const bobBack: Scene['links'] = [...links!, L.bob]

export const offline: Lesson = {
  id: '2.2',
  title: 'When Bob Is Offline',
  summary: 'The server becomes a waiting room: encrypted, and only for up to 30 days.',
  minutes: 8,
  level: 'Beginner',
  metrics: ['BOB IS', 'IN QUEUE', 'TIME LEFT'],
  youWillLearn: [
    'Where a message waits when the recipient is offline',
    'Why you see one tick for a long time',
    'What happens after 30 days',
  ],
  actors: [cast.queue(1.6, 0.3), stage.alice, stage.aliceDb, stage.edge, stage.bob, stage.bobDb, cast.push(1.2, 6.3)],
  steps: [
    {
      title: 'Bob’s phone is off',
      badge: 'model',
      body: [
        'Bob’s battery died. His phone has no connection to the service, so nothing can be delivered to it right now.',
        'Alice doesn’t know that. She just writes to him as usual.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        dim: ['bob', 'bob_db'],
        links: [...L.dbs, L.alice],
        bubbles: { alice: { text: TEXT, ticks: 'pending' } },
        metrics: { 'BOB IS': 'offline', 'IN QUEUE': '0', 'TIME LEFT': '—' },
      },
    },
    {
      title: 'Alice sends: one tick only',
      badge: 'documented',
      body: [
        'Alice sends two messages. Each is encrypted on her phone and reaches the server, so each gets a single grey tick ✓.',
        'The second tick won’t appear until Bob’s phone actually receives them.',
      ],
      keyIdea: 'Stuck on ✓ usually means the recipient’s phone is offline.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        dim: ['bob', 'bob_db'],
        links: [...L.dbs, L.alice],
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m1', 'edge'), enc('m2', 'edge')],
        animate: [
          { chip: 'm1', path: ['alice', 'edge'] },
          { chip: 'm2', path: ['alice', 'edge'] },
        ],
        metrics: { 'BOB IS': 'offline', 'IN QUEUE': '0', 'TIME LEFT': '—' },
      },
    },
    {
      title: 'Parked in the offline queue',
      badge: 'documented',
      body: [
        'Since Bob can’t be reached, the encrypted messages are held in an offline queue. They stay encrypted; the server still can’t read them.',
        'Undelivered messages are kept for up to 30 days, then deleted if still undelivered.',
      ],
      keyIdea: 'The queue holds ciphertext, for up to 30 days.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'offline_q'],
        dim: ['bob', 'bob_db'],
        links,
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m1', 'offline_q'), enc('m2', 'offline_q')],
        animate: [[{ chip: 'm1', path: ['edge', 'offline_q'] }], [{ chip: 'm2', path: ['edge', 'offline_q'] }]],
        focus: [{ id: 'offline_q', note: 'Encrypted · up to 30 days' }],
        metrics: { 'BOB IS': 'offline', 'IN QUEUE': '2', 'TIME LEFT': '30 days' },
      },
    },
    {
      title: 'A wake-up nobody answers',
      badge: 'model',
      body: [
        'The service asks the push service to wake Bob’s app. With the phone switched off, the wake-up goes nowhere.',
        'Nothing is lost: the messages simply keep waiting in the queue.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'offline_q', 'push'],
        dim: ['bob', 'bob_db'],
        links: [...links!, { from: 'push', to: 'bob', flow: 'control', dashed: true }],
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m1', 'offline_q'), enc('m2', 'offline_q'), { id: 'wake', at: 'bob', text: 'wake up', flow: 'control', erased: true }],
        animate: [{ chip: 'wake', path: ['edge', 'push', 'bob'] }],
        metrics: { 'BOB IS': 'offline', 'IN QUEUE': '2', 'TIME LEFT': '30 days' },
      },
    },
    {
      title: 'Three days later, Bob’s back',
      badge: 'model',
      body: [
        'Bob charges his phone and opens the app. It reconnects to a chat server, which checks whether anything is waiting for him.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'offline_q', 'push'],
        links: bobBack,
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m1', 'offline_q'), enc('m2', 'offline_q'), { id: 'hi', at: 'edge', text: 'hello, it’s Bob', flow: 'control' }],
        animate: [{ chip: 'hi', path: ['bob', 'edge'] }],
        metrics: { 'BOB IS': 'online', 'IN QUEUE': '2', 'TIME LEFT': '27 days' },
      },
    },
    {
      title: 'The queue drains',
      badge: 'documented',
      body: [
        'The waiting messages are delivered to Bob’s phone, which decrypts each one and saves it. Delivering them in the order sent is our model; WhatsApp doesn’t document queue order.',
      ],
      keyIdea: 'Store and forward: hold until the recipient connects, then deliver.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'offline_q', 'push'],
        links: bobBack,
        bubbles: { alice: { text: TEXT, ticks: 'sent' }, bob: { text: TEXT } },
        chips: [enc('m1', 'bob'), enc('m2', 'bob')],
        animate: [
          { chip: 'm1', path: ['offline_q', 'edge', 'bob'] },
          { chip: 'm2', path: ['offline_q', 'edge', 'bob'] },
        ],
        metrics: { 'BOB IS': 'online', 'IN QUEUE': '0', 'TIME LEFT': '—' },
      },
    },
    {
      title: 'Alice finally sees ✓✓',
      badge: 'documented',
      body: [
        'Bob’s phone sends delivery receipts. Alice’s ticks turn into two grey ticks ✓✓, three days after she sent the messages.',
        'And because the messages are delivered, the server no longer keeps them.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'offline_q', 'push'],
        links: bobBack,
        bubbles: { alice: { text: TEXT, ticks: 'delivered' }, bob: { text: TEXT } },
        chips: [
          { id: 'b1', at: 'bob_db', text: TEXT, flow: 'request' },
          { id: 'dr', at: 'alice', text: 'delivered ✓✓', flow: 'response' },
        ],
        animate: [{ chip: 'b1', path: ['bob', 'bob_db'] }, { chip: 'dr', path: ['bob', 'edge', 'alice'] }],
        metrics: { 'BOB IS': 'online', 'IN QUEUE': '0', 'TIME LEFT': '—' },
      },
    },
    {
      title: 'Alternate ending: 30 days pass',
      badge: 'documented',
      body: [
        'Rewind. What if Bob never comes back, say he lost the phone and never reinstalled?',
        'After 30 days undelivered, the messages are deleted from the queue. Alice’s copy still shows one tick, and Bob never receives them.',
      ],
      keyIdea: 'The server is a waiting room, not an archive.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'offline_q'],
        dim: ['bob', 'bob_db'],
        links,
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [
          { ...enc('m1', 'offline_q'), flow: 'danger', erased: true },
          { ...enc('m2', 'offline_q'), flow: 'danger', erased: true },
        ],
        focus: [{ id: 'offline_q', note: '30 days: expired, deleted' }],
        metrics: { 'BOB IS': 'gone', 'IN QUEUE': '0 (expired)', 'TIME LEFT': '0 days' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Offline recipient → messages wait encrypted in a queue → delivered when the phone reconnects → deleted from the server.',
        'If the phone never comes back within 30 days, the queued messages are dropped.',
      ],
      keyIdea: '✓ for days means the phone is offline, and the clock is ticking.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'offline_q', 'push'],
        links: bobBack,
        bubbles: { alice: { text: TEXT, ticks: 'delivered' }, bob: { text: TEXT } },
        chips: [
          { id: 'a1', at: 'alice_db', text: TEXT, flow: 'request' },
          { id: 'b1', at: 'bob_db', text: TEXT, flow: 'request' },
        ],
        metrics: { 'BOB IS': 'online', 'IN QUEUE': '0', 'TIME LEFT': '—' },
      },
    },
  ],
}
