import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'bob', 'carol', 'media', 'cdn', 'graph', 'resize', 'posts']
const wire: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'graph' },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'resize', flow: 'media', dashed: true },
  { from: 'resize', to: 'media', flow: 'media', dashed: true },
]
const serve: Scene['links'] = [
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
  { from: 'cdn', to: 'carol', flow: 'media', dashed: true },
]

export const bigPicture: Lesson = {
  id: '1.1',
  title: 'The Big Picture',
  summary: 'One photo, stored once and seen by many: every box in the system, and the idea the whole app is built on.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['VIEWERS', 'STORED COPIES', 'SERVED FROM'],
  youWillLearn: [
    'Why a photo app is “write once, read many”',
    'The four kinds of content and how long each lasts',
    'What public and private change',
  ],
  actors: [
    cast.graph(-2.3, 0.2),
    cast.media(0, -0.2),
    cast.cdn(2.3, 0.4),
    cast.alice(-3, 3.4),
    cast.ig(-0.6, 3.2),
    cast.bob(2.8, 3.2),
    cast.posts(-2.8, 6.6),
    cast.resize(-0.4, 6.4),
    cast.carol(2.4, 6.6),
  ],
  steps: [
    {
      title: 'One photo, many viewers',
      badge: 'model',
      body: [
        'Alice posts a photo. Bob and Carol follow her, and so might thousands of other people.',
        'That is the shape of the whole system: something is written once and read many times. A message goes to a few people; a post can be seen by millions.',
      ],
      keyIdea: 'Write once, read many.',
      scene: {
        show: ['alice', 'bob', 'carol'],
        chips: [{ id: 'p', at: 'alice', text: 'photo', flow: 'media' }],
        focus: [{ id: 'alice', note: 'One post…' }],
        metrics: { VIEWERS: '2 and counting', 'STORED COPIES': '0', 'SERVED FROM': 'Alice’s phone' },
      },
    },
    {
      title: 'The cast',
      badge: 'model',
      body: [
        'Instagram’s servers receive the post. They check the social graph (who follows whom), save a small record in the post data, and hand the photo to a resizer, which stores it in a media store.',
        'A CDN edge near each viewer serves the image. The real backend is many services; these boxes are a teaching model.',
      ],
      keyIdea: 'Small records in databases; big files in a media store.',
      scene: {
        show: all,
        links: [...wire!, ...serve!],
        focus: [{ id: 'ig', note: 'Receives posts, answers feed requests' }],
        metrics: { VIEWERS: '—', 'STORED COPIES': '—', 'SERVED FROM': '—' },
      },
    },
    {
      title: 'Stored once, in several sizes',
      badge: 'documented',
      body: [
        'Alice’s photo is uploaded once. Instagram says it keeps photos up to 1,080 pixels wide: a wider photo is scaled down, and one narrower than 320 pixels is enlarged.',
        'Phones and screens differ, so the servers keep the photo ready in sizes that suit them (lesson 2.2).',
      ],
      scene: {
        show: all,
        dim: ['cdn', 'bob', 'carol'],
        links: wire,
        chips: [
          { id: 'p', at: 'media', text: 'photo · 1080 px', flow: 'media' },
          { id: 'r', at: 'posts', text: 'post #1 · caption', flow: 'request' },
        ],
        animate: [{ chip: 'p', path: ['alice', 'ig', 'resize', 'media'] }, { chip: 'r', path: ['ig', 'posts'] }],
        metrics: { VIEWERS: '0 yet', 'STORED COPIES': 'one photo, several sizes', 'SERVED FROM': '—' },
      },
    },
    {
      title: 'Served from near the viewer',
      badge: 'reported',
      body: [
        'Bob is in another city; Carol is on another continent. Fetching every image from one data centre would be slow.',
        'Meta says it runs hundreds of points of presence around the world. A copy of Alice’s photo is cached at an edge near each viewer, so the second person nearby gets it even faster.',
      ],
      keyIdea: 'Copy the photo close to the people looking at it.',
      scene: {
        show: all,
        dim: ['graph', 'posts', 'resize'],
        links: serve,
        chips: [
          { id: 'b', at: 'bob', text: 'photo', flow: 'media' },
          { id: 'c', at: 'carol', text: 'photo', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['media', 'cdn', 'bob'] }, { chip: 'c', path: ['media', 'cdn', 'carol'] }]],
        metrics: { VIEWERS: '2', 'STORED COPIES': 'store + edge caches', 'SERVED FROM': 'the CDN edge' },
      },
    },
    {
      title: 'Posts, Stories, Reels, messages',
      badge: 'documented',
      body: ['The app has four main kinds of content, and they don’t all last the same time.'],
      table: {
        head: ['Kind', 'Who sees it', 'How long'],
        rows: [
          ['Post', 'followers, or everyone if public', 'until deleted'],
          ['Story', 'the same, or Close Friends', '24 hours, unless in Highlights'],
          ['Reel', 'followers, and possibly strangers', 'until deleted'],
          ['Message', 'the people in the chat', 'until deleted, unless vanishing'],
        ],
      },
      scene: {
        show: all,
        links: [...wire!, ...serve!],
        metrics: { VIEWERS: 'depends on the kind', 'STORED COPIES': '—', 'SERVED FROM': '—' },
      },
    },
    {
      title: 'Public or private',
      badge: 'documented',
      body: [
        'On a public account anyone can see Alice’s posts. On a private account only followers she approves can.',
        'Instagram makes accounts private by default for people under 18. The servers check this on every request, before handing out a single photo.',
      ],
      scene: {
        show: all,
        dim: ['resize', 'posts'],
        links: [...serve!, { from: 'ig', to: 'graph', flow: 'control', dashed: true }],
        focus: [{ id: 'graph', note: 'Is Bob an approved follower?' }],
        metrics: { VIEWERS: 'approved followers', 'STORED COPIES': '—', 'SERVED FROM': 'the CDN edge' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A photo is uploaded once, stored in several sizes, described by a small record, and served to each viewer from a cache nearby.',
        'The rest of the course follows that path: posting, the feed, Stories and Reels, messages, then privacy, your data and scale.',
      ],
      keyIdea: 'Stored once, copied near, pointed to from many feeds.',
      scene: {
        show: all,
        links: [...wire!, ...serve!],
        metrics: { VIEWERS: 'many', 'STORED COPIES': 'one photo, several sizes', 'SERVED FROM': 'nearby edges' },
      },
    },
  ],
}
