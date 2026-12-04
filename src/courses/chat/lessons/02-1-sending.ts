import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage, stageLinks as L } from './cast'

const TEXT = 'See you at 6?'
const all: Scene['links'] = [...L.dbs, L.alice, L.bob, { from: 'edge', to: 'keys' }, { from: 'edge', to: 'sessions' }]

export const sending: Lesson = {
  id: '2.1',
  title: 'Sending a Message',
  summary: 'From the send button to Bob’s phone: saved, encrypted, acknowledged, routed, delivered, erased.',
  minutes: 9,
  level: 'Beginner',
  metrics: ['STATUS', 'SERVER COPIES', 'READABLE BY'],
  youWillLearn: [
    'Why the message is saved on your phone first',
    'What one grey tick really means',
    'Why the server forgets the message once Bob has it',
  ],
  actors: [cast.keys(-1.5, 0.3), cast.sessions(1.5, 0.3), stage.alice, stage.aliceDb, stage.edge, stage.bob, stage.bobDb],
  steps: [
    {
      title: 'Type and tap send',
      badge: 'documented',
      body: [
        'Alice types “See you at 6?” and taps send. The bubble appears in her chat straight away with a small clock icon.',
        'The clock means the message hasn’t reached the service yet, for example because she has no connection right now.',
      ],
      keyIdea: 'Clock icon = still on your phone, not sent yet.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db'],
        links: L.dbs,
        bubbles: { alice: { text: TEXT, ticks: 'pending' } },
        metrics: { STATUS: 'pending', 'SERVER COPIES': '0', 'READABLE BY': 'Alice' },
      },
    },
    {
      title: 'Saved locally first',
      badge: 'model',
      body: [
        'Before anything goes over the network, the message is written to the database on Alice’s phone with a unique ID and a “pending” status.',
        'If the app crashes or the network drops, the message isn’t lost: it’s retried from this saved copy.',
      ],
      keyIdea: 'Write it down before you send it.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db'],
        links: L.dbs,
        bubbles: { alice: { text: TEXT, ticks: 'pending' } },
        chips: [{ id: 'row', at: 'alice_db', text: 'id 3A9F · pending', flow: 'request' }],
        animate: [{ chip: 'row', path: ['alice', 'alice_db'] }],
        metrics: { STATUS: 'pending', 'SERVER COPIES': '0', 'READABLE BY': 'Alice' },
      },
    },
    {
      title: 'First message? Build a session',
      badge: 'documented',
      body: [
        'If Alice has never messaged Bob, her phone first fetches Bob’s public key bundle from the key directory: his identity key, signed pre-key and one one-time pre-key.',
        'From those, her phone computes a shared secret that only Bob’s phone can also compute. That starts an encrypted session between the two phones.',
      ],
      keyIdea: 'A session is set up once, then reused for every message.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db', 'edge', 'keys'],
        links: [...L.dbs, L.alice, { from: 'edge', to: 'keys' }],
        bubbles: { alice: { text: TEXT, ticks: 'pending' } },
        chips: [
          { id: 'row', at: 'alice_db', text: 'id 3A9F · pending', flow: 'request' },
          { id: 'bundle', at: 'alice', text: 'Bob’s key bundle', flow: 'response' },
        ],
        animate: [{ chip: 'bundle', path: ['keys', 'edge', 'alice'] }],
        focus: [{ id: 'keys', note: 'Public keys only' }],
        metrics: { STATUS: 'pending', 'SERVER COPIES': '0', 'READABLE BY': 'Alice' },
      },
    },
    {
      title: 'Encrypt on the phone',
      badge: 'documented',
      body: [
        'The text is encrypted with a fresh message key. The key “ratchets” forward with every message, and a new key agreement happens on each round trip, so each message is locked differently.',
        'From here on, everything that leaves the phone is ciphertext.',
      ],
      keyIdea: 'Every message gets its own key.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db', 'edge', 'keys'],
        links: [...L.dbs, L.alice, { from: 'edge', to: 'keys' }],
        bubbles: { alice: { text: TEXT, ticks: 'pending' } },
        chips: [{ ...enc('m', 'alice'), morphFrom: TEXT }],
        metrics: { STATUS: 'encrypted', 'SERVER COPIES': '0', 'READABLE BY': 'Alice (and soon Bob)' },
      },
    },
    {
      title: 'Up to the server',
      badge: 'documented',
      body: [
        'The ciphertext travels up Alice’s open connection to the chat servers, together with an envelope saying who it’s for.',
        'The server can read the envelope (who it’s from, who it’s for, and when) but not the contents.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db', 'edge', 'keys'],
        links: [...L.dbs, L.alice, { from: 'edge', to: 'keys' }],
        bubbles: { alice: { text: TEXT, ticks: 'pending' } },
        chips: [enc('m', 'edge')],
        animate: [{ chip: 'm', path: ['alice', 'edge'] }],
        focus: [{ id: 'edge', note: 'Sees: Alice → Bob, 18:02' }],
        metrics: { STATUS: 'in flight', 'SERVER COPIES': '1 (encrypted)', 'READABLE BY': 'Alice, Bob' },
      },
    },
    {
      title: 'Server ack: one grey tick',
      badge: 'documented',
      body: [
        'The server confirms it has the message. Alice’s phone flips the clock to a single grey tick ✓.',
        'One tick means “the service has it”, not “Bob has it”. Bob’s phone might be off.',
      ],
      keyIdea: '✓ = reached the server.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db', 'edge', 'keys'],
        links: [...L.dbs, L.alice, { from: 'edge', to: 'keys' }],
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m', 'edge'), { id: 'ack', at: 'alice', text: 'ack ✓', flow: 'response' }],
        animate: [{ chip: 'ack', path: ['edge', 'alice'] }],
        metrics: { STATUS: 'sent ✓', 'SERVER COPIES': '1 (encrypted)', 'READABLE BY': 'Alice, Bob' },
      },
    },
    {
      title: 'Where is Bob?',
      badge: 'model',
      body: [
        'Millions of phones are connected to many different servers. The service has to find which server Bob’s phone is connected to right now.',
        'We model this as a session registry: a fast lookup from user to connection. The real internal design isn’t public.',
      ],
      keyIdea: 'Routing = look up where the recipient is connected.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db', 'edge', 'keys', 'sessions'],
        links: all,
        bubbles: { alice: { text: TEXT, ticks: 'sent' } },
        chips: [enc('m', 'edge'), { id: 'look', at: 'edge', text: 'Bob → server 7', flow: 'control' }],
        animate: [{ chip: 'look', path: ['edge', 'sessions', 'edge'] }],
        focus: [{ id: 'sessions', note: 'Bob is online via server 7' }],
        metrics: { STATUS: 'sent ✓', 'SERVER COPIES': '1 (encrypted)', 'READABLE BY': 'Alice, Bob' },
      },
    },
    {
      title: 'Delivered and decrypted',
      badge: 'documented',
      body: [
        'The ciphertext goes down Bob’s connection. His phone decrypts it with the matching key from their session and saves it in his own database.',
        'Bob’s phone then sends back a delivery receipt, a tiny message of its own, and Alice sees two grey ticks ✓✓.',
      ],
      keyIdea: '✓✓ = it’s on Bob’s device.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db', 'edge', 'keys', 'sessions'],
        links: all,
        bubbles: { alice: { text: TEXT, ticks: 'delivered' }, bob: { text: TEXT } },
        chips: [
          enc('copy', 'edge'),
          enc('m', 'bob'),
          { id: 'saved', at: 'bob_db', text: TEXT, flow: 'request' },
          { id: 'dr', at: 'alice', text: 'delivered ✓✓', flow: 'response' },
        ],
        animate: [{ chip: 'm', path: ['edge', 'bob'] }, { chip: 'saved', path: ['bob', 'bob_db'] }, { chip: 'dr', path: ['bob', 'edge', 'alice'] }],
        metrics: { STATUS: 'delivered ✓✓', 'SERVER COPIES': '1 (encrypted)', 'READABLE BY': 'Alice, Bob' },
      },
    },
    {
      title: 'The server copy is erased',
      badge: 'documented',
      body: [
        'Once the message is delivered, it is deleted from the service’s servers. It now exists only on Alice’s and Bob’s devices (and in any backups they make).',
        'That is a big design choice: the server is a relay, not a mailbox.',
      ],
      keyIdea: 'Delivered = gone from the server.',
      scene: {
        show: ['alice', 'alice_db', 'bob', 'bob_db', 'edge', 'keys', 'sessions'],
        links: all,
        bubbles: { alice: { text: TEXT, ticks: 'delivered' }, bob: { text: TEXT } },
        chips: [
          { ...enc('copy', 'edge'), erased: true },
          { id: 'a', at: 'alice_db', text: TEXT, flow: 'request' },
          { id: 'saved', at: 'bob_db', text: TEXT, flow: 'request' },
        ],
        metrics: { STATUS: 'delivered ✓✓', 'SERVER COPIES': '0', 'READABLE BY': 'Alice, Bob' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Save locally → set up a session (first time only) → encrypt → upload → ✓ → route → deliver and decrypt → ✓✓ → erase from the server.',
        'Every step after encryption handles ciphertext only. The server knows who talked to whom and when, but never what was said.',
      ],
      keyIdea: 'Phones hold messages; the server only holds them in transit.',
      scene: {
        links: all,
        bubbles: { alice: { text: TEXT, ticks: 'delivered' }, bob: { text: TEXT } },
        chips: [
          { id: 'a', at: 'alice_db', text: TEXT, flow: 'request' },
          { id: 'saved', at: 'bob_db', text: TEXT, flow: 'request' },
        ],
        metrics: { STATUS: 'delivered ✓✓', 'SERVER COPIES': '0', 'READABLE BY': 'Alice, Bob' },
      },
    },
  ],
}
