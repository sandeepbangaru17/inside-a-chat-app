import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage, stageLinks as L } from './cast'

const links: Scene['links'] = [L.alice, L.bob, { from: 'edge', to: 'offline_q' }, { from: 'edge', to: 'blob', flow: 'media' }]
const all = ['blob', 'alice', 'edge', 'bob', 'offline_q']

export const numbersThatMatter: Lesson = {
  id: '12.1',
  title: 'Numbers that Matter',
  summary: 'Napkin math for a chat service with billions of users: messages per second, connections, queue size and bandwidth.',
  minutes: 6,
  level: 'Advanced',
  metrics: ['ESTIMATE', 'VALUE', 'ASSUMES'],
  youWillLearn: [
    'How to turn “billions per day” into per-second load',
    'How many connection servers you’d need',
    'Why media, not text, dominates bandwidth',
  ],
  actors: [cast.blob(0, 0.3), stage.alice, stage.edge, stage.bob, cast.queue(0, 6.2)],
  steps: [
    {
      title: 'The headline numbers',
      badge: 'documented',
      body: [
        'The service says it is used by over three billion people, and that on a regular day it handles over 100 billion messages.',
        'Those are the only inputs we need. Everything after this is napkin math, the kind you’d do in a system-design interview.',
      ],
      table: {
        head: ['Input', 'Value', 'Source'],
        rows: [
          ['Users', '> 3 billion', 'stated (2026)'],
          ['Messages / day', '> 100 billion', 'stated (2025)'],
        ],
      },
      scene: {
        show: all,
        links,
        chips: [enc('m', 'bob', { text: 'one of 100B today' })],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'bob'] }],
        metrics: { ESTIMATE: 'scale', VALUE: '100B msgs/day', ASSUMES: 'reported figure' },
      },
    },
    {
      title: 'Messages per second',
      badge: 'model',
      body: [
        'A day has 86,400 seconds. 100 billion ÷ 86,400 ≈ 1.2 million messages per second on average. Traffic isn’t flat, so plan for peaks of maybe 2–3× that.',
        'Each message also triggers delivery and read receipts, so the number of packets is a few times higher again.',
      ],
      keyIdea: '100B a day ≈ 1.2M a second.',
      table: {
        head: ['', 'Per second'],
        rows: [
          ['Average messages', '≈ 1.2 million'],
          ['Peak (×2.5)', '≈ 3 million'],
          ['+ receipts (×3)', '≈ 9 million packets'],
        ],
      },
      scene: {
        show: all,
        links,
        focus: [{ id: 'edge', note: '≈ 1.2M msgs / second' }],
        metrics: { ESTIMATE: 'throughput', VALUE: '≈ 1.2M msgs/s', ASSUMES: 'even spread, ×2.5 peak' },
      },
    },
    {
      title: 'How many connection servers?',
      badge: 'reported',
      body: [
        'WhatsApp’s engineers reported in 2012 that a single Erlang server held over 2 million connections.',
        'Suppose 500 million phones are connected at peak (our assumption). At a cautious 1 million per server, that’s about 500 servers, plus spare capacity for failures and growth.',
      ],
      table: {
        head: ['Step', 'Value'],
        rows: [
          ['Concurrent connections', '≈ 500M (assumed)'],
          ['Per server', '1M (cautious)'],
          ['Servers', '≈ 500 + headroom'],
        ],
      },
      scene: {
        show: all,
        links,
        focus: [{ id: 'edge', note: '~1–2M connections each' }],
        metrics: { ESTIMATE: 'edge servers', VALUE: '≈ 500+', ASSUMES: '500M online, 1M/server' },
      },
    },
    {
      title: 'How big is the offline queue?',
      badge: 'model',
      body: [
        'Use Little’s law: items waiting = arrival rate × time waiting. If 10% of messages wait for an offline phone, for an hour on average: 1.2M/s × 0.1 × 3,600 s ≈ 430 million messages.',
        'At about 1 KB each, that’s roughly 430 GB in flight. Big, but it drains continuously.',
      ],
      keyIdea: 'Queue size = rate × wait time.',
      scene: {
        show: all,
        links,
        dim: ['bob'],
        focus: [{ id: 'offline_q', note: '≈ 430M msgs · ≈ 430 GB' }],
        chips: [enc('q', 'offline_q', { text: 'waiting' })],
        animate: [{ chip: 'q', path: ['alice', 'edge', 'offline_q'] }],
        metrics: { ESTIMATE: 'offline queue', VALUE: '≈ 430 GB', ASSUMES: '10% wait 1 h, 1 KB each' },
      },
    },
    {
      title: 'Media dominates the bytes',
      badge: 'model',
      body: [
        'Text: 1.2M msgs/s × ~1 KB ≈ 1.2 GB/s. Now say 5% of messages are photos at ~100 KB: 1.2M × 0.05 × 100 KB ≈ 6 GB/s.',
        'A few photos outweigh all the text. Videos and voice notes push it further, which is why media gets its own path and storage (Module 04).',
      ],
      table: {
        head: ['Traffic', 'Bandwidth'],
        rows: [
          ['Text (all messages)', '≈ 1.2 GB/s'],
          ['Photos (5% of msgs)', '≈ 6 GB/s'],
          ['Videos', 'much more'],
        ],
      },
      scene: {
        show: all,
        links,
        focus: [{ id: 'blob' }],
        chips: [enc('p', 'blob', { text: 'photo · 100 KB', flow: 'media' }), enc('t', 'bob', { text: 'text · 1 KB' })],
        animate: [[{ chip: 'p', path: ['alice', 'edge', 'blob'] }, { chip: 't', path: ['alice', 'edge', 'bob'] }]],
        metrics: { ESTIMATE: 'bandwidth', VALUE: 'media ≫ text', ASSUMES: '5% photos, 100 KB' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Two inputs and some division give you a feel for the whole system. Always state your assumptions; the shape of the answer matters more than the exact digits.'],
      table: {
        head: ['Estimate', 'Value'],
        rows: [
          ['Messages / second', '≈ 1.2M avg, ≈ 3M peak'],
          ['Edge servers', '≈ 500+'],
          ['Offline queue', '≈ 430 GB'],
          ['Text bandwidth', '≈ 1.2 GB/s'],
          ['Photo bandwidth', '≈ 6 GB/s'],
        ],
      },
      keyIdea: 'State assumptions, divide by 86,400, sanity-check.',
      scene: {
        show: all,
        links,
        metrics: { ESTIMATE: 'all', VALUE: 'order of magnitude', ASSUMES: 'stated each step' },
      },
    },
  ],
}
