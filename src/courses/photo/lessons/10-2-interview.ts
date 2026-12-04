import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['graph', 'posts', 'media', 'alice', 'ig', 'rank', 'bob', 'feed', 'story', 'cdn']
const upload: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'media', flow: 'media', dashed: true },
]
const read: Scene['links'] = [
  { from: 'bob', to: 'rank', flow: 'request', dashed: true },
  { from: 'rank', to: 'ig', flow: 'control', dashed: true },
  { from: 'ig', to: 'feed' },
  { from: 'ig', to: 'graph' },
]
const serve: Scene['links'] = [
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
]

export const interview: Lesson = {
  id: '10.2',
  title: 'Design It in an Interview',
  summary: '“Design a photo-sharing app” in twelve steps: the questions to ask, the boxes to draw, and the trade-offs worth saying out loud.',
  minutes: 12,
  level: 'Advanced',
  metrics: ['PART', 'KEY CHOICE', 'WHY'],
  youWillLearn: [
    'How to structure a system design answer',
    'Which trade-offs matter most for a photo app',
    'Where privacy and deletion fit into the design',
  ],
  actors: [
    cast.graph(-2.6, 0.2),
    cast.posts(0, -0.2),
    cast.media(2.6, 0.2),
    cast.alice(-3.8, 3.3),
    cast.ig(-1.3, 3.3, { label: 'API servers', sub: 'stateless' }),
    cast.rank(1.3, 3.2, { label: 'Feed service', sub: 'gather · rank' }),
    cast.bob(3.8, 3.3),
    cast.feed(-2.6, 6.6),
    cast.story(0, 6.8),
    cast.cdn(2.6, 6.6),
  ],
  steps: [
    {
      title: '1 · What must it do?',
      badge: 'model',
      body: [
        'Start by agreeing on scope. Users can post photos and videos with captions, follow other users, see a feed of posts from people they follow, like and comment, and post Stories that expire after 24 hours.',
        'Say what you’re leaving out: messaging, Reels recommendations, ads. Interviewers want to see you choose.',
      ],
      keyIdea: 'Scope first, boxes second.',
      scene: {
        show: all,
        dim: ['graph', 'posts', 'media', 'rank', 'feed', 'story', 'cdn'],
        links: [],
        metrics: { PART: 'requirements', 'KEY CHOICE': 'post · follow · feed · Stories', WHY: 'agree on scope' },
      },
    },
    {
      title: '2 · How must it behave?',
      badge: 'model',
      body: ['Then the qualities that drive the design:'],
      table: {
        head: ['Quality', 'Target'],
        rows: [
          ['Reads vs writes', 'hundreds of reads per write'],
          ['Feed latency', 'well under a second'],
          ['Availability', 'feeds keep working if parts fail'],
          ['Consistency', 'a new post can take seconds to appear'],
          ['Privacy', 'private, blocked and expired content never leaks'],
        ],
      },
      scene: {
        show: all,
        dim: ['feed', 'story'],
        links: [],
        metrics: { PART: 'non-functional', 'KEY CHOICE': 'read-heavy, eventually consistent', WHY: 'shapes every box' },
      },
    },
    {
      title: '3 · Estimate',
      badge: 'model',
      body: [
        'Do the napkin maths from lesson 10.1 aloud: 2 billion daily users, hundreds of thousands of feed reads a second, about a thousand uploads a second, tens of terabytes of new photos a day, and around a terabit a second of images going out.',
        'The point isn’t precision. It’s showing that reads dominate and images dominate bandwidth.',
      ],
      scene: {
        show: all,
        links: [...upload!, ...serve!],
        metrics: { PART: 'estimates', 'KEY CHOICE': '≈ 400 reads per write', WHY: 'justifies caching and CDN' },
      },
    },
    {
      title: '4 · The API',
      badge: 'model',
      body: ['A handful of calls covers the scope:'],
      table: {
        head: ['Call', 'Does'],
        rows: [
          ['POST /media', 'upload a photo, get a media ID'],
          ['POST /posts', 'create a post: media IDs, caption'],
          ['GET /feed?cursor=', 'next page of the ranked feed'],
          ['POST /follow/{user}', 'follow, or request if private'],
          ['POST /posts/{id}/like', 'like a post'],
        ],
      },
      scene: {
        show: all,
        dim: ['graph', 'posts', 'media', 'feed', 'story', 'cdn', 'rank'],
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, { from: 'bob', to: 'rank', flow: 'request', dashed: true }],
        metrics: { PART: 'API', 'KEY CHOICE': 'cursor paging', WHY: 'feeds are endless' },
      },
    },
    {
      title: '5 · The data model',
      badge: 'model',
      body: [
        'Users and follows go in a social graph. Posts are small records keyed by a time-sortable ID (lesson 7.2) and sharded by author. Likes and comments are records keyed by post. Photos and videos go in a file store, never in a database row.',
        'Mention the shard key: sharding by author keeps a user’s posts together.',
      ],
      scene: {
        show: all,
        dim: ['alice', 'bob', 'rank', 'feed', 'story', 'cdn'],
        links: [{ from: 'ig', to: 'graph' }, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'media', flow: 'media', dashed: true }],
        focus: [{ id: 'posts', note: 'Sharded by author' }],
        metrics: { PART: 'data model', 'KEY CHOICE': 'records apart from files', WHY: 'different sizes, different stores' },
      },
    },
    {
      title: '6 · The upload path',
      badge: 'model',
      body: [
        'Alice uploads the file first and gets a media ID, then creates the post. The servers resize it into several sizes in the background and write the post record.',
        'Splitting upload from post means a slow upload can be retried without creating duplicate posts.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'rank', 'feed', 'story', 'cdn', 'graph'],
        links: upload,
        chips: [{ id: 'u', at: 'media', text: 'photo → sizes', flow: 'media' }],
        animate: [{ chip: 'u', path: ['alice', 'ig', 'media'] }],
        metrics: { PART: 'upload', 'KEY CHOICE': 'media first, then post', WHY: 'safe retries' },
      },
    },
    {
      title: '7 · Fan-out',
      badge: 'model',
      body: [
        'When a post is created, push its ID into each follower’s candidate list, except for accounts with huge followings, whose posts are pulled at read time and merged (lesson 3.1).',
        'Name the celebrity problem before the interviewer does.',
      ],
      keyIdea: 'Hybrid fan-out: push most, pull the giants.',
      scene: {
        show: all,
        dim: ['bob', 'rank', 'story', 'cdn', 'media'],
        links: [{ from: 'ig', to: 'graph' }, { from: 'ig', to: 'feed' }, { from: 'ig', to: 'posts' }],
        chips: [{ id: 'f', at: 'feed', text: 'post ID → followers', flow: 'request' }],
        animate: [{ chip: 'f', path: ['posts', 'ig', 'feed'] }],
        metrics: { PART: 'fan-out', 'KEY CHOICE': 'hybrid push/pull', WHY: 'cheap reads, bounded writes' },
      },
    },
    {
      title: '8 · Ranking',
      badge: 'model',
      body: [
        'The feed service reads Bob’s candidate list, adds the big accounts’ recent posts and suggestions, scores each with predictions like “will Bob like or comment?”, and returns a page of post IDs with image links.',
        'Mention that ranking models are trained offline on activity data and served online.',
      ],
      scene: {
        show: all,
        dim: ['alice', 'story', 'cdn', 'media'],
        links: read,
        chips: [{ id: 'r', at: 'bob', text: 'ranked page', flow: 'response' }],
        animate: [{ chip: 'r', path: ['feed', 'ig', 'rank', 'bob'] }],
        metrics: { PART: 'ranking', 'KEY CHOICE': 'gather, score, page', WHY: 'more candidates than screen' },
      },
    },
    {
      title: '9 · Serving images',
      badge: 'model',
      body: [
        'The feed page carries links, not pictures. Bob’s phone fetches the size it needs from a nearby CDN edge, which pulls from the file store only on a miss.',
        'Add caches in front of the post and graph databases for hot records. Most reads never reach a database.',
      ],
      keyIdea: 'Links in the feed; pictures from the edge.',
      scene: {
        show: all,
        dim: ['alice', 'graph', 'feed', 'story', 'rank'],
        links: serve,
        chips: [{ id: 'i', at: 'bob', text: 'photo · right size', flow: 'media' }],
        animate: [{ chip: 'i', path: ['media', 'cdn', 'bob'] }],
        metrics: { PART: 'serving', 'KEY CHOICE': 'CDN + caches', WHY: 'bandwidth and latency' },
      },
    },
    {
      title: '10 · Stories',
      badge: 'model',
      body: [
        'Stories are posts with an expiry time. Store them with “expires at”, filter expired ones on every read, and let a background job move them to the owner’s archive later.',
        'Each view writes a viewer record, so Stories are more write-heavy than posts.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'feed', 'rank', 'posts'],
        links: [{ from: 'alice', to: 'ig', flow: 'media', dashed: true }, { from: 'ig', to: 'story' }, { from: 'bob', to: 'ig', flow: 'request', dashed: true }],
        chips: [{ id: 's', at: 'story', text: 'expires 09:00', flow: 'media' }],
        animate: [{ chip: 's', path: ['alice', 'ig', 'story'] }],
        metrics: { PART: 'Stories', 'KEY CHOICE': 'expiry checked on read', WHY: 'no timer needed' },
      },
    },
    {
      title: '11 · Privacy and deletion',
      badge: 'model',
      body: [
        'Every read checks the graph: private accounts, blocks, Close Friends. Checks happen on read, so a change takes effect on the next request.',
        'Deletion is a soft delete first (a restore window), then a background job that erases records and files from every shard and store. CDN copies expire. Say clearly what you can’t delete: screenshots.',
      ],
      keyIdea: 'Check on read; delete in stages.',
      scene: {
        show: all,
        dim: ['feed', 'rank', 'story'],
        links: [{ from: 'ig', to: 'graph', flow: 'control', dashed: true }, { from: 'ig', to: 'posts', flow: 'danger' }, { from: 'ig', to: 'media', flow: 'danger', dashed: true }, { from: 'media', to: 'cdn', dashed: true }],
        chips: [{ id: 'd', at: 'media', text: 'erase all sizes', flow: 'danger', erased: true }],
        focus: [{ id: 'graph', note: 'Checked on every read' }],
        metrics: { PART: 'privacy + deletion', 'KEY CHOICE': 'read-time checks, staged delete', WHY: 'correct and recoverable' },
      },
    },
    {
      title: '12 · Recap',
      badge: 'model',
      body: [
        'Scope, qualities, estimates, API, data model; then the upload path, hybrid fan-out, ranking, CDN and caches, Stories by expiry, and privacy checked on every read with staged deletion.',
        'End by naming what you’d watch in production: feed latency, cache hit rate, fan-out lag and deletion backlog.',
      ],
      keyIdea: 'Write once, read many, check every time.',
      scene: {
        show: all,
        links: [...upload!, ...read!, ...serve!, { from: 'ig', to: 'story' }],
        metrics: { PART: 'the whole system', 'KEY CHOICE': 'reads are the product', WHY: 'that’s the scale' },
      },
    },
  ],
}
