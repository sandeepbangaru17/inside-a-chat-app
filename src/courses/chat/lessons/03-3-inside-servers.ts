import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'bob', dashed: true },
  { from: 'edge', to: 'sessions' },
  { from: 'edge', to: 'keys' },
  { from: 'edge', to: 'meta_db' },
  { from: 'edge', to: 'blob' },
  { from: 'edge', to: 'offline_q' },
  { from: 'edge', to: 'logs' },
]
const all = ['alice', 'edge', 'bob', 'sessions', 'keys', 'meta_db', 'blob', 'offline_q', 'logs']

export const insideServers: Lesson = {
  id: '3.3',
  title: 'Inside the Servers',
  summary: 'A tour of the server side: the services that route, queue and look things up, and what each one can see.',
  minutes: 8,
  level: 'Intermediate',
  metrics: ['SERVICE', 'HOLDS', 'SEES CONTENT'],
  youWillLearn: [
    'The main jobs the servers do',
    'What each service stores, and for how long',
    'Which parts are documented and which are a model',
  ],
  actors: [
    cast.sessions(-2.8, 0.3),
    cast.keys(-0.95, 0.1),
    cast.meta(0.95, 0.1),
    cast.blob(2.8, 0.3, { sub: 'encrypted blobs + CDN' }),
    cast.alice(-2.9, 3.4),
    cast.edge(0, 3.1),
    cast.bob(2.9, 3.4),
    cast.queue(-1.2, 6.1),
    { id: 'logs', kind: 'database', label: 'Logs & safety', sub: 'metadata · reports', glyph: 'shield', small: true, ...at(1.4, 6.1) },
  ],
  steps: [
    {
      title: 'The edge: millions of open connections',
      badge: 'reported',
      body: [
        'Every phone keeps one long-lived, encrypted connection to a chat server (lesson 1.3). In a 2012 blog post, WhatsApp said its servers ran Erlang on FreeBSD and held over 2 million connections on one machine. Today’s setup isn’t public.',
        'Everything else on this map sits behind the edge.',
      ],
      keyIdea: 'The edge holds connections; other services hold state.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'edge' }],
        chips: [
          { id: 'a', at: 'alice', text: 'connected', flow: 'control' },
          { id: 'b', at: 'bob', text: 'connected', flow: 'control' },
        ],
        metrics: { SERVICE: 'chat servers', HOLDS: 'open connections', 'SEES CONTENT': 'no (E2E)' },
      },
    },
    {
      title: 'Session registry: where is Bob?',
      badge: 'model',
      body: [
        'With many chat servers, the one Alice is connected to must find the one holding Bob’s connection. Think of it as a registry mapping each device to its current server.',
        'The real mechanism isn’t public; this is the general idea.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'sessions' }],
        chips: [
          { id: 'q', at: 'sessions', text: 'Bob’s phone → server 17?', flow: 'control' },
          { id: 'r', at: 'edge', text: 'server 17', flow: 'response' },
        ],
        animate: [{ chip: 'q', path: ['edge', 'sessions'] }, { chip: 'r', path: ['sessions', 'edge'] }],
        metrics: { SERVICE: 'session registry', HOLDS: 'device → server', 'SEES CONTENT': 'no' },
      },
    },
    {
      title: 'Offline queue',
      badge: 'documented',
      body: [
        'If Bob is offline, his encrypted messages wait in a queue. They’re deleted once delivered, or after 30 days if he never comes back online.',
      ],
      keyIdea: 'The queue is a waiting room, not an archive.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'offline_q' }],
        chips: [enc('m', 'offline_q', { text: 'for Bob' })],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'offline_q'] }],
        metrics: { SERVICE: 'offline queue', HOLDS: 'undelivered messages', 'SEES CONTENT': 'no (encrypted)' },
      },
    },
    {
      title: 'Account store',
      badge: 'documented',
      body: [
        'The account store keeps what the service needs to run your account: phone number, profile name and photo, About, group memberships and privacy settings.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'meta_db' }],
        chips: [
          { id: 'n', at: 'meta_db', text: 'number · profile', flow: 'request' },
          { id: 'g', at: 'meta_db', text: 'groups · settings', flow: 'request' },
        ],
        metrics: { SERVICE: 'account store', HOLDS: 'account & groups', 'SEES CONTENT': 'not messages' },
      },
    },
    {
      title: 'Key directory',
      badge: 'documented',
      body: [
        'Each device uploads its public identity key, a signed prekey and a batch of one-time prekeys. Anyone starting a session fetches a bundle from here (Module 11).',
        'Only public keys are stored. The private halves never leave the phone.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'keys' }],
        chips: [
          { id: 'u', at: 'keys', text: 'Bob: identity · prekeys', flow: 'response' },
          { id: 'f', at: 'alice', text: 'Bob’s key bundle', flow: 'response' },
        ],
        animate: [{ chip: 'f', path: ['keys', 'edge', 'alice'] }],
        metrics: { SERVICE: 'key directory', HOLDS: 'public keys', 'SEES CONTENT': 'no' },
      },
    },
    {
      title: 'Media store',
      badge: 'documented',
      body: [
        'Photos, videos and files are uploaded encrypted, as opaque blobs, and kept for a limited time so recipients can download them. The key travels separately inside the end-to-end encrypted message (Module 04).',
        'Serving them from caches close to users, a CDN, is our model of how downloads are kept fast.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'blob' }],
        chips: [enc('p', 'blob', { text: 'photo', flow: 'media' })],
        animate: [{ chip: 'p', path: ['alice', 'edge', 'blob'] }],
        metrics: { SERVICE: 'media store', HOLDS: 'encrypted blobs', 'SEES CONTENT': 'no' },
      },
    },
    {
      title: 'Logs and safety signals',
      badge: 'documented',
      body: [
        'Like any service, it keeps logs: metadata such as connection times, IP addresses and device info.',
        'When someone reports a chat, WhatsApp receives up to five of the last messages the reported person sent them, for review. Content reaches the company this way only because a participant chose to share it.',
      ],
      keyIdea: 'Reports are how content reaches the service: sent by a participant.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'logs' }],
        chips: [
          { id: 'l', at: 'logs', text: 'login 18:02 · IP', flow: 'control' },
          { id: 'r', at: 'logs', text: 'report: up to 5 msgs', flow: 'danger' },
        ],
        animate: [{ chip: 'r', path: ['bob', 'edge', 'logs'] }],
        metrics: { SERVICE: 'logs & safety', HOLDS: 'metadata · reports', 'SEES CONTENT': 'only reported messages' },
      },
    },
    {
      title: 'Recap: the server side',
      badge: 'documented',
      body: ['Each service has a narrow job. None of them holds the keys to read your messages.'],
      table: {
        head: ['Service', 'Holds', 'Sees content?'],
        rows: [
          ['Chat servers', 'connections', 'no'],
          ['Session registry', 'device → server', 'no'],
          ['Offline queue', 'undelivered, ≤ 30 days', 'no'],
          ['Account store', 'account, groups', 'no'],
          ['Key directory', 'public keys', 'no'],
          ['Media store', 'encrypted blobs', 'no'],
          ['Logs & safety', 'metadata, reports', 'reported only'],
        ],
      },
      keyIdea: 'Many services, none with the keys.',
      scene: {
        show: all,
        links,
        metrics: { SERVICE: 'all of them', HOLDS: 'routing & accounts', 'SEES CONTENT': 'only what’s reported' },
      },
    },
  ],
}
