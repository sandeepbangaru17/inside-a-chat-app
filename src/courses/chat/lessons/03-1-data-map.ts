import type { Lesson, Scene, Step } from '../../../engine/types'
import { cast, enc } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'alice_db' },
  { from: 'bob', to: 'bob_db' },
  { from: 'alice', to: 'edge' },
  { from: 'edge', to: 'bob' },
  { from: 'edge', to: 'keys' },
  { from: 'edge', to: 'meta_db' },
  { from: 'edge', to: 'blob' },
  { from: 'edge', to: 'offline_q' },
  { from: 'alice', to: 'backup', dashed: true },
]

const ALL = ['Alice’s phone', 'Servers', 'Bob’s phone', 'Alice’s backup']
const row = (title: string, cells: string[]) => ({ head: ['Where', title], rows: ALL.map((w, i) => [w, cells[i]]) })

/** Build one row-of-the-map step. */
function mapStep(s: Omit<Step, 'scene'> & { scene: Scene }): Step {
  return { ...s, scene: { links, ...s.scene } }
}

export const dataMap: Lesson = {
  id: '3.1',
  title: 'The Data Map',
  summary: 'For each kind of data: is it on the phones, on the servers, or in a backup?',
  minutes: 9,
  level: 'Beginner',
  metrics: ['DATA', 'ON SERVERS', 'READABLE BY SERVER'],
  youWillLearn: [
    'Which data lives only on phones',
    'Which data the service has to keep',
    'Where backups fit in',
  ],
  actors: [
    cast.backup(-2.8, 0.4, { sub: 'Alice’s Drive / iCloud' }),
    cast.keys(-0.95, 0.2),
    cast.meta(0.95, 0.2),
    cast.blob(2.8, 0.4),
    cast.alice(-2.8, 3.4),
    cast.edge(0, 3.1),
    cast.bob(2.8, 3.4),
    cast.aliceDb(-2.8, 5.7),
    cast.queue(0, 6.1),
    cast.bobDb(2.8, 5.7),
  ],
  steps: [
    mapStep({
      title: 'The whole map',
      badge: 'model',
      body: [
        'Every box here can hold data: two phones and their databases, the chat servers with their offline queue, the key directory, the account store, the media store, and Alice’s cloud backup.',
        'Next we take one kind of data at a time and light up where it lives.',
      ],
      keyIdea: '“Where is it, and who can read it?” is the question for every feature.',
      scene: { metrics: { DATA: 'everything', 'ON SERVERS': '—', 'READABLE BY SERVER': '—' } },
    }),
    mapStep({
      title: 'Message text',
      badge: 'documented',
      body: [
        'Messages live in the databases on Alice’s and Bob’s phones. The servers hold a message only until it’s delivered, encrypted, for at most 30 days.',
        'If Alice backs up her chats, the backup has them too.',
      ],
      table: row('Message text', ['yes', 'only until delivered', 'yes', 'if backup is on']),
      scene: {
        focus: [{ id: 'alice_db' }, { id: 'bob_db' }, { id: 'offline_q' }, { id: 'backup' }],
        chips: [
          { id: 'a', at: 'alice_db', text: 'messages', flow: 'request' },
          { id: 'b', at: 'bob_db', text: 'messages', flow: 'request' },
          enc('q', 'offline_q', { text: 'undelivered' }),
          { id: 'k', at: 'backup', text: 'messages', flow: 'request' },
        ],
        metrics: { DATA: 'message text', 'ON SERVERS': 'until delivered', 'READABLE BY SERVER': 'no' },
      },
    }),
    mapStep({
      title: 'Photos, videos and files',
      badge: 'documented',
      body: [
        'Media files are on both phones. To deliver them, an encrypted copy sits in the media store for a limited time. The server can’t open it, because the key travels inside the end-to-end encrypted message.',
        'Backups can include media; videos are optional.',
      ],
      table: row('Media', ['yes', 'encrypted, temporary', 'yes', 'if included']),
      scene: {
        focus: [{ id: 'alice' }, { id: 'bob' }, { id: 'blob' }, { id: 'backup' }],
        chips: [
          { id: 'a', at: 'alice', text: 'photo', flow: 'media' },
          { id: 'b', at: 'bob', text: 'photo', flow: 'media' },
          enc('m', 'blob', { text: 'photo', flow: 'media' }),
          { id: 'k', at: 'backup', text: 'photos', flow: 'media' },
        ],
        metrics: { DATA: 'media', 'ON SERVERS': 'encrypted, temporarily', 'READABLE BY SERVER': 'no' },
      },
    }),
    mapStep({
      title: 'Encryption keys',
      badge: 'documented',
      body: [
        'Private keys exist only on each device and never leave it. Public keys are published in the key directory so others can start sessions.',
        'A restored backup on a new phone still means new keys, which is why contacts see “security code changed”.',
      ],
      keyIdea: 'Private keys never touch a server.',
      table: row('Private keys', ['yes', 'never', 'yes (his own)', 'no']),
      scene: {
        focus: [{ id: 'alice_db' }, { id: 'bob_db' }, { id: 'keys' }],
        chips: [
          { id: 'a', at: 'alice_db', text: 'private keys', flow: 'control' },
          { id: 'b', at: 'bob_db', text: 'private keys', flow: 'control' },
          { id: 'p', at: 'keys', text: 'public keys', flow: 'response' },
        ],
        metrics: { DATA: 'keys', 'ON SERVERS': 'public halves only', 'READABLE BY SERVER': 'public keys only' },
      },
    }),
    mapStep({
      title: 'Phone number and profile',
      badge: 'documented',
      body: [
        'Account data is stored by the service: phone number, profile name, photo and About, plus settings like two-step verification.',
        'Contacts’ phones see the profile, subject to Alice’s privacy settings.',
      ],
      table: row('Account & profile', ['yes', 'yes', 'what he’s allowed to see', '—']),
      scene: {
        focus: [{ id: 'meta_db' }],
        chips: [
          { id: 'n', at: 'meta_db', text: 'number · profile', flow: 'request' },
          { id: 'b', at: 'bob', text: 'Alice’s photo', flow: 'request' },
        ],
        metrics: { DATA: 'account & profile', 'ON SERVERS': 'yes', 'READABLE BY SERVER': 'yes' },
      },
    }),
    mapStep({
      title: 'Who, when, from where: metadata',
      badge: 'documented',
      body: [
        'To work at all, the service sees metadata: who sent a message to whom and when, last seen and online status, IP address, and device and connection information.',
        'It cannot read message content, but metadata alone can reveal a lot.',
      ],
      keyIdea: 'End-to-end encryption hides content, not the envelope.',
      table: row('Metadata', ['—', 'yes', '—', '—']),
      scene: {
        focus: [{ id: 'edge', note: 'Alice → Bob, 18:02, from 203.0.113.7' }, { id: 'meta_db' }],
        chips: [{ id: 'm', at: 'meta_db', text: 'last seen · IP · device', flow: 'control' }],
        metrics: { DATA: 'metadata', 'ON SERVERS': 'yes', 'READABLE BY SERVER': 'yes' },
      },
    }),
    mapStep({
      title: 'Group membership',
      badge: 'documented',
      body: [
        'The service stores which groups exist and who is in them, so it can deliver group messages to every member. Members’ phones know the member list too.',
        'Group messages themselves are end-to-end encrypted.',
      ],
      table: row('Group membership', ['yes', 'yes', 'yes', '—']),
      scene: {
        focus: [{ id: 'meta_db' }, { id: 'alice' }, { id: 'bob' }],
        chips: [
          { id: 'g', at: 'meta_db', text: 'Family: Alice, Bob, +3', flow: 'request' },
          { id: 'a', at: 'alice_db', text: 'members list', flow: 'request' },
          { id: 'b', at: 'bob_db', text: 'members list', flow: 'request' },
        ],
        metrics: { DATA: 'groups', 'ON SERVERS': 'yes', 'READABLE BY SERVER': 'membership, not messages' },
      },
    }),
    mapStep({
      title: 'Starred, archived, muted',
      badge: 'documented',
      body: [
        'Personal settings like starred messages and muted or pinned chats live on Alice’s phone. To keep her linked devices in step, they are synced as encrypted “app state” that the server stores but can’t read.',
      ],
      table: row('Personal chat settings', ['yes', 'encrypted sync only', '—', 'not documented']),
      scene: {
        focus: [{ id: 'alice_db' }, { id: 'edge' }],
        chips: [
          { id: 'a', at: 'alice_db', text: '★ · archived · muted', flow: 'control' },
          enc('s', 'edge', { text: 'app state', flow: 'control' }),
        ],
        metrics: { DATA: 'app state', 'ON SERVERS': 'encrypted', 'READABLE BY SERVER': 'no' },
      },
    }),
    mapStep({
      title: 'Recap: the data map',
      badge: 'documented',
      body: ['Content lives on phones (and your backup). Servers keep what they need to route and display: account, groups, public keys and metadata, plus encrypted things in transit.'],
      table: {
        head: ['Data', 'Phones', 'Servers', 'Backup'],
        rows: [
          ['Messages', 'yes', 'until delivered', 'if on'],
          ['Media', 'yes', 'encrypted, temp.', 'if included'],
          ['Private keys', 'yes', 'never', 'no'],
          ['Public keys', 'yes', 'yes', '—'],
          ['Profile', 'partly', 'yes', '—'],
          ['Metadata', '—', 'yes', '—'],
          ['Groups', 'yes', 'yes', '—'],
          ['App state', 'yes', 'encrypted', 'not documented'],
        ],
      },
      keyIdea: 'Servers keep the envelope; phones keep the letter.',
      scene: { metrics: { DATA: 'everything', 'ON SERVERS': 'envelopes & accounts', 'READABLE BY SERVER': 'metadata, not content' } },
    }),
  ],
}
