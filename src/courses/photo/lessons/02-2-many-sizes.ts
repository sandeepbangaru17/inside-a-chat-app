import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'resize', 'media', 'cdn', 'bob', 'carol']
const make: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'resize', flow: 'media', dashed: true },
  { from: 'resize', to: 'media', flow: 'media', dashed: true },
]
const serve: Scene['links'] = [
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
  { from: 'cdn', to: 'carol', flow: 'media', dashed: true },
]

export const manySizes: Lesson = {
  id: '2.2',
  title: 'Many Sizes, One Photo',
  summary: 'A grid tile and a full-screen view need very different pictures. Why one photo is kept in several sizes, and who picks which one.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['SIZES STORED', 'BOB GETS', 'CAROL GETS'],
  youWillLearn: [
    'Why sending one size to everyone wastes data',
    'Making sizes ahead of time or on demand',
    'How a phone picks the size it needs',
  ],
  actors: [
    cast.resize(-2.4, 0.2),
    cast.media(0, -0.2),
    cast.cdn(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.bob(2.6, 3.6),
    cast.carol(1.2, 6.8, { label: 'Carol’s tablet' }),
  ],
  steps: [
    {
      title: 'One size doesn’t fit all',
      badge: 'model',
      body: [
        'Bob scrolls Alice’s profile: a grid of small tiles. Carol opens one photo full-screen on a tablet.',
        'If every request got the full 1,080-pixel photo, Bob’s phone would download many times more data than his tiny tiles can show. That costs his data plan, his battery and Instagram’s network.',
      ],
      keyIdea: 'Send the smallest picture that still looks sharp.',
      scene: {
        show: all,
        dim: ['resize', 'alice', 'ig'],
        links: serve,
        chips: [
          { id: 'b', at: 'bob', text: 'tiny tile', flow: 'media' },
          { id: 'c', at: 'carol', text: 'full screen', flow: 'media' },
        ],
        metrics: { 'SIZES STORED': 'one?', 'BOB GETS': 'too much', 'CAROL GETS': 'just right' },
      },
    },
    {
      title: 'The resizer makes several',
      badge: 'model',
      body: [
        'So after the upload, the resizer makes several versions of Alice’s photo: a small thumbnail for grids, middle sizes for feeds, and the full 1,080-pixel version.',
        'Each is compressed for its size. They are stored next to each other, and the post record points to all of them.',
      ],
      scene: {
        show: all,
        dim: ['cdn', 'bob', 'carol'],
        links: make,
        chips: [
          { id: 's', at: 'media', text: 'small · medium · full', flow: 'media' },
        ],
        animate: [{ chip: 's', path: ['alice', 'ig', 'resize', 'media'] }],
        focus: [{ id: 'resize', note: 'One photo in, several sizes out' }],
        metrics: { 'SIZES STORED': 'several', 'BOB GETS': '—', 'CAROL GETS': '—' },
      },
    },
    {
      title: 'Ahead of time or on demand',
      badge: 'model',
      body: ['There are two ways to build this, and big systems often mix them.'],
      table: {
        head: ['', 'Ahead of time', 'On demand'],
        rows: [
          ['When', 'right after upload', 'the first time a size is asked for'],
          ['Storage', 'every size, even unused', 'only sizes someone wanted'],
          ['First view', 'already waiting', 'a short delay, then cached'],
        ],
      },
      keyIdea: 'Trade storage for speed, or speed for storage.',
      scene: {
        show: all,
        dim: ['alice', 'bob', 'carol'],
        links: [...make!, { from: 'media', to: 'cdn', flow: 'media', dashed: true }],
        metrics: { 'SIZES STORED': 'depends on design', 'BOB GETS': '—', 'CAROL GETS': '—' },
      },
    },
    {
      title: 'The phone picks the size',
      badge: 'model',
      body: [
        'The feed answer (lesson 1.3) gives a link for each size. Bob’s phone knows its screen and how big the tile is, so it asks for the small one. Carol’s tablet asks for the full size.',
        'Neither phone downloads a picture it then has to shrink.',
      ],
      scene: {
        show: all,
        dim: ['resize', 'alice', 'ig'],
        links: serve,
        chips: [
          { id: 'b', at: 'bob', text: 'small', flow: 'media' },
          { id: 'c', at: 'carol', text: 'full · 1080', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['media', 'cdn', 'bob'] }, { chip: 'c', path: ['media', 'cdn', 'carol'] }]],
        metrics: { 'SIZES STORED': 'several', 'BOB GETS': 'thumbnail', 'CAROL GETS': 'full size' },
      },
    },
    {
      title: 'Each size is cached separately',
      badge: 'model',
      body: [
        'To the CDN edge, each size is a separate file with its own link. The thumbnail can be cached near Bob while the full size is cached near Carol.',
        'Small, popular files are cheap to keep at the edge, which is one more reason to make small sizes.',
      ],
      scene: {
        show: all,
        dim: ['resize', 'alice', 'ig'],
        links: serve,
        focus: [{ id: 'cdn', note: 'One cached file per size' }],
        metrics: { 'SIZES STORED': 'several', 'BOB GETS': 'from the edge', 'CAROL GETS': 'from the edge' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'One upload becomes several sizes. Each phone asks for the size its screen needs, and each size is cached at the edge as its own file.',
        'Whether sizes are made ahead of time or on demand is a storage-versus-speed trade-off.',
      ],
      keyIdea: 'Store a few sizes; send the right one.',
      scene: {
        show: all,
        links: [...make!, ...serve!],
        metrics: { 'SIZES STORED': 'several', 'BOB GETS': 'small', 'CAROL GETS': 'full' },
      },
    },
  ],
}
