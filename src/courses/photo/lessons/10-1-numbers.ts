import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'posts', 'media', 'cdn', 'bob']
const flow: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'media', flow: 'media', dashed: true },
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
]

export const numbers: Lesson = {
  id: '10.1',
  title: 'Numbers that Matter',
  summary: 'Two official numbers, and the back-of-the-envelope maths that shows why every design choice in this course exists.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['USERS', 'PER SECOND', 'PER DAY'],
  youWillLearn: [
    'The user numbers Meta has reported',
    'How to estimate reads, writes and storage',
    'Why the read-to-write ratio drives the design',
  ],
  actors: [
    cast.posts(-2.2, 0.2),
    cast.media(1.4, 0),
    cast.alice(-3, 3.6, { label: 'Uploads', sub: 'people posting' }),
    cast.ig(-0.4, 3.4),
    cast.cdn(2.6, 3.6),
    cast.bob(0.6, 6.8, { label: 'Viewers', sub: 'people scrolling' }),
  ],
  steps: [
    {
      title: 'The official numbers',
      badge: 'documented',
      body: [
        'Meta said on its Q3 2025 earnings call that Instagram had 3 billion monthly users, and on its Q2 2026 call that it had 2 billion daily users.',
        'Those are the only two numbers in this lesson Meta has stated. Everything after this is an estimate, the kind you’d make in a design interview, with the assumptions shown.',
      ],
      scene: {
        show: all,
        links: flow,
        metrics: { USERS: '2 B daily · 3 B monthly', 'PER SECOND': '—', 'PER DAY': '—' },
      },
    },
    {
      title: 'Reads',
      badge: 'model',
      body: [
        'Assume each daily user loads a feed, Stories or Reels screen 20 times a day. That is 2 billion × 20 = 40 billion loads a day.',
        'A day has about 86,400 seconds, so that averages roughly 460,000 requests a second, with peaks perhaps two or three times higher.',
      ],
      scene: {
        show: all,
        dim: ['alice'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'posts' }],
        chips: [{ id: 'r', at: 'ig', text: '≈ 460,000 / s', flow: 'request' }],
        animate: [{ chip: 'r', path: ['bob', 'ig'] }],
        metrics: { USERS: '2 B daily', 'PER SECOND': '≈ 460 K reads', 'PER DAY': '≈ 40 B reads' },
      },
    },
    {
      title: 'Writes',
      badge: 'model',
      body: [
        'Meta doesn’t publish a daily upload count. Assume 1 in 20 daily users posts a photo, Story or Reel: 100 million uploads a day, about 1,200 a second.',
        'Compare: 460,000 reads against 1,200 uploads is roughly 400 to 1. That imbalance is why the course keeps choosing to do work at write time (fan-out, resizing) to make reads cheap.',
      ],
      keyIdea: 'Hundreds of reads per write.',
      scene: {
        show: all,
        dim: ['bob', 'cdn'],
        links: [{ from: 'alice', to: 'ig', flow: 'media', dashed: true }, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'media', flow: 'media', dashed: true }],
        chips: [{ id: 'w', at: 'ig', text: '≈ 1,200 uploads / s', flow: 'media' }],
        animate: [{ chip: 'w', path: ['alice', 'ig'] }],
        metrics: { USERS: '2 B daily', 'PER SECOND': '≈ 1.2 K writes', 'PER DAY': '≈ 100 M uploads' },
      },
    },
    {
      title: 'Storage',
      badge: 'model',
      body: [
        'Suppose a photo’s full 1,080-pixel version is about 300 KB and its smaller sizes add 150 KB more. Then 100 million photos a day need about 45 TB a day, roughly 16 PB a year, before video.',
        'Video is far bigger per item, so the real total is much larger. This is why storage is designed for files, not database rows.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'cdn', 'posts'],
        links: [{ from: 'ig', to: 'media', flow: 'media', dashed: true }],
        chips: [{ id: 's', at: 'media', text: '≈ 45 TB / day', flow: 'media' }],
        animate: [{ chip: 's', path: ['ig', 'media'] }],
        metrics: { USERS: '—', 'PER SECOND': '—', 'PER DAY': '≈ 45 TB of photos' },
      },
    },
    {
      title: 'Bandwidth',
      badge: 'model',
      body: [
        'If each daily user views 50 images at about 100 KB each, that’s 5 MB per user, or 10 PB a day: on average almost a terabit every second, before any video.',
        'No single data centre should send that. Serving from CDN edges near viewers (lesson 1.1) spreads the load and shortens the trip.',
      ],
      keyIdea: 'Bandwidth is why the CDN exists.',
      scene: {
        show: all,
        dim: ['alice', 'posts'],
        links: [{ from: 'media', to: 'cdn', flow: 'media', dashed: true }, { from: 'cdn', to: 'bob', flow: 'media', dashed: true }],
        chips: [{ id: 'b', at: 'bob', text: '≈ 1 Tbit / s', flow: 'media' }],
        animate: [{ chip: 'b', path: ['media', 'cdn', 'bob'] }],
        metrics: { USERS: '2 B daily', 'PER SECOND': '≈ 1 Tbit out', 'PER DAY': '≈ 10 PB served' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Two official numbers, four estimates. The exact values don’t matter; the shape does.'],
      table: {
        head: ['Quantity', 'Estimate', 'Design answer'],
        rows: [
          ['Reads', '≈ 460,000 / s', 'fan-out, caches'],
          ['Writes', '≈ 1,200 / s', 'do work at upload'],
          ['Storage', '≈ 45 TB / day of photos', 'file stores, several sizes'],
          ['Bandwidth', '≈ 1 Tbit / s', 'CDN edges'],
        ],
      },
      scene: {
        show: all,
        links: flow,
        metrics: { USERS: '2 B daily', 'PER SECOND': 'reads ≫ writes', 'PER DAY': 'petabytes' },
      },
    },
  ],
}
