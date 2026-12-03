import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc, stage, stageLinks as L } from './cast'

const business = { id: 'biz', kind: 'cloud' as const, label: 'Business provider', sub: 'hosts a business’s chats', glyph: 'user' as const, ...at(2.7, 6.0) }
const links: Scene['links'] = [L.alice, L.bob, { from: 'edge', to: 'keys' }]
const all = ['keys', 'alice', 'edge', 'bob']

export const e2eExplained: Lesson = {
  id: '11.1',
  title: 'End-to-End Encryption Explained',
  summary: 'How two phones agree on keys through an untrusted server, and why every message gets a new key.',
  minutes: 10,
  level: 'Advanced',
  metrics: ['STAGE', 'KEY IN USE', 'SERVER SEES'],
  youWillLearn: [
    'The three kinds of keys each device publishes',
    'How a session is set up and then ratchets forward',
    'What end-to-end encryption does not hide',
  ],
  actors: [cast.keys(0, 0.3), stage.alice, stage.edge, stage.bob, business],
  steps: [
    {
      title: 'Padlocks and keys',
      badge: 'model',
      body: [
        'Think of a public key as an open padlock that anyone can copy, and the private key as the only key that opens it.',
        'Bob hands out padlocks freely. Anyone can lock a box with one, but only Bob can open it.',
      ],
      keyIdea: 'Public keys lock; only private keys unlock.',
      scene: {
        show: all,
        links,
        chips: [
          { id: 'p', at: 'keys', text: 'Bob’s padlock (public)', flow: 'response' },
          { id: 'k', at: 'bob', text: 'Bob’s key (private)', flow: 'control' },
        ],
        metrics: { STAGE: 'analogy', 'KEY IN USE': '—', 'SERVER SEES': 'public keys' },
      },
    },
    {
      title: 'What each device publishes',
      badge: 'documented',
      body: [
        'At registration, Bob’s phone uploads three kinds of public key: a long-term identity key, a signed pre-key (signed by the identity key and changed periodically), and a batch of one-time pre-keys.',
        'Their private halves never leave his phone.',
      ],
      table: {
        head: ['Key', 'Lifetime'],
        rows: [
          ['Identity key', 'long-term'],
          ['Signed pre-key', 'rotated periodically'],
          ['One-time pre-keys', 'used once each'],
        ],
      },
      scene: {
        show: all,
        links,
        chips: [{ id: 'b', at: 'keys', text: 'identity · signed · one-time', flow: 'response' }],
        animate: [{ chip: 'b', path: ['bob', 'edge', 'keys'] }],
        metrics: { STAGE: 'registration', 'KEY IN USE': '—', 'SERVER SEES': 'public keys' },
      },
    },
    {
      title: 'Setting up a session',
      badge: 'documented',
      body: [
        'To message Bob for the first time, Alice’s phone fetches his key bundle, verifies the signature, and combines it with her own keys to compute a shared secret. This handshake is known as X3DH.',
        'Bob can compute the same secret from Alice’s first message, even if he was offline when she started.',
      ],
      keyIdea: 'Two phones agree on a secret without ever sending it.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice', note: 'shared secret computed' }],
        chips: [{ id: 'b', at: 'alice', text: 'Bob’s key bundle', flow: 'response' }],
        animate: [{ chip: 'b', path: ['keys', 'edge', 'alice'] }],
        metrics: { STAGE: 'session setup', 'KEY IN USE': 'shared secret', 'SERVER SEES': 'a key fetch' },
      },
    },
    {
      title: 'The Double Ratchet: a new key per message',
      badge: 'documented',
      body: [
        'From that secret, each phone runs a ratchet: every message is encrypted with a fresh message key derived from the chain, and the old one is deleted. Replies mix in new key material too.',
      ],
      scene: {
        show: all,
        links,
        chips: [enc('1', 'bob', { text: 'msg 1 · key #1' }), enc('2', 'bob', { text: 'msg 2 · key #2' })],
        animate: [{ chip: '1', path: ['alice', 'edge', 'bob'] }, { chip: '2', path: ['alice', 'edge', 'bob'] }],
        metrics: { STAGE: 'messaging', 'KEY IN USE': 'new per message', 'SERVER SEES': 'ciphertext' },
      },
    },
    {
      title: 'Forward secrecy',
      badge: 'documented',
      body: [
        'Because message keys are deleted once used, someone who steals Alice’s phone keys today can’t decrypt messages they recorded yesterday.',
        'And because the ratchet keeps mixing in new keys, the protection recovers after a compromise.',
      ],
      keyIdea: 'Stealing today’s key doesn’t open yesterday’s messages.',
      scene: {
        show: all,
        links,
        chips: [
          { id: 'old', at: 'alice', text: 'key #1 (deleted)', flow: 'danger', erased: true },
          { id: 'now', at: 'alice', text: 'key #7', flow: 'control' },
        ],
        metrics: { STAGE: 'messaging', 'KEY IN USE': 'key #7', 'SERVER SEES': 'ciphertext' },
      },
    },
    {
      title: 'The server sees envelopes',
      badge: 'documented',
      body: [
        'The server routes ciphertext. It knows who is sending to whom, when, and roughly how big each message is, but not the content.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'edge', note: 'Alice → Bob · 18:02 · 312 B' }],
        chips: [enc('m', 'bob', { text: 'msg' })],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'bob'] }],
        metrics: { STAGE: 'messaging', 'KEY IN USE': 'per message', 'SERVER SEES': 'who · when · size' },
      },
    },
    {
      title: 'A second layer: transport encryption',
      badge: 'documented',
      body: [
        'Separately, the connection between each phone and the server is itself encrypted, using the Noise Protocol Framework. This hides even the envelope from anyone on the network between them, like Wi-Fi snoopers.',
      ],
      keyIdea: 'Two locks: one for the connection, one for the message.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice', note: 'Noise tunnel to server' }],
        chips: [enc('m', 'edge', { text: 'msg inside tunnel' })],
        animate: [{ chip: 'm', path: ['alice', 'edge'] }],
        metrics: { STAGE: 'transport', 'KEY IN USE': 'Noise + Signal', 'SERVER SEES': 'envelope only' },
      },
    },
    {
      title: 'What it doesn’t hide',
      badge: 'documented',
      body: [
        'End-to-end encryption protects content. It does not hide metadata from the service: who you talk to, when, how often, your IP address and your profile info.',
        'And anyone in the chat can screenshot, forward or report what they receive.',
      ],
      table: {
        head: ['Protected', 'Not hidden from the service'],
        rows: [
          ['message text', 'who ↔ whom'],
          ['photos, voice, files', 'when, how often'],
          ['calls (audio/video)', 'IP, device info'],
        ],
      },
      scene: {
        show: all,
        links,
        chips: [enc('m', 'bob', { text: 'content' }), { id: 'e', at: 'edge', text: 'metadata', flow: 'control' }],
        metrics: { STAGE: 'limits', 'KEY IN USE': '—', 'SERVER SEES': 'metadata' },
      },
    },
    {
      title: 'Chats with businesses',
      badge: 'documented',
      body: [
        'Messages to a business are end-to-end encrypted to the business. But a business can choose a provider, including Meta, to store and manage its chats, and then that provider handles the messages.',
        'The app labels these chats so you can tell.',
      ],
      scene: {
        show: ['keys', 'alice', 'edge', 'biz'],
        links: [L.alice, { from: 'edge', to: 'biz', flow: 'request', dashed: true }],
        dim: ['keys'],
        focus: [{ id: 'biz', note: 'business’s chosen provider' }],
        chips: [{ id: 'm', at: 'biz', text: 'Order #4471 help', flow: 'request', morphFrom: '▒▒▒▒▒' }],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'biz'] }],
        metrics: { STAGE: 'business chat', 'KEY IN USE': 'E2E to business', 'SERVER SEES': 'depends on provider' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Keys published, a session agreed with X3DH, a fresh key for every message with the Double Ratchet, all inside an encrypted transport.'],
      table: {
        head: ['Layer', 'Protects'],
        rows: [
          ['Signal protocol (E2E)', 'content, end to end'],
          ['Double Ratchet', 'past & future messages'],
          ['Noise transport', 'the connection'],
          ['Nothing', 'metadata from the service'],
        ],
      },
      keyIdea: 'Content is sealed end to end; the envelope is not.',
      scene: {
        show: all,
        links,
        chips: [enc('m', 'bob', { text: 'msg' })],
        metrics: { STAGE: 'all', 'KEY IN USE': 'per message', 'SERVER SEES': 'envelopes' },
      },
    },
  ],
}
