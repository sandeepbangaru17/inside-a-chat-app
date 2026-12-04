import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'posts', 'resize', 'media', 'cdn', 'bob']
const up: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'resize', flow: 'media', dashed: true },
  { from: 'resize', to: 'media', flow: 'media', dashed: true },
]
const serve: Scene['links'] = [
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
]

export const carouselsVideo: Lesson = {
  id: '2.5',
  title: 'Carousels and Video Posts',
  summary: 'Several photos in one post, and videos that have to be re-encoded before anyone can watch them smoothly.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['ITEMS', 'ENCODINGS', 'BOB STREAMS'],
  youWillLearn: [
    'How one post can hold many photos and videos',
    'Why video is processed after upload',
    'How a player can change quality mid-video',
  ],
  actors: [
    cast.posts(-2.4, 0.2),
    cast.media(0, -0.2),
    cast.cdn(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6),
    cast.resize(-0.4, 6.6, { label: 'Resizer / encoder', sub: 'sizes and video versions' }),
  ],
  steps: [
    {
      title: 'Up to 20 in one post',
      badge: 'documented',
      body: [
        'Instagram says one post can hold up to 20 photos and videos, which people swipe through.',
        'In this model, each item is uploaded and processed like a single photo: its own sizes, its own files in the media store.',
      ],
      scene: {
        show: all,
        dim: ['cdn', 'bob'],
        links: up,
        chips: [{ id: 'c', at: 'media', text: 'items 1–20', flow: 'media' }],
        animate: [{ chip: 'c', path: ['alice', 'ig', 'resize', 'media'] }],
        metrics: { ITEMS: 'up to 20', ENCODINGS: '—', 'BOB STREAMS': '—' },
      },
    },
    {
      title: 'One record, many pointers',
      badge: 'model',
      body: [
        'The post record holds one caption and one ID, plus an ordered list of pointers, one per item.',
        'Likes and comments belong to the whole post, so the post is still one thing in Bob’s feed however many items it holds.',
      ],
      keyIdea: 'A carousel is a list inside one post.',
      scene: {
        show: all,
        dim: ['cdn', 'bob', 'resize'],
        links: up,
        chips: [{ id: 'r', at: 'posts', text: 'post #3 → [1, 2, … 20]', flow: 'request' }],
        animate: [{ chip: 'r', path: ['ig', 'posts'] }],
        focus: [{ id: 'posts', note: 'Ordered list of items' }],
        metrics: { ITEMS: 'one post, a list', ENCODINGS: '—', 'BOB STREAMS': '—' },
      },
    },
    {
      title: 'Video gets re-encoded',
      badge: 'reported',
      body: [
        'A video straight from a phone is large and in whatever format that phone records. In 2022 Meta’s engineers described two kinds of encoding for Instagram videos.',
        '“Minimum functionality” encodings play on every device. “Advanced” encodings use newer compression for better quality at the same data. The basic set includes versions for adaptive streaming, where the player can switch quality. Encoding takes computing time, which is why a video can take a moment to be ready.',
      ],
      scene: {
        show: all,
        dim: ['posts', 'cdn', 'bob'],
        links: up,
        chips: [{ id: 'v', at: 'resize', text: 'basic + advanced', flow: 'media' }],
        animate: [{ chip: 'v', path: ['alice', 'ig', 'resize'] }],
        focus: [{ id: 'resize', note: 'Encodes each video' }],
        metrics: { ITEMS: '1 video', ENCODINGS: 'two kinds', 'BOB STREAMS': '—' },
      },
    },
    {
      title: 'Quality that follows the connection',
      badge: 'model',
      body: [
        'With adaptive streaming the video is stored as short chunks at several quality levels. Bob’s player fetches a few seconds at a time and, if his connection slows, picks a lower level for the next chunk.',
        'He sees a softer picture for a moment instead of a frozen one.',
      ],
      keyIdea: 'Small chunks let quality change mid-video.',
      scene: {
        show: all,
        dim: ['alice', 'ig', 'posts', 'resize'],
        links: serve,
        chips: [{ id: 'k', at: 'bob', text: 'chunk 7 · lower quality', flow: 'media' }],
        animate: [{ chip: 'k', path: ['media', 'cdn', 'bob'] }],
        bubbles: { bob: { text: 'Weak signal', muted: true } },
        metrics: { ITEMS: '1 video', ENCODINGS: 'several qualities', 'BOB STREAMS': 'chunk by chunk' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A carousel is one post record with an ordered list of up to 20 items, each processed like a photo. A video is re-encoded after upload, and adaptive streaming lets the player change quality chunk by chunk. Lesson 5.2 goes deeper into video.',
      ],
      scene: {
        show: all,
        links: [...up!, ...serve!],
        metrics: { ITEMS: 'up to 20', ENCODINGS: 'two kinds per video', 'BOB STREAMS': 'adaptively' },
      },
    },
  ],
}
