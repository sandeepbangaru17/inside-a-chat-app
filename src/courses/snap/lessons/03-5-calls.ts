import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'bob', 'push', 'relay', 'carol']
const signal: Scene['links'] = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
]
const direct = { from: 'alice', to: 'bob', flow: 'media' as const, dashed: true }
const viaRelay: Scene['links'] = [
  { from: 'alice', to: 'relay', flow: 'media', dashed: true },
  { from: 'relay', to: 'bob', flow: 'media', dashed: true },
]

export const calls: Lesson = {
  id: '3.5',
  title: 'Voice and Video Calls',
  summary: 'A call is set up through the servers, then the audio and video take the shortest path they can.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['STAGE', 'MEDIA PATH', 'STORED'],
  youWillLearn: [
    'Why setting up a call and carrying it are two different jobs',
    'When a call goes phone to phone and when it needs a relay',
    'What happens to a call when the network gets worse',
  ],
  actors: [
    cast.snap(0, 0.4),
    cast.push(2.9, 0.3),
    cast.alice(-3, 3.3),
    cast.bob(3, 3.3),
    cast.relay(0, 6.3),
    cast.carol(3, 6.6),
  ],
  steps: [
    {
      title: 'Ringing goes through the servers',
      badge: 'model',
      body: [
        'Alice taps the call button in her chat with Bob. Her phone sends a small call request through Snap’s servers, which check the friend graph like any message and wake Bob’s phone with a push.',
        'This setup chatter is called signalling. It says who is calling and how to reach them, but carries no sound.',
      ],
      keyIdea: 'Signalling sets the call up; it isn’t the call.',
      scene: {
        show: all,
        dim: ['relay', 'carol'],
        links: [...signal!, { from: 'snap', to: 'push' }, { from: 'push', to: 'bob', dashed: true }],
        chips: [{ id: 'ring', at: 'bob', text: 'call from Alice', flow: 'control' }],
        animate: [{ chip: 'ring', path: ['alice', 'snap', 'push', 'bob'] }],
        bubbles: { alice: { text: 'Calling…' }, bob: { text: 'Alice is calling' } },
        metrics: { STAGE: 'ringing', 'MEDIA PATH': '—', STORED: '—' },
      },
    },
    {
      title: 'Audio and video take the short road',
      badge: 'model',
      body: [
        'Bob answers. The two phones swap network addresses through the servers, then try to send the audio and video straight to each other.',
        'A direct path is the fastest: every extra stop adds delay, and in a conversation even a fraction of a second is noticeable.',
      ],
      scene: {
        show: all,
        dim: ['relay', 'push', 'carol'],
        links: [...signal!, direct],
        chips: [
          { id: 'a', at: 'bob', text: 'voice + video', flow: 'media' },
          { id: 'b', at: 'alice', text: 'voice + video', flow: 'media' },
        ],
        animate: [[{ chip: 'a', path: ['alice', 'bob'] }, { chip: 'b', path: ['bob', 'alice'] }]],
        bubbles: { alice: { text: 'On a call · 0:04' }, bob: { text: 'On a call · 0:04' } },
        metrics: { STAGE: 'connected', 'MEDIA PATH': 'phone to phone', STORED: '—' },
      },
    },
    {
      title: 'When the direct road is blocked',
      badge: 'model',
      body: [
        'Some networks, like strict office or mobile ones, won’t let two phones reach each other directly. Then the call goes through a relay server that passes the packets along.',
        'The relay forwards the stream as it flows. Its job is to pass it on, not to keep it.',
      ],
      keyIdea: 'A relay is a detour, not a recorder.',
      scene: {
        show: all,
        dim: ['push', 'carol'],
        links: [...signal!, ...viaRelay!],
        chips: [{ id: 'a', at: 'bob', text: 'voice + video', flow: 'media' }],
        animate: [{ chip: 'a', path: ['alice', 'relay', 'bob'] }],
        focus: [{ id: 'relay', note: 'Used only when direct fails' }],
        metrics: { STAGE: 'connected', 'MEDIA PATH': 'via relay', STORED: '—' },
      },
    },
    {
      title: 'Hanging up',
      badge: 'model',
      body: [
        'Alice hangs up. The phones stop sending, and the chat shows that a call happened and how long it lasted.',
        'A live call is a stream that flows past, not a file that is uploaded and kept like a snap. What stays in the chat is a short line saying a call took place.',
      ],
      keyIdea: 'A call log is kept; the call itself isn’t a file.',
      scene: {
        show: all,
        dim: ['relay', 'push', 'carol'],
        links: signal,
        chips: [{ id: 'log', at: 'alice', text: 'call · 3 min', flow: 'control' }],
        bubbles: { alice: { text: 'Call ended · 3:12' }, bob: { text: 'Call ended · 3:12' } },
        metrics: { STAGE: 'ended', 'MEDIA PATH': '—', STORED: 'a log line, not the call' },
      },
    },
    {
      title: 'Group calls',
      badge: 'model',
      body: [
        'In a group call, sending your video separately to every other person would quickly use up your upload. Instead, each phone sends one stream to a server, and the server passes it on to everyone else.',
        'This kind of forwarding server is called an SFU. Snap’s support pages put group video at up to 15 friends and voice calls at up to 32. When the network gets worse, phones lower the quality rather than drop the call.',
      ],
      keyIdea: 'Send once up; the server fans it out.',
      scene: {
        show: all,
        dim: ['push'],
        links: [
          { from: 'alice', to: 'relay', flow: 'media', dashed: true },
          { from: 'relay', to: 'bob', flow: 'media', dashed: true },
          { from: 'relay', to: 'carol', flow: 'media', dashed: true },
        ],
        chips: [
          { id: 'b', at: 'bob', text: 'Alice’s video', flow: 'media' },
          { id: 'c', at: 'carol', text: 'Alice’s video', flow: 'media' },
        ],
        animate: [{ chip: 'b', path: ['alice', 'relay', 'bob'] }, { chip: 'c', path: ['relay', 'carol'] }],
        metrics: { STAGE: 'group call', 'MEDIA PATH': 'one up, many down', STORED: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'The servers ring the other phone and help the phones find each other. The call itself goes phone to phone if it can, through a relay if it must, and through a forwarding server in a group.',
        'The chat course looks at calls in more depth in its calls module.',
      ],
      keyIdea: 'Small messages set it up; a stream carries it.',
      scene: {
        show: all,
        dim: ['carol'],
        links: [...signal!, direct, ...viaRelay!, { from: 'snap', to: 'push' }],
        metrics: { STAGE: 'any call', 'MEDIA PATH': 'direct · relay · forward', STORED: 'a log line' },
      },
    },
  ],
}
