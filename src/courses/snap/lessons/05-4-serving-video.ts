import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const encode: ActorDef = { id: 'encode', kind: 'server', label: 'Encoders', sub: 'one upload → many sizes', ...at(-0.6, 0.2) }
const store: ActorDef = { id: 'store', kind: 'blob', label: 'Video store', sub: 'the origin: every size', ...at(2.2, 0.4) }
const edge: ActorDef = { id: 'edge', kind: 'cloud', label: 'CDN edge', sub: 'near the viewers', ...at(0, 3.9) }

const all = ['alice', 'encode', 'store', 'edge', 'bob', 'carol']
const upPath = [
  { from: 'alice', to: 'encode', flow: 'media' as const, dashed: true },
  { from: 'encode', to: 'store', flow: 'media' as const, dashed: true },
]
const outPath = [
  { from: 'store', to: 'edge', flow: 'media' as const, dashed: true },
  { from: 'edge', to: 'bob', flow: 'media' as const, dashed: true },
  { from: 'edge', to: 'carol', flow: 'media' as const, dashed: true },
]

export const servingVideo: Lesson = {
  id: '5.4',
  title: 'Serving Video to Millions',
  summary: 'How one upload becomes millions of views without melting the servers: sizes, caches and napkin math.',
  minutes: 7,
  level: 'Advanced',
  metrics: ['COPIES', 'SERVED FROM', 'ORIGIN LOAD'],
  youWillLearn: [
    'Why one video is stored in several sizes',
    'How a CDN keeps popular videos close to viewers',
    'How to estimate the traffic with napkin math',
  ],
  actors: [
    cast.alice(-3, 1.4, { label: "Creator's phone" }),
    encode,
    store,
    edge,
    cast.bob(-2.6, 6.8, { label: "Viewer's phone" }),
    cast.carol(2.6, 6.8, { label: 'Another viewer' }),
  ],
  steps: [
    {
      title: 'One upload, many sizes',
      badge: 'model',
      body: [
        'A creator uploads one video. Viewers watch on big phones and small ones, on fast Wi-Fi and weak mobile signal, so one file can’t suit everyone.',
        'Encoders turn the upload into several versions, called renditions: different resolutions and bitrates. Each viewer’s phone picks the one that fits its screen and connection.',
      ],
      keyIdea: 'Encode once, in every size you’ll need.',
      scene: {
        show: all,
        dim: ['edge', 'bob', 'carol'],
        links: upPath,
        chips: [
          { id: 'up', at: 'encode', text: 'video.mp4', flow: 'media' },
          { id: 'r', at: 'store', text: '1080p · 720p · 480p', flow: 'media' },
        ],
        animate: [{ chip: 'up', path: ['alice', 'encode'] }, { chip: 'r', path: ['encode', 'store'] }],
        metrics: { COPIES: '1 upload → 3 sizes', 'SERVED FROM': '—', 'ORIGIN LOAD': '—' },
      },
    },
    {
      title: 'Copies close to the viewers',
      badge: 'model',
      body: [
        'If every view came from one central store, it would be far from most viewers and swamped by traffic. So popular videos are copied to a content delivery network (CDN): many edge servers spread around the world.',
        'A viewer’s phone fetches from a nearby edge, so the video starts faster and the long trip is made once, not millions of times.',
      ],
      keyIdea: 'Bring the video to the viewer, not the viewer to the video.',
      scene: {
        show: all,
        links: [...upPath, ...outPath],
        chips: [
          { id: 'c', at: 'edge', text: '720p · cached', flow: 'media' },
          { id: 'b', at: 'bob', text: '720p', flow: 'media' },
        ],
        animate: [{ chip: 'c', path: ['store', 'edge'] }, { chip: 'b', path: ['edge', 'bob'] }],
        focus: [{ id: 'edge', note: 'Many of these, worldwide' }],
        metrics: { COPIES: '+1 at the edge', 'SERVED FROM': 'edge', 'ORIGIN LOAD': 'one fetch' },
      },
    },
    {
      title: 'The next video is already loading',
      badge: 'model',
      body: [
        'In a feed of short videos, people swipe quickly. Waiting even a second after each swipe would feel broken.',
        'So while you watch one video, the app quietly downloads the start of the next few. When you swipe, the next one is already on the phone.',
      ],
      keyIdea: 'Prefetching hides the network.',
      scene: {
        show: all,
        dim: ['alice', 'encode', 'carol'],
        links: outPath,
        chips: [
          { id: 'n1', at: 'bob', text: 'next: first 2 s', flow: 'media' },
          { id: 'n2', at: 'bob', text: 'next+1: first 2 s', flow: 'media' },
        ],
        animate: [[{ chip: 'n1', path: ['edge', 'bob'] }], [{ chip: 'n2', path: ['edge', 'bob'] }]],
        bubbles: { bob: { text: 'Watching video 1' } },
        metrics: { COPIES: 'a few starts on the phone', 'SERVED FROM': 'edge', 'ORIGIN LOAD': '—' },
      },
    },
    {
      title: 'Hit or miss',
      badge: 'model',
      body: [
        'When a phone asks an edge for a video, either the edge has it (a cache hit, served at once) or it doesn’t (a miss: the edge fetches it from the origin store first, then keeps a copy).',
        'A popular video is a hit almost every time. A rare one may miss, which is slower, but few people ask for it.',
      ],
      table: {
        head: ['', 'Hit', 'Miss'],
        rows: [
          ['Edge has it?', 'yes', 'no'],
          ['Trip to origin', 'none', 'one, then cached'],
          ['Start time', 'fast', 'slower'],
        ],
      },
      scene: {
        show: all,
        dim: ['alice', 'encode'],
        links: outPath,
        chips: [
          { id: 'h', at: 'bob', text: 'hit: popular clip', flow: 'media' },
          { id: 'm', at: 'carol', text: 'miss: rare clip', flow: 'media' },
        ],
        animate: [[{ chip: 'h', path: ['edge', 'bob'] }, { chip: 'm', path: ['store', 'edge', 'carol'] }]],
        metrics: { COPIES: 'popular ones at the edge', 'SERVED FROM': 'edge, or origin on a miss', 'ORIGIN LOAD': 'misses only' },
      },
    },
    {
      title: 'Napkin math',
      badge: 'model',
      body: [
        'Made-up but plausible numbers: 100 million people each watch 20 short videos a day, about 2 MB each. That is 4 petabytes a day, about 46 GB every second, or 370 gigabits per second on average.',
        'If 95% of requests are cache hits, the origin serves only 5%: under 20 gigabits per second. The CDN carries the rest.',
      ],
      table: {
        head: ['Step', 'Result'],
        rows: [
          ['100 M × 20 videos × 2 MB', '4 PB a day'],
          ['÷ 86,400 seconds', '≈ 46 GB/s ≈ 370 Gb/s'],
          ['5% misses reach the origin', '≈ 19 Gb/s'],
        ],
      },
      keyIdea: 'The cache hit rate decides how big the origin must be.',
      scene: {
        show: all,
        links: [...upPath, ...outPath],
        focus: [{ id: 'store', note: 'Only 5% of the traffic' }],
        metrics: { COPIES: 'many', 'SERVED FROM': '95% edge', 'ORIGIN LOAD': '≈ 19 Gb/s' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Encode each upload into several sizes. Copy popular videos to edges near viewers. Prefetch the next video. Let the cache hit rate keep the origin small.',
        'These are standard techniques for any large video service; Snap’s exact numbers and setup aren’t public.',
      ],
      keyIdea: 'Upload once, encode once, serve from nearby.',
      scene: {
        show: all,
        links: [...upPath, ...outPath],
        chips: [
          { id: 'c', at: 'edge', text: 'popular videos', flow: 'media' },
          { id: 'r', at: 'store', text: 'every size', flow: 'media' },
        ],
        metrics: { COPIES: 'sizes × edges', 'SERVED FROM': 'mostly edges', 'ORIGIN LOAD': 'small' },
      },
    },
  ],
}
