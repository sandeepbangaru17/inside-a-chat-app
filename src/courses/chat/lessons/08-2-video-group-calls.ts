import type { Lesson, Scene } from '../../../engine/types'
import { at, enc, groupStage as S } from './cast'

const relay = { id: 'relay', kind: 'relay' as const, label: 'Call relay', sub: 'forwards encrypted media', ...at(0, 3.1) }
const to = (id: string) => ({ from: 'relay', to: id, flow: 'media' as const, dashed: true })
const one: Scene['links'] = [{ from: 'alice', to: 'relay', flow: 'media', dashed: true }, to('bob')]
const group: Scene['links'] = [...one!, to('carol'), to('dave')]
const all = ['alice', 'relay', 'bob', 'carol', 'dave']

export const videoGroupCalls: Lesson = {
  id: '8.2',
  title: 'Video, Group Calls & Bad Networks',
  summary: 'Video is more data on the same encrypted path; group calls forward each person’s stream to everyone else.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['CALL', 'QUALITY', 'PARTICIPANTS'],
  youWillLearn: [
    'How calls adapt to a weak connection',
    'How a group call reaches everyone',
    'What the call privacy settings change',
  ],
  actors: [S.alice, relay, S.bob, S.carol, S.dave],
  steps: [
    {
      title: 'Video is a bigger stream',
      badge: 'documented',
      body: [
        'A video call is set up exactly like a voice call (lesson 8.1). The difference is the amount of data: video frames as well as audio, encrypted end to end with SRTP.',
      ],
      scene: {
        show: all,
        links: one,
        dim: ['carol', 'dave'],
        chips: [enc('v', 'bob', { text: 'video + audio', flow: 'media' })],
        animate: [{ chip: 'v', path: ['alice', 'relay', 'bob'] }],
        bubbles: { alice: { text: 'Video call · 00:40' } },
        metrics: { CALL: 'video', QUALITY: 'high', PARTICIPANTS: '2' },
      },
    },
    {
      title: 'Adapting to a weak connection',
      badge: 'model',
      body: [
        'When Bob walks into a basement and his signal drops, packets are lost and delayed. The apps notice and lower the video resolution and frame rate, or pause video, to keep the audio flowing.',
        'Keeping the conversation going matters more than a sharp picture.',
      ],
      keyIdea: 'On a bad network, protect the audio first.',
      scene: {
        show: all,
        links: one,
        dim: ['carol', 'dave'],
        focus: [{ id: 'bob', note: 'weak signal' }],
        chips: [enc('v', 'bob', { text: 'video ↓ 360p', flow: 'media', morphFrom: 'video + audio' })],
        metrics: { CALL: 'video', QUALITY: 'lowered', PARTICIPANTS: '2' },
      },
    },
    {
      title: 'Group calls',
      badge: 'documented',
      body: [
        'Group calls can include up to 32 people. Each person’s stream must reach everyone else, still encrypted end to end.',
        'In our model, each phone sends its stream once to a server that forwards copies to the others, rather than sending a copy to every participant itself.',
      ],
      keyIdea: 'Send once, the server forwards to the rest.',
      scene: {
        show: all,
        links: group,
        focus: [{ id: 'relay', note: 'forwards, can’t decrypt' }],
        chips: [enc('a', 'bob', { text: 'Alice’s stream', flow: 'media' }), enc('b', 'carol', { text: 'Alice’s stream', flow: 'media' }), enc('c', 'dave', { text: 'Alice’s stream', flow: 'media' })],
        animate: [
          { chip: 'a', path: ['alice', 'relay'] },
          [
            { chip: 'a', path: ['relay', 'bob'] },
            { chip: 'b', path: ['relay', 'carol'] },
            { chip: 'c', path: ['relay', 'dave'] },
          ],
        ],
        metrics: { CALL: 'group', QUALITY: 'per person', PARTICIPANTS: '4 (max 32)' },
      },
    },
    {
      title: 'Screen sharing',
      badge: 'documented',
      body: [
        'During a video call, Alice can share her screen. Her screen becomes the video stream that the others receive, encrypted the same way as her camera.',
      ],
      scene: {
        show: all,
        links: group,
        chips: [enc('s', 'bob', { text: 'screen', flow: 'media' }), enc('s1', 'carol', { text: 'screen', flow: 'media' }), enc('s2', 'dave', { text: 'screen', flow: 'media' })],
        animate: [
          { chip: 's', path: ['alice', 'relay'] },
          [
            { chip: 's', path: ['relay', 'bob'] },
            { chip: 's1', path: ['relay', 'carol'] },
            { chip: 's2', path: ['relay', 'dave'] },
          ],
        ],
        bubbles: { alice: { text: 'Sharing screen' } },
        metrics: { CALL: 'group video', QUALITY: 'per person', PARTICIPANTS: '4' },
      },
    },
    {
      title: 'Call privacy settings',
      badge: 'documented',
      body: [
        '“Silence unknown callers” stops calls from numbers not in Alice’s contacts from ringing; they still show in her call list.',
        '“Protect IP address in calls” sends every call through the service’s relays, so the other person never learns her IP address, at some cost to call quality.',
      ],
      table: {
        head: ['Setting', 'Effect'],
        rows: [
          ['Silence unknown callers', 'no ring, still listed'],
          ['Protect IP address', 'always use a relay'],
        ],
      },
      scene: {
        show: all,
        links: one,
        dim: ['carol', 'dave'],
        focus: [{ id: 'relay', note: 'always relay: IP hidden' }],
        chips: [enc('v', 'bob', { text: 'voice', flow: 'media' })],
        animate: [{ chip: 'v', path: ['alice', 'relay', 'bob'] }],
        metrics: { CALL: 'voice', QUALITY: 'relayed', PARTICIPANTS: '2' },
      },
    },
    {
      title: 'Missed calls',
      badge: 'documented',
      body: [
        'If Bob doesn’t answer, the call stops ringing after a while. Both phones record it in their call logs, and Bob sees a missed-call notification.',
      ],
      scene: {
        show: all,
        links: one,
        dim: ['carol', 'dave'],
        chips: [{ id: 'm', at: 'bob', text: 'missed call · Alice', flow: 'danger' }],
        bubbles: { alice: { text: 'No answer', muted: true } },
        metrics: { CALL: 'missed', QUALITY: '—', PARTICIPANTS: '2' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Video, screen sharing and group calls all reuse the same encrypted call setup. Servers forward packets; only the participants can decrypt them.'],
      table: {
        head: ['Feature', 'How it works'],
        rows: [
          ['Video', 'larger SRTP stream'],
          ['Weak network', 'lower quality (model)'],
          ['Group call', 'server forwards, ≤ 32'],
          ['Protect IP', 'always relay'],
        ],
      },
      keyIdea: 'More people or more pixels, the same end-to-end encryption.',
      scene: {
        show: all,
        links: group,
        metrics: { CALL: 'any', QUALITY: 'adaptive', PARTICIPANTS: 'up to 32' },
      },
    },
  ],
}
