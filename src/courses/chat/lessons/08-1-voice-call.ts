import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

const relay = { id: 'relay', kind: 'relay' as const, label: 'Call relay', sub: 'forwards encrypted media', ...at(0, 6.3) }
const signal: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'bob', dashed: true },
]
const direct = { from: 'alice', to: 'bob', flow: 'media' as const, dashed: true }
const viaRelay: Scene['links'] = [
  { from: 'alice', to: 'relay', flow: 'media', dashed: true },
  { from: 'relay', to: 'bob', flow: 'media', dashed: true },
]
const all = ['edge', 'push', 'alice', 'bob', 'relay']

export const voiceCall: Lesson = {
  id: '8.1',
  title: 'Voice Call Setup',
  summary: 'A call starts as an encrypted message, then audio flows directly between phones or through a relay, encrypted end to end.',
  minutes: 9,
  level: 'Intermediate',
  metrics: ['STAGE', 'MEDIA PATH', 'SERVER SEES'],
  youWillLearn: [
    'How a call is set up through the chat servers',
    'When audio goes direct and when it uses a relay',
    'Why the relay can’t listen in',
  ],
  actors: [cast.edge(0, 0.4), cast.push(2.9, 0.3), cast.alice(-3, 3.3), cast.bob(3, 3.3), relay],
  steps: [
    {
      title: 'Alice taps call',
      badge: 'documented',
      body: [
        'Alice taps the call button. Her phone sends Bob a call offer through the chat servers. Like any message, it is end-to-end encrypted.',
        'Inside is a fresh secret that both phones will use to encrypt the call’s audio.',
      ],
      keyIdea: 'Call setup rides the encrypted messaging channel.',
      scene: {
        show: all,
        links: signal,
        dim: ['relay', 'push'],
        chips: [enc('o', 'bob', { text: 'call offer + secret', flow: 'control' })],
        animate: [{ chip: 'o', path: ['alice', 'edge', 'bob'] }],
        bubbles: { alice: { text: 'Calling…' } },
        metrics: { STAGE: 'offer sent', 'MEDIA PATH': '—', 'SERVER SEES': 'a call, not its key' },
      },
    },
    {
      title: 'Bob’s phone rings',
      badge: 'model',
      body: [
        'If Bob’s app isn’t connected, a push notification through Apple or Google wakes it up (lesson 1.3). It connects, receives the offer, and rings.',
      ],
      scene: {
        show: all,
        links: [...signal!, { from: 'edge', to: 'push' }, { from: 'push', to: 'bob', dashed: true }],
        dim: ['relay'],
        chips: [{ id: 'w', at: 'bob', text: 'wake up', flow: 'control' }],
        animate: [{ chip: 'w', path: ['edge', 'push', 'bob'] }],
        bubbles: { bob: { text: 'Alice is calling' } },
        metrics: { STAGE: 'ringing', 'MEDIA PATH': '—', 'SERVER SEES': 'a call, not its key' },
      },
    },
    {
      title: 'Phones swap network addresses',
      badge: 'model',
      body: [
        'Bob answers. To find a route for the audio, each phone gathers its possible network addresses (local, public, relay) and sends them to the other as encrypted signalling messages.',
        'This is the same idea as the ICE technique used by WebRTC.',
      ],
      scene: {
        show: all,
        links: signal,
        dim: ['push'],
        chips: [
          enc('a', 'bob', { text: 'Alice’s addresses', flow: 'control' }),
          enc('b', 'alice', { text: 'Bob’s addresses', flow: 'control' }),
        ],
        animate: [[
          { chip: 'a', path: ['alice', 'edge', 'bob'] },
          { chip: 'b', path: ['bob', 'edge', 'alice'] },
        ]],
        metrics: { STAGE: 'answered', 'MEDIA PATH': 'searching', 'SERVER SEES': 'IP addresses' },
      },
    },
    {
      title: 'Direct path, if possible',
      badge: 'reported',
      body: [
        'If the two phones can reach each other directly, audio flows peer to peer. That’s usually the lowest delay.',
        'A direct path means each phone learns the other’s IP address.',
      ],
      scene: {
        show: all,
        links: [direct],
        dim: ['push', 'relay', 'edge'],
        chips: [enc('v', 'bob', { text: 'voice', flow: 'media' }), enc('w', 'alice', { text: 'voice', flow: 'media' })],
        animate: [[
          { chip: 'v', path: ['alice', 'bob'] },
          { chip: 'w', path: ['bob', 'alice'] },
        ]],
        bubbles: { alice: { text: 'In call · 00:12' } },
        metrics: { STAGE: 'connected', 'MEDIA PATH': 'peer to peer', 'SERVER SEES': 'nothing of the audio' },
      },
    },
    {
      title: 'Otherwise, through a relay',
      badge: 'reported',
      body: [
        'Firewalls and mobile networks often block direct connections. Then the audio goes through one of the service’s relay servers, which simply forwards packets between the two phones.',
      ],
      scene: {
        show: all,
        links: viaRelay,
        dim: ['push', 'edge'],
        focus: [{ id: 'relay' }],
        chips: [enc('v', 'bob', { text: 'voice', flow: 'media' }), enc('w', 'alice', { text: 'voice', flow: 'media' })],
        animate: [[
          { chip: 'v', path: ['alice', 'relay', 'bob'] },
          { chip: 'w', path: ['bob', 'relay', 'alice'] },
        ]],
        bubbles: { alice: { text: 'In call · 00:12' } },
        metrics: { STAGE: 'connected', 'MEDIA PATH': 'via relay', 'SERVER SEES': 'encrypted packets' },
      },
    },
    {
      title: 'Audio is encrypted with SRTP',
      badge: 'documented',
      body: [
        'The audio is encrypted with SRTP, using keys derived from the secret Alice sent in her end-to-end encrypted call offer.',
        'The relay forwards packets it cannot decrypt: WhatsApp’s servers don’t have the SRTP keys.',
      ],
      keyIdea: 'The relay carries the call but can’t hear it.',
      scene: {
        show: all,
        links: viaRelay,
        dim: ['push', 'edge'],
        focus: [{ id: 'relay', note: 'can’t decrypt' }],
        chips: [enc('v', 'relay', { text: 'SRTP packet', flow: 'media' })],
        animate: [{ chip: 'v', path: ['alice', 'relay'] }],
        metrics: { STAGE: 'connected', 'MEDIA PATH': 'via relay', 'SERVER SEES': 'size & timing' },
      },
    },
    {
      title: 'Hanging up',
      badge: 'documented',
      body: [
        'When the call ends, both phones add it to their call log. The service collects usage information, such as the features you use and the time and duration of activity, but not the audio.',
      ],
      scene: {
        show: all,
        links: signal,
        dim: ['push', 'relay'],
        chips: [
          { id: 'l', at: 'edge', text: 'call · 4m 12s', flow: 'control' },
          { id: 'a', at: 'alice', text: 'call log', flow: 'request' },
          { id: 'b', at: 'bob', text: 'call log', flow: 'request' },
        ],
        animate: [{ chip: 'l', path: ['alice', 'edge'] }],
        metrics: { STAGE: 'ended', 'MEDIA PATH': '—', 'SERVER SEES': 'time & duration' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: ['Signalling goes through the chat servers as encrypted messages. Audio goes direct or through a relay, encrypted with keys only the two phones have.'],
      table: {
        head: ['Part', 'Route', 'Server sees'],
        rows: [
          ['Call offer', 'chat servers', 'that a call happened'],
          ['Addresses', 'chat servers', 'IP addresses'],
          ['Audio', 'direct or relay', 'encrypted packets'],
          ['Call log', 'phones', '—'],
          ['Metadata', 'server', 'time, duration'],
        ],
      },
      keyIdea: 'Signal through servers, talk end to end.',
      scene: {
        show: all,
        links: [...signal!, ...viaRelay!],
        dim: ['push'],
        metrics: { STAGE: 'any call', 'MEDIA PATH': 'direct or relay', 'SERVER SEES': 'metadata only' },
      },
    },
  ],
}
