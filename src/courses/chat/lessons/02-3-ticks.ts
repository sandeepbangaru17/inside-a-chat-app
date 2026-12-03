import type { Lesson } from '../../../engine/types'
import { cast, enc } from './cast'

const TEXT = 'Dinner at 8?'
const one = ['alice', 'edge', 'bob']
const toBob = [
  { from: 'alice', to: 'edge', flow: 'request' as const, dashed: true },
  { from: 'edge', to: 'bob', flow: 'request' as const, dashed: true },
]

export const ticks: Lesson = {
  id: '2.3',
  title: 'Ticks: Sent, Delivered, Read',
  summary: 'Each tick is a confirmation travelling back to the sender, and some can be switched off.',
  minutes: 7,
  level: 'Beginner',
  metrics: ['TICKS', 'DELIVERED', 'READ'],
  youWillLearn: [
    'Exactly what ✓, grey ✓✓ and blue ✓✓ mean',
    'What turning off read receipts does (and doesn’t) do',
    'How ticks work in groups and with linked devices',
  ],
  actors: [
    cast.carol(2.2, 0.4),
    cast.alice(-2.7, 3.4),
    cast.edge(0, 3),
    cast.bob(2.7, 3.4),
    cast.dave(2.2, 6.6),
    cast.bobWeb(4.2, 6.2),
  ],
  steps: [
    {
      title: '✓ One grey tick: it reached the server',
      badge: 'documented',
      body: [
        'Alice sends a message. As soon as the service has it, the server acknowledges it and Alice sees one grey tick.',
        'That’s all ✓ promises: the message left her phone safely.',
      ],
      scene: {
        show: one,
        links: toBob,
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m', 'edge'), { id: 'ack', at: 'alice', text: 'ack', flow: 'response' }],
        animate: [{ chip: 'm', path: ['alice', 'edge'] }, { chip: 'ack', path: ['edge', 'alice'] }],
        metrics: { TICKS: '✓', DELIVERED: 'no', READ: 'no' },
      },
    },
    {
      title: '✓✓ Two grey ticks: it reached Bob’s device',
      badge: 'documented',
      body: [
        'The message is delivered to Bob’s phone. Bob’s phone answers with a delivery receipt, which travels back through the server to Alice.',
        'Bob hasn’t necessarily looked at it. The phone in his pocket simply has it.',
      ],
      keyIdea: 'A receipt is just a small message going the other way.',
      scene: {
        show: one,
        links: toBob,
        bubbles: { alice: { text: TEXT, ticks: 'delivered' } },
        chips: [enc('m', 'bob'), { id: 'dr', at: 'alice', text: 'delivered', flow: 'response' }],
        animate: [{ chip: 'm', path: ['edge', 'bob'] }, { chip: 'dr', path: ['bob', 'edge', 'alice'] }],
        metrics: { TICKS: '✓✓ grey', DELIVERED: 'yes', READ: 'no' },
      },
    },
    {
      title: 'Blue ✓✓: Bob opened the chat',
      badge: 'documented',
      body: [
        'Bob opens the conversation. His phone sends a read receipt, and Alice’s ticks turn blue.',
      ],
      scene: {
        show: one,
        links: toBob,
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        chips: [{ id: 'rr', at: 'alice', text: 'read', flow: 'read' }],
        animate: [{ chip: 'rr', path: ['bob', 'edge', 'alice'] }],
        metrics: { TICKS: '✓✓ blue', DELIVERED: 'yes', READ: 'yes' },
      },
    },
    {
      title: 'Receipts are messages too',
      badge: 'model',
      body: [
        'Delivery and read receipts travel the same route as chat messages: up one connection, through the server, down the other.',
        'The server necessarily learns that a message was delivered, since that is when it can drop its copy. Receipts are metadata, like timestamps.',
      ],
      keyIdea: 'Every tick you see is a message someone’s phone sent.',
      scene: {
        show: one,
        links: [
          { from: 'bob', to: 'edge', flow: 'response', dashed: true },
          { from: 'edge', to: 'alice', flow: 'read', dashed: true },
        ],
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        chips: [
          { id: 'dr', at: 'alice', text: 'delivered', flow: 'response' },
          { id: 'rr', at: 'alice', text: 'read', flow: 'read' },
        ],
        animate: [{ chip: 'dr', path: ['bob', 'edge', 'alice'] }, { chip: 'rr', path: ['bob', 'edge', 'alice'] }],
        metrics: { TICKS: '✓✓ blue', DELIVERED: 'yes', READ: 'yes' },
      },
    },
    {
      title: 'Read receipts turned off',
      badge: 'documented',
      body: [
        'If Bob turns read receipts off, his phone stops sending them. Alice stays at grey ✓✓ even after Bob reads.',
        'It’s mutual: Bob then can’t see Alice’s read receipts either. And in group chats read receipts are always sent, as are play receipts for voice messages.',
      ],
      keyIdea: 'Turning off read receipts stops your phone from sending them.',
      scene: {
        show: one,
        links: toBob,
        focus: [{ id: 'bob', note: 'Read receipts: off' }],
        bubbles: { alice: { text: TEXT, ticks: 'delivered' }, bob: { text: TEXT } },
        metrics: { TICKS: '✓✓ grey', DELIVERED: 'yes', READ: 'hidden' },
      },
    },
    {
      title: 'Groups: everyone has to get it',
      badge: 'documented',
      body: [
        'In a group, Alice sees ✓✓ only when every member has received the message, and blue only when every member has read it.',
        'Dave’s phone is off, so Alice stays at one tick. “Message info” shows who got it and who read it, person by person.',
      ],
      keyIdea: 'Group ticks wait for the slowest member.',
      scene: {
        show: ['alice', 'edge', 'bob', 'carol', 'dave'],
        dim: ['dave'],
        links: [
          { from: 'alice', to: 'edge', flow: 'request', dashed: true },
          { from: 'edge', to: 'bob', flow: 'request', dashed: true },
          { from: 'edge', to: 'carol', flow: 'request', dashed: true },
          { from: 'edge', to: 'dave' },
        ],
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m1', 'bob'), enc('m2', 'carol'), enc('m3', 'edge')],
        animate: [{ chip: 'm1', path: ['alice', 'edge'] }, [{ chip: 'm1', path: ['edge', 'bob'] }, { chip: 'm2', path: ['edge', 'carol'] }]],
        focus: [{ id: 'dave', note: 'Offline: not delivered yet' }],
        metrics: { TICKS: '✓', DELIVERED: '2 of 3', READ: '0 of 3' },
      },
    },
    {
      title: 'Linked devices: any device counts',
      badge: 'model',
      body: [
        'Bob uses his phone and a linked laptop. Each device gets its own copy of the message.',
        'Alice sees ✓✓ once Bob’s account has received it on a device, and blue once he reads it on any of them.',
      ],
      scene: {
        show: ['alice', 'edge', 'bob', 'bob_web'],
        links: [...toBob, { from: 'edge', to: 'bob_web', flow: 'request', dashed: true }],
        bubbles: { alice: { text: TEXT, ticks: 'delivered' } },
        chips: [enc('m1', 'bob'), enc('m2', 'bob_web'), { id: 'dr', at: 'alice', text: 'delivered', flow: 'response' }],
        animate: [[{ chip: 'm1', path: ['edge', 'bob'] }, { chip: 'm2', path: ['edge', 'bob_web'] }], { chip: 'dr', path: ['bob_web', 'edge', 'alice'] }],
        metrics: { TICKS: '✓✓ grey', DELIVERED: 'laptop first', READ: 'no' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        '✓ the server has it · grey ✓✓ the recipient’s device has it · blue ✓✓ they opened the chat.',
        'Read receipts can be switched off in one-to-one chats (both ways), but not in groups.',
      ],
      keyIdea: 'Ticks are receipts, and receipts are messages.',
      scene: {
        show: one,
        links: toBob,
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        metrics: { TICKS: '✓ → ✓✓ → blue', DELIVERED: 'yes', READ: 'yes' },
      },
    },
  ],
}
