import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc } from './cast'

const actors = [
  cast.sessions(-2.8, 0.2),
  cast.keys(-0.95, 0),
  cast.meta(0.95, 0),
  cast.blob(2.8, 0.2),
  cast.alice(-3.2, 3.3),
  cast.edge(0, 3.1),
  cast.bob(3.2, 3.3),
  cast.queue(-1.3, 6.3),
  cast.push(1.2, 6.4),
  cast.carol(3.5, 6.2),
]
const core = ['sessions', 'keys', 'meta_db', 'blob', 'alice', 'edge', 'bob', 'offline_q', 'push']
const all = [...core, 'carol']
const back: Scene['links'] = ['sessions', 'keys', 'meta_db', 'blob', 'offline_q', 'push'].map((to) => ({ from: 'edge', to }))
const a2e = { from: 'alice', to: 'edge', dashed: true }
const e2b = { from: 'edge', to: 'bob', dashed: true }
const e2c = { from: 'edge', to: 'carol', dashed: true }
const map: Scene['links'] = [a2e, e2b, ...back!]

export const interview: Lesson = {
  id: '12.3',
  title: 'Design It in an Interview',
  summary: 'Put the whole course together: a 45-minute system-design answer for a WhatsApp-style messenger.',
  minutes: 12,
  level: 'Advanced',
  metrics: ['PHASE', 'FOCUS', 'SAY OUT LOUD'],
  youWillLearn: [
    'How to scope requirements and pick an API',
    'How to walk through the main flows on one diagram',
    'Which trade-offs to call out',
  ],
  actors,
  steps: [
    {
      title: 'Functional requirements',
      badge: 'model',
      body: ['Start by agreeing on scope. A good first list for a messaging app:'],
      table: {
        head: ['Feature', 'In scope'],
        rows: [
          ['1:1 messages', 'yes'],
          ['Groups (≤ 1,000)', 'yes'],
          ['Photos, video, files', 'yes'],
          ['Sent / delivered / read', 'yes'],
          ['Online, last seen', 'yes'],
          ['Offline delivery', 'yes'],
          ['End-to-end encryption', 'yes'],
        ],
      },
      keyIdea: 'Agree on scope before drawing boxes.',
      scene: {
        show: ['alice', 'edge', 'bob'],
        links: [a2e, e2b],
        metrics: { PHASE: 'requirements', FOCUS: 'features', 'SAY OUT LOUD': '“What’s in scope?”' },
      },
    },
    {
      title: 'Non-functional requirements',
      badge: 'model',
      body: ['Then the qualities that drive the design. These decide most of the architecture.'],
      table: {
        head: ['Quality', 'Target'],
        rows: [
          ['Latency', 'sub-second when both online'],
          ['Availability', 'very high; reconnects are normal'],
          ['Durability', 'never lose an accepted message'],
          ['Ordering', 'per chat'],
          ['Privacy', 'server can’t read content'],
          ['Scale', 'billions of users (12.1)'],
        ],
      },
      scene: {
        show: ['alice', 'edge', 'bob'],
        links: [a2e, e2b],
        metrics: { PHASE: 'requirements', FOCUS: 'qualities', 'SAY OUT LOUD': '“Durable until delivered.”' },
      },
    },
    {
      title: 'API over a persistent connection',
      badge: 'model',
      body: [
        'Clients keep one long-lived, encrypted connection, so the server can push messages instantly. Every message has a client-generated ID so retries can be de-duplicated.',
      ],
      table: {
        head: ['Call', 'Purpose'],
        rows: [
          ['connect(token)', 'open the session'],
          ['send(msgId, to, ciphertext)', 'submit a message'],
          ['ack(msgId)', 'server stored it / device got it'],
          ['receipt(msgId, read)', 'delivered / read'],
          ['presence(online)', 'typing, online'],
        ],
      },
      scene: {
        show: ['alice', 'edge', 'bob'],
        links: [a2e, e2b],
        chips: [enc('m', 'edge', { text: 'send(id=42)' }), { id: 'k', at: 'alice', text: 'ack(42)', flow: 'response' }],
        animate: [{ chip: 'm', path: ['alice', 'edge'] }, { chip: 'k', path: ['edge', 'alice'] }],
        metrics: { PHASE: 'API', FOCUS: 'connection & IDs', 'SAY OUT LOUD': '“Idempotent sends.”' },
      },
    },
    {
      title: 'Data model',
      badge: 'model',
      body: ['Keep server-side state small. Message history lives on the phones.'],
      table: {
        head: ['Store', 'Holds'],
        rows: [
          ['Accounts', 'user, devices, profile'],
          ['Key directory', 'public keys per device'],
          ['Groups', 'members, admins'],
          ['Offline queue', 'undelivered ciphertext'],
          ['Media store', 'encrypted blobs, TTL'],
          ['Session registry', 'device → edge server'],
        ],
      },
      scene: {
        show: core,
        links: back,
        dim: ['alice', 'bob', 'push'],
        metrics: { PHASE: 'data model', FOCUS: 'what the server keeps', 'SAY OUT LOUD': '“Phones hold history.”' },
      },
    },
    {
      title: 'The high-level diagram',
      badge: 'model',
      body: [
        'Draw it once and keep coming back to it: phones, a fleet of edge servers, and behind them the registry, key directory, account store, media store, offline queue and push.',
      ],
      keyIdea: 'One diagram, many flows.',
      scene: {
        show: core,
        links: map,
        metrics: { PHASE: 'high-level design', FOCUS: 'components', 'SAY OUT LOUD': '“Edge plus stateful services.”' },
      },
    },
    {
      title: 'Flow 1: Bob is online',
      badge: 'model',
      body: [
        'Alice’s phone encrypts and sends. The edge acks, looks up Bob’s server in the registry, and pushes the message down his connection. Bob’s phone sends a delivery receipt back.',
      ],
      scene: {
        show: core,
        links: map,
        focus: [{ id: 'sessions', note: 'Bob → edge 17' }],
        chips: [enc('m', 'bob', { text: 'msg' }), { id: 'r', at: 'alice', text: 'delivered', flow: 'response' }],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'bob'] }, { chip: 'r', path: ['bob', 'edge', 'alice'] }],
        bubbles: { alice: { text: 'Hi Bob', ticks: 'delivered' } },
        metrics: { PHASE: 'flows', FOCUS: 'online delivery', 'SAY OUT LOUD': '“Ack, route, deliver.”' },
      },
    },
    {
      title: 'Flow 2: Bob is offline',
      badge: 'model',
      body: [
        'No live connection, so the edge stores the ciphertext in the offline queue and asks the push service to wake Bob’s phone. When he reconnects, the queue drains and each message is deleted once acked.',
      ],
      scene: {
        show: core,
        links: map,
        dim: ['bob'],
        chips: [enc('m', 'offline_q', { text: 'for Bob' }), { id: 'p', at: 'push', text: 'wake Bob', flow: 'control' }],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'offline_q'] }, { chip: 'p', path: ['edge', 'push'] }],
        metrics: { PHASE: 'flows', FOCUS: 'store and forward', 'SAY OUT LOUD': '“Delete after ack.”' },
      },
    },
    {
      title: 'Flow 3: group fan-out',
      badge: 'model',
      body: [
        'For groups, the sender encrypts once with a Sender Key and the server copies the ciphertext to each member, using the stored member list. Large groups are why fan-out belongs on the server.',
      ],
      scene: {
        show: all,
        links: [...map!, e2c],
        chips: [enc('m', 'bob', { text: 'group msg' }), enc('m1', 'carol', { text: 'group msg' })],
        animate: [
          { chip: 'm', path: ['alice', 'edge'] },
          [
            { chip: 'm', path: ['edge', 'bob'] },
            { chip: 'm1', path: ['edge', 'carol'] },
          ],
        ],
        metrics: { PHASE: 'flows', FOCUS: 'groups', 'SAY OUT LOUD': '“Encrypt once, fan out.”' },
      },
    },
    {
      title: 'Flow 4: media',
      badge: 'model',
      body: [
        'Media takes a separate path: encrypt with a one-time key, upload the blob, then send the key and pointer in a normal message. The chat path stays fast and small.',
      ],
      scene: {
        show: core,
        links: map,
        chips: [enc('p', 'blob', { text: 'photo', flow: 'media' }), enc('k', 'bob', { text: 'key · pointer' })],
        animate: [{ chip: 'p', path: ['alice', 'edge', 'blob'] }, { chip: 'k', path: ['alice', 'edge', 'bob'] }],
        metrics: { PHASE: 'flows', FOCUS: 'media', 'SAY OUT LOUD': '“Blob and key travel separately.”' },
      },
    },
    {
      title: 'Scaling and failures',
      badge: 'model',
      body: [
        'Scale edges horizontally behind load balancers, shard state by user ID, and replicate the queue. When an edge dies, clients reconnect and resend unacked messages; message IDs make that safe.',
      ],
      table: {
        head: ['Risk', 'Answer'],
        rows: [
          ['Edge crash', 'reconnect + resend unacked'],
          ['Duplicates', 'client message IDs'],
          ['Hot shard', 're-shard / split'],
          ['Reconnect storm', 'backoff + jitter'],
        ],
      },
      scene: {
        show: core,
        links: map,
        focus: [{ id: 'edge', note: 'many, stateless-ish' }, { id: 'offline_q', note: 'replicated' }],
        metrics: { PHASE: 'deep dive', FOCUS: 'reliability', 'SAY OUT LOUD': '“Design for failure.”' },
      },
    },
    {
      title: 'Trade-offs to call out',
      badge: 'model',
      body: [
        'The big choice is store-and-forward versus server-side history. This design keeps history on phones: better privacy and less storage, at the cost of harder multi-device sync and restores.',
      ],
      table: {
        head: ['', 'Store & forward', 'Server history'],
        rows: [
          ['Server storage', 'small', 'huge'],
          ['Privacy', 'strong (E2E)', 'weaker'],
          ['New device', 'needs transfer', 'instant'],
          ['Search', 'on device', 'server-side'],
        ],
      },
      keyIdea: 'Name the trade-off and why you chose it.',
      scene: {
        show: core,
        links: map,
        focus: [{ id: 'alice', note: 'history lives here' }],
        metrics: { PHASE: 'trade-offs', FOCUS: 'storage model', 'SAY OUT LOUD': '“Privacy over convenience.”' },
      },
    },
    {
      title: 'Recap: the full system',
      badge: 'model',
      body: [
        'Persistent connections to an edge fleet; a registry to route; a queue for offline delivery; push to wake; a key directory for E2E; a media store for blobs; group fan-out on the server. Every lesson in this course is one path through this picture.',
      ],
      keyIdea: 'Every feature is a path through the same map.',
      scene: {
        show: all,
        links: [...map!, e2c],
        chips: [enc('m', 'bob', { text: 'msg' }), enc('p', 'blob', { text: 'photo', flow: 'media' }), enc('q', 'offline_q', { text: 'queued' })],
        metrics: { PHASE: 'recap', FOCUS: 'whole system', 'SAY OUT LOUD': '“Any questions?”' },
      },
    },
  ],
}
