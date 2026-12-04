import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['bob', 'ig', 'graph', 'feed', 'rank', 'posts', 'cdn', 'media']
const ask: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'graph' },
  { from: 'ig', to: 'feed' },
  { from: 'ig', to: 'rank', flow: 'control', dashed: true },
  { from: 'ig', to: 'posts' },
]
const images: Scene['links'] = [
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
]

export const openingTheApp: Lesson = {
  id: '1.3',
  title: 'Opening the App',
  summary: 'Bob opens the app and a feed appears in about a second. Here is what was asked for, and from where.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['REQUEST', 'ANSWER', 'IMAGES FROM'],
  youWillLearn: [
    'Why the feed answer is a list, not a pile of photos',
    'Where the ordering comes from',
    'Why images load from a different place than the list',
  ],
  actors: [
    cast.graph(-2.4, 0),
    cast.feed(-0.2, -0.2),
    cast.rank(2.2, 0.2),
    cast.bob(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.posts(2.6, 3.4),
    cast.cdn(-1.6, 6.8),
    cast.media(1.2, 6.8),
  ],
  steps: [
    {
      title: 'Bob asks for his feed',
      badge: 'model',
      body: [
        'Bob opens the app. Before he sees anything new, his phone sends one request to Instagram’s servers: “give me my feed”.',
        'While it waits, the app can show what it cached last time, so the screen is never empty.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'feed', 'rank', 'posts', 'cdn', 'media'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }],
        chips: [{ id: 'q', at: 'ig', text: 'GET my feed', flow: 'request' }],
        animate: [{ chip: 'q', path: ['bob', 'ig'] }],
        metrics: { REQUEST: 'my feed', ANSWER: '—', 'IMAGES FROM': 'the phone’s cache' },
      },
    },
    {
      title: 'Gathering candidates',
      badge: 'model',
      body: [
        'The servers look up whom Bob follows in the social graph and gather recent posts from those accounts: the candidates for his feed.',
        'How those candidates are collected for millions of people at once is the fan-out problem in lesson 3.1.',
      ],
      scene: {
        show: all,
        dim: ['cdn', 'media', 'rank'],
        links: ask,
        chips: [{ id: 'c', at: 'feed', text: 'recent posts', flow: 'request' }],
        animate: [{ chip: 'c', path: ['graph', 'ig', 'feed'] }],
        focus: [{ id: 'feed', note: 'Recent posts from accounts Bob follows' }],
        metrics: { REQUEST: 'my feed', ANSWER: 'candidates', 'IMAGES FROM': '—' },
      },
    },
    {
      title: 'Putting them in order',
      badge: 'documented',
      body: [
        'Instagram says each part of the app, such as Feed, Stories, Explore and Reels, uses its own ranking. For Feed it names thousands of signals about Bob’s activity, each post and its author.',
        'The result is an ordered list: what Bob is most likely to care about goes first. Lesson 3.2 opens up that ranking.',
      ],
      keyIdea: 'Gather, then rank.',
      scene: {
        show: all,
        dim: ['cdn', 'media'],
        links: ask,
        chips: [{ id: 'o', at: 'rank', text: 'ordered list', flow: 'control' }],
        animate: [{ chip: 'o', path: ['feed', 'ig', 'rank'] }],
        focus: [{ id: 'rank', note: 'Most likely to interest Bob first' }],
        metrics: { REQUEST: 'my feed', ANSWER: 'ranked list', 'IMAGES FROM': '—' },
      },
    },
    {
      title: 'The answer is a list, not photos',
      badge: 'model',
      body: [
        'The reply to Bob’s phone is small: for each post, its ID, author, caption, like count and a link to each image size.',
        'Sending the photos themselves through the same servers would make this reply huge and slow, so it sends addresses instead.',
      ],
      keyIdea: 'Text and pointers first; pictures separately.',
      scene: {
        show: all,
        dim: ['cdn', 'media', 'graph', 'feed'],
        links: [...ask!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'l', at: 'bob', text: 'post IDs + image links', flow: 'response' }],
        animate: [{ chip: 'l', path: ['posts', 'ig', 'bob'] }],
        metrics: { REQUEST: 'my feed', ANSWER: 'list with links', 'IMAGES FROM': '—' },
      },
    },
    {
      title: 'Images come from the edge',
      badge: 'reported',
      body: [
        'Bob’s phone follows each image link to a CDN edge nearby. Meta has described Facebook’s photo caching in layers: the device’s own cache, then an edge cache, then an origin cache, and only then the storage behind it.',
        'Most requests stop at the first layer that has the photo. The app also fetches a little ahead as Bob scrolls.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'feed', 'rank', 'posts'],
        links: images,
        chips: [{ id: 'i', at: 'bob', text: 'photo · right size', flow: 'media' }],
        animate: [{ chip: 'i', path: ['media', 'cdn', 'bob'] }],
        focus: [{ id: 'cdn', note: 'Cached near Bob' }],
        metrics: { REQUEST: 'image links', ANSWER: 'photos', 'IMAGES FROM': 'the nearest cache' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Opening the app is two journeys. The feed request goes to the servers, which gather candidates, rank them and return a list of links. The images come separately, from the nearest cache that has them.',
      ],
      keyIdea: 'One request for the list, many for the pictures.',
      scene: {
        show: all,
        links: [...ask!, ...images!],
        metrics: { REQUEST: 'feed + images', ANSWER: 'ranked list', 'IMAGES FROM': 'nearby caches' },
      },
    },
  ],
}
