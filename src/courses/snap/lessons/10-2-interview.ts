import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const A = (id: string, kind: ActorDef['kind'], label: string, sub: string, col: number, row: number, glyph?: ActorDef['glyph']): ActorDef => ({ id, kind, label, sub, glyph, ...at(col, row) })

const api = A('api', 'server', 'API servers', 'send · inbox · opened · stories', 0, 3)
const obj = A('obj', 'blob', 'Object storage', 'photos and videos', 0, 0)
const meta = A('meta', 'database', 'Snap metadata', 'one row per recipient', -2.4, 0.6, 'clock')
const sweeper = A('sweeper', 'server', 'Expiry sweeper', 'deletes what timed out', -2.6, 6.4, 'clock')
const edge = A('edge', 'cloud', 'CDN', 'Stories near viewers', 2.2, 7.8)

const all = ['alice', 'api', 'bob', 'obj', 'meta', 'friends', 'push', 'sweeper', 'story', 'edge']
const wires: Scene['links'] = [
  { from: 'alice', to: 'api' },
  { from: 'api', to: 'bob' },
  { from: 'api', to: 'obj' },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'friends' },
  { from: 'api', to: 'push' },
  { from: 'sweeper', to: 'meta' },
  { from: 'api', to: 'story' },
  { from: 'story', to: 'edge' },
]

