import type { Lesson } from '../../../engine/types'
import { cast, enc } from './cast'

const phones = ['alice', 'bob', 'alice_db', 'bob_db']
const core = [...phones, 'edge']
const phoneLinks = [
  { from: 'alice', to: 'alice_db' },
  { from: 'bob', to: 'bob_db' },
]
const wire = [
  { from: 'alice', to: 'edge', flow: 'request' as const, dashed: true },
  { from: 'edge', to: 'bob', flow: 'request' as const, dashed: true },
]

export const bigPicture: Lesson = {
  id: '1.1',
  title: 'The Big Picture',
  summary: 'Every box in the system, once, before we zoom in.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['IN VIEW', 'MESSAGE COPIES', 'SERVER CAN READ'],
  youWillLearn: [
    'Where your chats actually live',
    'Why every message passes through a server',
    'What the server can and cannot see',
  ],
  actors: [
    cast.keys(-2.1, 0.2),
    cast.meta(0, 0),
    cast.blob(2.1, 0.2),
    cast.alice(-2.6, 3.4),
    cast.edge(0, 3),
    cast.bob(2.6, 3.4),
    cast.aliceDb(-2.6, 5.7),
    cast.bobDb(2.6, 5.7),
    cast.push(0, 6.2),
  ],
  steps: [
    {
      title: 'Two phones',
      badge: 'documented',
      body: [
        'Meet Alice and Bob. Each phone runs the chat app and keeps its own database of chats, messages and media.',
        'When you scroll back through an old conversation, the app reads from that database on your phone, not from a server.',
      ],
      keyIdea: 'Your chats live on your phone.',
      scene: {
        show: phones,
        links: phoneLinks,
        bubbles: { alice: { text: 'Hi Bob!', ticks: 'pending' } },
        chips: [{ id: 'm1', at: 'alice_db', text: 'Hi Bob!', flow: 'request' }],
        metrics: { 'IN VIEW': '2 phones', 'MESSAGE COPIES': 'Alice: 1', 'SERVER CAN READ': '—' },
      },
    },
    {
      title: 'The middleman',
      badge: 'documented',
      body: [
        'Phones never send chat messages straight to each other. Every message goes up to the chat servers, which pass it on to the recipient.',
        'The message is encrypted on Alice’s phone before it leaves, so the server only relays a locked envelope.',
      ],
      keyIdea: 'Servers relay messages; they don’t need to read them.',
      scene: {
        show: core,
        links: [...phoneLinks, ...wire],
        bubbles: { alice: { text: 'Hi Bob!', ticks: 'delivered' } },
        chips: [{ ...enc('m1', 'bob'), morphFrom: 'Hi Bob!' }],
        animate: [{ chip: 'm1', path: ['alice', 'edge', 'bob'] }],
        metrics: { 'IN VIEW': '2 phones + servers', 'MESSAGE COPIES': 'Alice 1 · Bob 1', 'SERVER CAN READ': 'No' },
      },
    },
    {
      title: 'Always connected',
      badge: 'documented',
      body: [
        'While the app is open, each phone keeps one long-lived, encrypted connection to a chat server.',
        'Because the line is already open, a new message can be pushed down to Bob instantly instead of Bob asking “anything new?” every few seconds.',
      ],
      keyIdea: 'One open connection per device carries everything.',
      scene: {
        show: core,
        links: [...phoneLinks, ...wire],
        focus: [{ id: 'edge', note: 'Holds an open connection to every online device' }],
        metrics: { 'IN VIEW': '2 phones + servers', 'MESSAGE COPIES': 'Alice 1 · Bob 1', 'SERVER CAN READ': 'No' },
      },
    },
    {
      title: 'The key directory',
      badge: 'documented',
      body: [
        'To encrypt a message for Bob, Alice needs Bob’s public key. Each phone publishes its public keys to a key directory.',
        'Only the public halves are stored there. The private keys that unlock messages never leave the phone.',
      ],
      keyIdea: 'The server stores padlocks, not keys.',
      scene: {
        show: [...core, 'keys'],
        links: [...phoneLinks, ...wire, { from: 'edge', to: 'keys' }],
        chips: [
          { id: 'pk', at: 'keys', text: 'Bob’s public key', flow: 'response' },
          { id: 'pk2', at: 'alice', text: 'Bob’s public key', flow: 'response' },
        ],
        animate: [
          { chip: 'pk', path: ['bob', 'edge', 'keys'] },
          { chip: 'pk2', path: ['keys', 'edge', 'alice'] },
        ],
        focus: [{ id: 'keys', note: 'Public keys only' }],
        metrics: { 'IN VIEW': '+ key directory', 'MESSAGE COPIES': 'Alice 1 · Bob 1', 'SERVER CAN READ': 'No' },
      },
    },
    {
      title: 'The media store',
      badge: 'documented',
      body: [
        'Photos, videos and documents are too big to squeeze into a chat message. They are encrypted on the phone and uploaded to a separate media store.',
        'The chat message then carries a pointer to the file plus the key to unlock it.',
      ],
      keyIdea: 'Big files take a side road; the key travels in the chat.',
      scene: {
        show: [...core, 'keys', 'blob'],
        links: [...phoneLinks, ...wire, { from: 'edge', to: 'keys' }, { from: 'edge', to: 'blob', flow: 'media', dashed: true }],
        chips: [enc('photo', 'blob', { flow: 'media', text: '▒▒ photo' })],
        animate: [{ chip: 'photo', path: ['alice', 'edge', 'blob'] }],
        metrics: { 'IN VIEW': '+ media store', 'MESSAGE COPIES': 'Alice 1 · Bob 1', 'SERVER CAN READ': 'No' },
      },
    },
    {
      title: 'Push: waking a sleeping phone',
      badge: 'model',
      body: [
        'When Bob’s app is in the background, his phone’s OS may close its connection. To reach him, the servers ask Apple’s or Google’s push service to wake the app.',
        'Once awake, the app reconnects and fetches the encrypted message over its own connection. The exact push contents aren’t fully public, so we model push as a wake-up signal.',
      ],
      keyIdea: 'Push wakes the app; the message comes over the app’s own connection.',
      scene: {
        show: [...core, 'keys', 'blob', 'push'],
        dim: ['bob'],
        links: [...phoneLinks, { from: 'alice', to: 'edge', flow: 'request', dashed: true }, { from: 'edge', to: 'push', flow: 'control', dashed: true }, { from: 'push', to: 'bob', flow: 'control', dashed: true }, { from: 'edge', to: 'keys' }, { from: 'edge', to: 'blob' }],
        chips: [{ id: 'wake', at: 'bob', text: 'wake up', flow: 'control' }],
        animate: [{ chip: 'wake', path: ['edge', 'push', 'bob'] }],
        metrics: { 'IN VIEW': '+ push service', 'MESSAGE COPIES': 'Alice 1 · Bob 1', 'SERVER CAN READ': 'No' },
      },
    },
    {
      title: 'What the server knows',
      badge: 'documented',
      body: [
        'Encryption hides what you say, not everything about you. The service keeps account data: your phone number, profile name and photo, and settings.',
        'It also sees metadata such as when you were last online, timestamps, IP address and device information. Contacts are uploaded only if you allow it.',
      ],
      keyIdea: 'Content is hidden; metadata is not.',
      scene: {
        show: [...core, 'keys', 'blob', 'push', 'meta_db'],
        links: [...phoneLinks, ...wire, { from: 'edge', to: 'keys' }, { from: 'edge', to: 'blob' }, { from: 'edge', to: 'push' }, { from: 'edge', to: 'meta_db', flow: 'control', dashed: true }],
        focus: [{ id: 'meta_db', note: 'Phone number, profile, last seen, IP, device info' }],
        metrics: { 'IN VIEW': '+ account store', 'MESSAGE COPIES': 'Alice 1 · Bob 1', 'SERVER CAN READ': 'Metadata only' },
      },
    },
    {
      title: 'Recap: the whole map',
      badge: 'model',
      body: [
        'Phones hold the chats. Chat servers keep connections open and relay locked messages. The key directory hands out public keys, the media store holds encrypted files, push wakes sleeping apps, and the account store keeps metadata.',
        'The rest of the course zooms into each box. The exact internal layout is not public, so boxes like “chat servers” are a teaching model.',
      ],
      keyIdea: 'Phones are the source of truth; servers are the post office.',
      scene: {
        links: [...phoneLinks, ...wire, { from: 'edge', to: 'keys' }, { from: 'edge', to: 'blob' }, { from: 'edge', to: 'push' }, { from: 'edge', to: 'meta_db' }],
        bubbles: { alice: { text: 'Hi Bob!', ticks: 'read' } },
        chips: [
          { id: 'a1', at: 'alice_db', text: 'Hi Bob!' },
          { id: 'b1', at: 'bob_db', text: 'Hi Bob!' },
        ],
        metrics: { 'IN VIEW': 'everything', 'MESSAGE COPIES': 'Alice 1 · Bob 1', 'SERVER CAN READ': 'Metadata only' },
      },
    },
  ],
}
