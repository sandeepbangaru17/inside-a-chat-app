import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'graph', 'posts', 'feed', 'bob', 'carol', 'star']
const write: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'graph' },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'feed' },
]
const read: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'carol', to: 'ig', flow: 'request', dashed: true },
]

export const fanOut: Lesson = {
  id: '3.1',
  title: 'Fan-out',
  summary: 'One post, hundreds of followers, and a feed that must be ready in a second. The classic design choice behind every follow-based feed.',
  minutes: 8,
  level: 'Intermediate',
  metrics: ['ON POST', 'ON FEED OPEN', 'FAN-OUT'],
  youWillLearn: [
    'Fan-out on read versus fan-out on write',
    'Why very large accounts break the simple design',
    'How a hybrid design combines the two',
  ],
  actors: [
    cast.graph(-2.4, 0.2),
    cast.posts(0, -0.2),
    cast.feed(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6),
    cast.star(-2.4, 6.8),
    cast.carol(1.4, 6.8),
  ],
  steps: [
    {
      title: 'The problem',
      badge: 'model',
      body: [
        'Alice has 300 followers. When any of them opens the app, the post she just shared should be among the candidates for their feed.',
        'Someone has to connect “Alice posted” with “Bob opened the app”. The work can happen when Alice posts, when Bob reads, or a bit of both. That choice is called fan-out.',
      ],
      keyIdea: 'Do the work at write time or at read time.',
      scene: {
        show: all,
        dim: ['star', 'graph', 'posts', 'feed'],
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, ...read!],
        chips: [{ id: 'p', at: 'alice', text: 'new post', flow: 'request' }],
        metrics: { 'ON POST': '?', 'ON FEED OPEN': '?', 'FAN-OUT': 'to decide' },
      },
    },
    {
      title: 'Fan-out on read (pull)',
      badge: 'model',
      body: [
        'The simple way: posting just saves the post. When Bob opens the app, the servers look up everyone he follows and fetch each one’s recent posts.',
        'Posting is cheap. But if Bob follows 500 accounts, every feed open means 500 lookups, and millions of people open the app every minute.',
      ],
      scene: {
        show: all,
        dim: ['star', 'feed', 'carol', 'alice'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'graph' }, { from: 'ig', to: 'posts' }],
        chips: [{ id: 'q', at: 'posts', text: '500 lookups', flow: 'request' }],
        animate: [{ chip: 'q', path: ['bob', 'ig', 'graph', 'ig', 'posts'] }],
        metrics: { 'ON POST': '1 write', 'ON FEED OPEN': 'one lookup per followed account', 'FAN-OUT': 'on read' },
      },
    },
    {
      title: 'Fan-out on write (push)',
      badge: 'model',
      body: [
        'The other way: when Alice posts, the servers look up her 300 followers and add the new post ID to a candidate list kept for each of them.',
        'Posting now costs 300 small writes. But when Bob opens the app, his candidates are already waiting in one list.',
      ],
      scene: {
        show: all,
        dim: ['star'],
        links: write,
        chips: [{ id: 'w', at: 'feed', text: 'post #1 × 300 lists', flow: 'request' }],
        animate: [{ chip: 'w', path: ['alice', 'ig', 'graph', 'ig', 'feed'] }],
        focus: [{ id: 'feed', note: 'One list per follower' }],
        metrics: { 'ON POST': '300 writes', 'ON FEED OPEN': '?', 'FAN-OUT': 'on write' },
      },
    },
    {
      title: 'Reads become cheap',
      badge: 'model',
      body: [
        'Bob and Carol open the app. Each read is one fetch of their own list, no matter how many accounts they follow.',
        'People open feeds far more often than they post, so moving work from reading to writing usually pays off.',
      ],
      keyIdea: 'Reads outnumber writes, so prepare ahead.',
      scene: {
        show: all,
        dim: ['star', 'alice', 'graph', 'posts'],
        links: [...read!, { from: 'ig', to: 'feed' }],
        chips: [
          { id: 'b', at: 'bob', text: 'my list', flow: 'response' },
          { id: 'c', at: 'carol', text: 'my list', flow: 'response' },
        ],
        animate: [[{ chip: 'b', path: ['feed', 'ig', 'bob'] }, { chip: 'c', path: ['feed', 'ig', 'carol'] }]],
        metrics: { 'ON POST': '300 writes', 'ON FEED OPEN': '1 read', 'FAN-OUT': 'on write' },
      },
    },
    {
      title: 'The celebrity problem',
      badge: 'model',
      body: [
        'Now a star with 100 million followers posts. Fan-out on write means 100 million list updates for one post, and stars post often.',
        'Most of those followers won’t open the app before the post is old, so much of that work is wasted, and the updates arrive slowly.',
      ],
      keyIdea: 'Push breaks for huge audiences.',
      scene: {
        show: all,
        dim: ['alice', 'bob', 'carol'],
        links: [{ from: 'star', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'graph' }, { from: 'ig', to: 'feed', flow: 'danger' }],
        chips: [{ id: 's', at: 'feed', text: '× 100,000,000', flow: 'danger' }],
        animate: [{ chip: 's', path: ['star', 'ig', 'feed'] }],
        focus: [{ id: 'feed', note: '100 million writes for one post' }],
        metrics: { 'ON POST': '100 million writes', 'ON FEED OPEN': '1 read', 'FAN-OUT': 'on write: too much' },
      },
    },
    {
      title: 'The hybrid',
      badge: 'model',
      body: ['The usual answer mixes both: push for ordinary accounts, pull for the few very large ones, merged when the feed is read.'],
      table: {
        head: ['Design', 'Posting', 'Opening the feed'],
        rows: [
          ['Pull', 'cheap', 'expensive'],
          ['Push', 'expensive for big accounts', 'cheap'],
          ['Hybrid', 'push, except big accounts', 'one list + a few big accounts'],
        ],
      },
      scene: {
        show: all,
        links: [...write!, { from: 'star', to: 'ig', flow: 'request', dashed: true }, { from: 'bob', to: 'ig', flow: 'request', dashed: true }],
        chips: [{ id: 'm', at: 'bob', text: 'list + star’s posts', flow: 'response' }],
        animate: [{ chip: 'm', path: ['feed', 'ig', 'bob'] }],
        metrics: { 'ON POST': 'push most', 'ON FEED OPEN': 'merge', 'FAN-OUT': 'hybrid' },
      },
    },
    {
      title: 'What Meta publishes',
      badge: 'model',
      body: [
        'Meta hasn’t published how Instagram’s feed fan-out works today, so this lesson is the textbook design, not Instagram’s.',
        'What Meta does say is that the main feed is ranked (lesson 3.2), so whichever way candidates are gathered, they are only the input. In every version the lists hold post IDs, never the photos.',
      ],
      scene: {
        show: all,
        dim: ['star', 'alice', 'carol'],
        links: [{ from: 'ig', to: 'feed' }, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        focus: [{ id: 'feed', note: 'IDs only, then ranked' }],
        metrics: { 'ON POST': '—', 'ON FEED OPEN': '—', 'FAN-OUT': 'not published' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Fan-out on read makes posting cheap and reading expensive; fan-out on write does the opposite. Huge accounts make pure push wasteful, so the usual design is a hybrid. The result is a list of candidate IDs, which ranking then orders.',
      ],
      keyIdea: 'Pay when it’s cheapest: usually at write time.',
      scene: {
        show: all,
        links: [...write!, ...read!],
        metrics: { 'ON POST': 'push for most', 'ON FEED OPEN': 'one list + merge', 'FAN-OUT': 'hybrid' },
      },
    },
  ],
}

