import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

const actors = [
  { id: 'alice_web', kind: 'laptop' as const, label: "Alice's laptop", ...at(-3, 0.4) },
  cast.keys(0, 0),
  cast.alice(-3, 3.4),
  cast.edge(0, 3.2),
  cast.bob(3, 0.5, { label: "Bob's phone" }),
  { id: 'bob_web', kind: 'laptop' as const, label: "Bob's laptop", tone: 'secondary' as const, ...at(3.3, 4.1) },
  { id: 'bob_tab', kind: 'phone' as const, label: "Bob's tablet", tone: 'secondary' as const, ...at(3, 7.3) },
]
const bobs = ['bob', 'bob_web', 'bob_tab']
const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'alice_web', to: 'edge', dashed: true },
  { from: 'edge', to: 'keys' },
  ...bobs.map((to) => ({ from: 'edge', to, dashed: true })),
]
const all = actors.map((a) => a.id)
const copies = (text = 'for ') => [
  enc('p', 'bob', { text: `${text}phone` }),
  enc('l', 'bob_web', { text: `${text}laptop` }),
  enc('t', 'bob_tab', { text: `${text}tablet` }),
]
const send = (to = bobs) => [to.map((d, i) => ({ chip: ['p', 'l', 't'][i], path: ['alice', 'edge', d] }))]

export const threeDevices: Lesson = {
  id: '7.2',
  title: 'Sending to Someone with 3 Devices',
  summary: 'With end-to-end encryption, every device is a separate recipient. Alice’s phone encrypts one copy per device.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['BOB’S DEVICES', 'COPIES ENCRYPTED', 'TICKS'],
  youWillLearn: [
    'Why one message becomes several encrypted copies',
    'How your own other devices stay in sync',
    'How delete for everyone reaches every device',
  ],
  actors,
  steps: [
    {
      title: 'Bob has three devices',
      badge: 'documented',
      body: [
        'Bob uses his phone, a laptop and a tablet. Each has its own identity key, and all three are in his signed device list (lesson 7.1).',
        'Alice’s phone fetches that list and checks Bob’s signature before sending.',
      ],
      scene: {
        show: all,
        links,
        dim: ['alice_web'],
        focus: [{ id: 'keys', note: 'Bob: phone · laptop · tablet' }],
        chips: [{ id: 'd', at: 'alice', text: 'Bob’s device list', flow: 'response' }],
        animate: [{ chip: 'd', path: ['keys', 'edge', 'alice'] }],
        metrics: { 'BOB’S DEVICES': '3', 'COPIES ENCRYPTED': '—', TICKS: '—' },
      },
    },
    {
      title: 'Encrypt once per device',
      badge: 'documented',
      body: [
        'The server can’t decrypt and re-encrypt, so Alice’s phone encrypts the message separately for each of Bob’s devices, using its session with that device. This is client fan-out.',
      ],
      keyIdea: 'In E2E, every device is a separate recipient.',
      scene: {
        show: all,
        links,
        dim: ['alice_web'],
        chips: copies(),
        animate: send(),
        bubbles: { alice: { text: 'Dinner at 8?', ticks: 'sent' } },
        metrics: { 'BOB’S DEVICES': '3', 'COPIES ENCRYPTED': '3', TICKS: 'sent' },
      },
    },
    {
      title: 'Alice’s own laptop gets a copy too',
      badge: 'documented',
      body: [
        'So her laptop can show what she sent from her phone, Alice’s phone also encrypts a copy for her own other devices.',
        'One message, three devices for Bob, one more for Alice: four encryptions.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice_web' }],
        chips: [...copies(), enc('s', 'alice_web', { text: 'sent copy' })],
        animate: [[...send()[0], { chip: 's', path: ['alice', 'edge', 'alice_web'] }]],
        bubbles: { alice_web: { text: 'You: Dinner at 8?' } },
        metrics: { 'BOB’S DEVICES': '3', 'COPIES ENCRYPTED': '4', TICKS: 'sent' },
      },
    },
    {
      title: 'Each copy is delivered on its own',
      badge: 'documented',
      body: [
        'The server routes each copy to its device like any message. If Bob’s tablet is offline, its copy waits in the queue until it reconnects, while the phone and laptop have it already.',
      ],
      scene: {
        show: all,
        links: links!.filter((l) => l.to !== 'bob_tab'),
        dim: ['bob_tab'],
        chips: [enc('p', 'bob', { text: 'for phone' }), enc('l', 'bob_web', { text: 'for laptop' }), enc('t', 'edge', { text: 'tablet: waiting' })],
        animate: [[
          { chip: 'p', path: ['alice', 'edge', 'bob'] },
          { chip: 'l', path: ['alice', 'edge', 'bob_web'] },
          { chip: 't', path: ['alice', 'edge'] },
        ]],
        metrics: { 'BOB’S DEVICES': '2 online', 'COPIES ENCRYPTED': '4', TICKS: 'delivered' },
      },
    },
    {
      title: 'Ticks across devices',
      badge: 'model',
      body: [
        'In our model, Alice sees two grey ticks once any of Bob’s devices has the message, and blue ticks when he reads it on any of them.',
        'Reading on the laptop also tells Bob’s other devices, so they mark it read too.',
      ],
      scene: {
        show: all,
        links,
        chips: [{ id: 'r', at: 'alice', text: 'read (laptop)', flow: 'read' }],
        animate: [{ chip: 'r', path: ['bob_web', 'edge', 'alice'] }],
        bubbles: { alice: { text: 'Dinner at 8?', ticks: 'read' } },
        metrics: { 'BOB’S DEVICES': '3', 'COPIES ENCRYPTED': '4', TICKS: 'read on laptop' },
      },
    },
    {
      title: 'Delete for everyone reaches every device',
      badge: 'documented',
      body: [
        'If Alice deletes the message for everyone, the revoke is itself a message, encrypted for each of Bob’s devices and her own. Every copy gets replaced.',
      ],
      scene: {
        show: all,
        links,
        chips: [...copies('revoke · '), enc('s', 'alice_web', { text: 'revoke' })],
        animate: [[...send()[0], { chip: 's', path: ['alice', 'edge', 'alice_web'] }]],
        bubbles: { bob_web: { text: 'This message was deleted', muted: true } },
        metrics: { 'BOB’S DEVICES': '3', 'COPIES ENCRYPTED': '4 revokes', TICKS: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Groups fan out on the server; multi-device fans out on the sender’s phone, because each device has its own keys.'],
      table: {
        head: ['Recipient devices', 'Copies Alice encrypts'],
        rows: [
          ['Bob: 1 device', '1 + Alice’s others'],
          ['Bob: 3 devices', '3 + Alice’s others'],
          ['Bob: phone + 4 linked', '5 + Alice’s others'],
        ],
      },
      keyIdea: 'Every device is a separate recipient.',
      scene: {
        show: all,
        links,
        chips: [...copies(), enc('s', 'alice_web', { text: 'sent copy' })],
        metrics: { 'BOB’S DEVICES': 'up to 5', 'COPIES ENCRYPTED': 'one per device', TICKS: 'any device' },
      },
    },
  ],
}
