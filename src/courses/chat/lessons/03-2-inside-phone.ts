import type { Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'alice_db' },
  { from: 'alice', to: 'media' },
]
const base = ['alice', 'alice_db', 'media']

export const insidePhone: Lesson = {
  id: '3.2',
  title: 'Inside the Phone',
  summary: 'Your phone is the source of truth: a local database of chats plus a folder of media files.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['CHATS', 'MEDIA', 'IF PHONE IS LOST'],
  youWillLearn: [
    'What the app stores on your phone',
    'How clearing and deleting chats change it',
    'Why a backup matters before you uninstall',
  ],
  actors: [
    cast.alice(-2.4, 3.2),
    { id: 'alice_db', kind: 'database', label: 'Chat database', sub: 'messages · receipts · chats', ...at(0.6, 1.2) },
    { id: 'media', kind: 'blob', label: 'Media folder', sub: 'photos · videos · docs', glyph: 'image', ...at(0.6, 5.2) },
    cast.backup(2.9, 3.2, { sub: 'Alice’s Drive / iCloud' }),
  ],
  steps: [
    {
      title: 'A database on the phone',
      badge: 'model',
      body: [
        'The app keeps your chats, messages, receipts and settings on the phone. WhatsApp doesn’t document the storage format, so this “chat database” is our model.',
        'Opening a chat, scrolling back years or searching all read from this local database, with no server involved.',
      ],
      keyIdea: 'Your chat history is a file on your phone.',
      scene: {
        show: base,
        links,
        focus: [{ id: 'alice_db' }],
        chips: [
          { id: 'c', at: 'alice_db', text: 'chats: 84', flow: 'request' },
          { id: 'm', at: 'alice_db', text: 'messages: 52,310', flow: 'request' },
        ],
        metrics: { CHATS: 'local database', MEDIA: '—', 'IF PHONE IS LOST': '—' },
      },
    },
    {
      title: 'Media files live separately',
      badge: 'documented',
      body: [
        'Photos, videos, voice notes and documents are stored as files in the app’s media storage. The database rows point at those files.',
        'Depending on settings, received photos may also appear in the phone’s gallery.',
      ],
      scene: {
        show: base,
        links,
        focus: [{ id: 'media' }],
        chips: [
          { id: 'm', at: 'alice_db', text: 'messages: 52,310', flow: 'request' },
          { id: 'f', at: 'media', text: 'IMG_2041.jpg …', flow: 'media' },
        ],
        metrics: { CHATS: 'local database', MEDIA: '3.4 GB of files', 'IF PHONE IS LOST': '—' },
      },
    },
    {
      title: 'Protected at rest',
      badge: 'model',
      body: [
        'The database and media sit inside the app’s private storage, protected by the phone’s own security: the lock screen and device encryption.',
        'If someone unlocks your phone, they can read your chats. End-to-end encryption protects messages in transit, not a phone in the wrong hands.',
      ],
      keyIdea: 'A strong phone lock protects your chat history.',
      scene: {
        show: base,
        links,
        focus: [{ id: 'alice', note: 'Lock screen + device encryption' }],
        chips: [
          { id: 'm', at: 'alice_db', text: 'messages: 52,310', flow: 'request' },
          { id: 'f', at: 'media', text: 'IMG_2041.jpg …', flow: 'media' },
        ],
        metrics: { CHATS: 'local database', MEDIA: '3.4 GB of files', 'IF PHONE IS LOST': 'protected by the lock' },
      },
    },
    {
      title: 'Clearing and deleting chats',
      badge: 'documented',
      body: [
        'Clear chat removes a conversation’s messages from the database. Delete chat removes the conversation too. Both act only on this phone (see lesson 5.6).',
      ],
      scene: {
        show: base,
        links,
        chips: [
          { id: 'm', at: 'alice_db', text: 'messages: 52,310', flow: 'request' },
          { id: 'x', at: 'alice_db', text: 'chat: Bob (cleared)', flow: 'danger', erased: true },
        ],
        animate: [{ chip: 'x', path: ['alice', 'alice_db'] }],
        metrics: { CHATS: '1 chat cleared', MEDIA: '3.4 GB of files', 'IF PHONE IS LOST': 'protected by the lock' },
      },
    },
    {
      title: 'Managing storage',
      badge: 'documented',
      body: [
        'The app’s Manage storage screen shows how much space WhatsApp uses and lets you review large files (over 5 MB) and each chat’s media. Deleting items frees space, though the Help Center notes they might still be saved on the device.',
      ],
      scene: {
        show: base,
        links,
        focus: [{ id: 'media', note: 'Largest: videos > 5 MB' }],
        chips: [
          { id: 'f', at: 'media', text: 'IMG_2041.jpg …', flow: 'media' },
          { id: 'v', at: 'media', text: 'VID_0912.mp4 · 210 MB', flow: 'danger', erased: true },
        ],
        metrics: { CHATS: 'local database', MEDIA: '3.2 GB of files', 'IF PHONE IS LOST': 'protected by the lock' },
      },
    },
    {
      title: 'Uninstall without a backup = gone',
      badge: 'documented',
      body: [
        'Because the servers don’t keep delivered messages, the phone is the only copy of Alice’s history. Uninstalling the app or losing the phone without a backup loses it.',
        'A chat backup to her Google Drive or iCloud is what lets her restore it (Module 10).',
      ],
      keyIdea: 'No backup, no history.',
      scene: {
        show: [...base, 'backup'],
        links: [...links!, { from: 'alice', to: 'backup', flow: 'request', dashed: true }],
        chips: [
          { id: 'm', at: 'alice_db', text: 'messages: 52,310', flow: 'request' },
          { id: 'k', at: 'backup', text: 'last backup: 02:00', flow: 'request' },
        ],
        animate: [{ chip: 'k', path: ['alice', 'backup'] }],
        metrics: { CHATS: 'local database', MEDIA: '3.2 GB of files', 'IF PHONE IS LOST': 'restore from backup' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'The phone holds a database of chats plus a folder of media. It is the source of truth for your history; the servers are not. Protect it with a lock, and back it up if you want to keep it.',
      ],
      keyIdea: 'Your phone is the source of truth.',
      scene: {
        show: [...base, 'backup'],
        links: [...links!, { from: 'alice', to: 'backup', dashed: true }],
        chips: [
          { id: 'm', at: 'alice_db', text: 'messages: 52,310', flow: 'request' },
          { id: 'f', at: 'media', text: 'IMG_2041.jpg …', flow: 'media' },
          { id: 'k', at: 'backup', text: 'last backup: 02:00', flow: 'request' },
        ],
        metrics: { CHATS: 'on the phone', MEDIA: 'on the phone', 'IF PHONE IS LOST': 'only a backup helps' },
      },
    },
  ],
}