export const interview: Lesson = {
  id: '10.2',
  title: 'Design It in an Interview',
  summary: 'The classic question, “design a disappearing-photo app”, answered step by step with everything from this course.',
  minutes: 14,
  level: 'Advanced',
  metrics: ['PART', 'KEY CHOICE', 'WHY'],
  youWillLearn: [
    'How to structure a system design answer',
    'Where deletion fits into the design from the start',
    'How to handle the failure cases interviewers ask about',
  ],
  actors: [
    cast.alice(-3.8, 3.2),
    api,
    cast.bob(3.8, 3.2),
    obj,
    meta,
    cast.friends(2.4, 0.6),
    cast.push(3.8, 5.6),
    sweeper,
    cast.story(0, 6.6),
    edge,
  ],
  steps: [
    {
      title: 'Requirements first',
      badge: 'model',
      body: [
        'Start by agreeing what to build. Functional: send photo and video snaps to friends, chat, post Stories, show sent/opened status. Deletion: remove from the servers once opened by all; expire unopened snaps after a fixed time (31 days in the real app); Stories after 24 hours.',
        'Non-functional: fast delivery, high availability, and privacy by default.',
      ],
      keyIdea: 'Deletion is a requirement, not a cleanup job.',
      scene: {
        show: ['alice', 'api', 'bob'],
        links: [{ from: 'alice', to: 'api', dashed: true }, { from: 'api', to: 'bob', dashed: true }],
        metrics: { PART: 'requirements', 'KEY CHOICE': 'delete by default', WHY: 'it shapes every box' },
      },
    },
    {
      title: 'Back-of-envelope numbers',
      badge: 'model',
      body: [
        'Pick round assumptions and say them out loud. Suppose 400 million daily users each send 10 snaps of about 1 MB.',
        'That is 4 billion snaps a day: about 46,000 a second, perhaps 100,000 at peak, and 4 PB of uploads, most of it deleted within a day. (The real figure is about 5.5 billion a day; lesson 10.1.)',
      ],
      table: {
        head: ['Quantity', 'Estimate'],
        rows: [
          ['Snaps per day', '400 M × 10 = 4 B'],
          ['Per second', '≈ 46 k (peak ≈ 100 k)'],
          ['Upload per day', '4 B × 1 MB = 4 PB'],
        ],
      },
      scene: {
        show: ['alice', 'api', 'bob', 'obj'],
        links: [{ from: 'alice', to: 'api', dashed: true }, { from: 'api', to: 'obj', flow: 'media', dashed: true }],
        metrics: { PART: 'numbers', 'KEY CHOICE': 'write-heavy, short-lived', WHY: 'storage churns daily' },
      },
    },
    {
      title: 'The API',
      badge: 'model',
      body: [
        'Five calls cover the core: send a snap, fetch my inbox, mark a snap opened, post a Story, fetch friends’ Stories.',
        'Each is small and does one thing, which keeps the servers simple and easy to scale behind a load balancer.',
      ],
      table: {
        head: ['Call', 'Does'],
        rows: [
          ['POST /snaps', 'create a snap for recipients'],
          ['GET /inbox', 'list waiting snaps'],
          ['POST /snaps/:id/opened', 'record a view'],
          ['POST /stories', 'post a Story'],
          ['GET /stories', 'friends’ Stories'],
        ],
      },
      scene: {
        show: ['alice', 'api', 'bob'],
        links: [{ from: 'alice', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'bob', flow: 'request', dashed: true }],
        focus: [{ id: 'api', note: 'Stateless, many copies' }],
        metrics: { PART: 'API', 'KEY CHOICE': 'small, stateless calls', WHY: 'scale by adding servers' },
      },
    },
    {
      title: 'Media takes its own path',
      badge: 'model',
      body: [
        'Don’t push 1 MB photos through the API servers. The app asks for a short-lived upload link, sends the photo straight to object storage, then calls POST /snaps with just a pointer.',
        'Object storage is cheap, huge and durable, and it can expire files by rule.',
      ],
      keyIdea: 'Heavy bytes to storage, light pointers through the API.',
      scene: {
        show: ['alice', 'api', 'bob', 'obj'],
        links: [{ from: 'alice', to: 'obj', flow: 'media', dashed: true }, { from: 'alice', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'obj' }],
        chips: [
          { id: 'p', at: 'obj', text: 'photo', flow: 'media' },
          { id: 'm', at: 'api', text: 'snap → obj/81', flow: 'request' },
        ],
        animate: [{ chip: 'p', path: ['alice', 'obj'] }, { chip: 'm', path: ['alice', 'api'] }],
        metrics: { PART: 'media', 'KEY CHOICE': 'direct upload + pointer', WHY: 'API stays light' },
      },
    },
    {
      title: 'One row per recipient',
      badge: 'model',
      body: [
        'Store a metadata row for each recipient: snap id, sender, recipient, media pointer, status, expiry time. A group snap to 5 people is 5 rows.',
        'Partition by recipient, so “fetch my inbox” reads one partition. A key-value or wide-column store fits this well.',
      ],
      table: {
        head: ['to', 'snap', 'status', 'expires'],
        rows: [
          ['bob', '81', 'delivered', '+31 d'],
          ['carol', '81', 'sent', '+31 d'],
        ],
      },
      scene: {
        show: ['alice', 'api', 'bob', 'obj', 'meta'],
        links: [{ from: 'alice', to: 'api', dashed: true }, { from: 'api', to: 'meta', flow: 'request', dashed: true }, { from: 'api', to: 'obj' }],
        chips: [{ id: 'r', at: 'meta', text: '81 · bob · delivered', flow: 'request' }],
        animate: [{ chip: 'r', path: ['api', 'meta'] }],
        metrics: { PART: 'metadata', 'KEY CHOICE': 'row per recipient', WHY: 'status and expiry per person' },
      },
    },
    {
      title: 'Friend check on every send',
      badge: 'model',
      body: [
        'Before writing rows, check the friend graph: may Alice send to each recipient? The same graph decides who may fetch her Stories.',
        'The check runs on every send and every Story fetch, so cache the graph close to the API servers and keep it consistent when someone blocks or unfriends.',
      ],
      scene: {
        show: ['alice', 'api', 'bob', 'obj', 'meta', 'friends'],
        links: [{ from: 'alice', to: 'api', dashed: true }, { from: 'api', to: 'friends', flow: 'control', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'obj' }],
        chips: [{ id: 'f', at: 'api', text: 'alice → bob ✓', flow: 'control' }],
        animate: [{ chip: 'f', path: ['api', 'friends', 'api'] }],
        metrics: { PART: 'friend graph', 'KEY CHOICE': 'check, then cache', WHY: 'it is on every request' },
      },
    },
    {
      title: 'Push, then fetch',
      badge: 'model',
      body: [
        'Wake Bob’s phone with a push notification that carries no photo, just “you have a snap”. His app then calls GET /inbox and downloads the media from storage or a CDN.',
        'Keeping content out of push means it never passes through Apple’s or Google’s systems.',
      ],
      scene: {
        show: ['alice', 'api', 'bob', 'obj', 'meta', 'friends', 'push'],
        links: [{ from: 'api', to: 'push' }, { from: 'push', to: 'bob', flow: 'control', dashed: true }, { from: 'api', to: 'bob', flow: 'request', dashed: true }, { from: 'api', to: 'obj' }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'w', at: 'bob', text: 'new snap', flow: 'control' }],
        animate: [{ chip: 'w', path: ['api', 'push', 'bob'] }],
        metrics: { PART: 'delivery', 'KEY CHOICE': 'push a nudge, pull the content', WHY: 'nothing private in push' },
      },
    },
    {
      title: 'Deleting on open, and a sweeper',
      badge: 'model',
      body: [
        'When the last recipient opens a snap, delete its media and rows. That is the happy path.',
        'For everything else, an expiry sweeper scans for rows past their expiry and deletes them, and the storage bucket has a lifecycle rule as a final net. Deletes must be idempotent: safe to run twice.',
      ],
      keyIdea: 'Delete on open; expire the rest; make every delete safe to retry.',
      scene: {
        show: ['alice', 'api', 'bob', 'obj', 'meta', 'friends', 'push', 'sweeper'],
        links: [...wires!.filter((l) => l.to !== 'story' && l.to !== 'edge'), { from: 'sweeper', to: 'obj', flow: 'danger', dashed: true }],
        chips: [
          { id: 'x', at: 'obj', text: 'photo 81', flow: 'danger', erased: true },
          { id: 'y', at: 'meta', text: 'rows past expiry', flow: 'danger', erased: true },
        ],
        focus: [{ id: 'sweeper', note: 'Runs on a schedule' }],
        metrics: { PART: 'deletion', 'KEY CHOICE': 'on open + TTL sweeper', WHY: 'nothing outlives its expiry' },
      },
    },
    {
      title: 'Stories: write once, read many',
      badge: 'model',
      body: [
        'A Story is one upload with a 24-hour expiry, read by many friends. Store it once, put popular ones on a CDN, and check the audience rule each time someone fetches it.',
        'Record views as tiny rows so the poster can see who watched.',
      ],
      scene: {
        show: all,
        links: [{ from: 'alice', to: 'api', dashed: true }, { from: 'api', to: 'story', flow: 'media', dashed: true }, { from: 'story', to: 'edge', flow: 'media', dashed: true }, { from: 'api', to: 'friends' }],
        chips: [{ id: 's', at: 'edge', text: 'Story · 24 h', flow: 'media' }],
        animate: [{ chip: 's', path: ['alice', 'api', 'story', 'edge'] }],
        metrics: { PART: 'Stories', 'KEY CHOICE': 'fan-out on read + CDN', WHY: 'one writer, many readers' },
      },
    },
    {
      title: 'When things go wrong',
      badge: 'model',
      body: [
        'Interviewers will ask: what if a delete fails halfway? Retry it; deletes are idempotent, and the sweeper catches anything left. What if the “opened” receipt is lost? The phone retries until acknowledged.',
        'What if a data centre fails? Replicate metadata across regions. A snap may be delivered twice; the inbox removes duplicates by snap id.',
      ],
      scene: {
        show: all,
        links: wires,
        focus: [{ id: 'sweeper', note: 'Safety net for missed deletes' }],
        metrics: { PART: 'failures', 'KEY CHOICE': 'retries + idempotency', WHY: 'at-least-once is normal' },
      },
    },
    {
      title: 'Privacy by design',
      badge: 'model',
      body: [
        'Bake privacy into the design rather than bolting it on: short expiry times on everything private, nothing private in push, encryption in transit, and logs that keep as little as possible for as short as possible.',
        'Say clearly what is kept on purpose (Memories, saved chats) and what isn’t.',
      ],
      keyIdea: 'The best-protected data is data you no longer have.',
      scene: {
        show: all,
        links: wires,
        focus: [{ id: 'meta', note: 'Every row has an expiry' }],
        metrics: { PART: 'privacy', 'KEY CHOICE': 'minimise and expire', WHY: 'less kept, less to leak' },
      },
    },
    {
      title: 'Recap: the whole diagram',
      badge: 'model',
      body: [
        'Phones upload media to object storage and send pointers to stateless API servers. Metadata rows per recipient track status and expiry; the friend graph gates every send and Story view; push nudges, phones pull.',
        'Deletion happens on open, with a sweeper and storage rules behind it. Stories are written once and served from a CDN.',
      ],
      keyIdea: 'Design the deletion path as carefully as the delivery path.',
      scene: {
        show: all,
        links: wires,
        metrics: { PART: 'everything', 'KEY CHOICE': 'pointers, rows, expiry', WHY: 'fast, scalable, forgetful' },
      },
    },
  ],
}
