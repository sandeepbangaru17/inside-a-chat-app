import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

const oldPhone = { id: 'old', kind: 'phone' as const, label: 'Old phone', sub: 'Alice', ...at(-3, 0.5) }
const newPhone = cast.alice(-3, 3.6, { label: 'New phone', sub: 'Alice' })
const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'bob', dashed: true },
]
const all = ['old', 'backup', 'alice', 'edge', 'bob', 'offline_q']

export const newPhoneRestore: Lesson = {
  id: '10.2',
  title: 'New Phone, Restore & Transfer',
  summary: 'Moving to a new phone means re-verifying your number, bringing your history over, and getting new keys.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['STAGE', 'HISTORY', 'KEYS'],
  youWillLearn: [
    'How to bring your chats to a new phone',
    'Why contacts see “security code changed”',
    'What happens to messages sent while you switch',
  ],
  actors: [oldPhone, cast.backup(0, 0.4, { sub: 'Alice’s Drive / iCloud' }), newPhone, cast.edge(0, 3.4), cast.bob(3, 3.6), cast.queue(0, 6.4)],
  steps: [
    {
      title: 'Verify the number again',
      badge: 'documented',
      body: [
        'Alice installs the app on her new phone and enters her number. A six-digit code arrives by SMS or call to prove she has that number (lesson 1.2). If she set up two-step verification, she also needs her PIN.',
      ],
      scene: {
        show: all,
        links: [links![0]],
        dim: ['old', 'backup', 'bob', 'offline_q'],
        chips: [{ id: 'c', at: 'alice', text: 'code: 418 027', flow: 'control' }],
        animate: [{ chip: 'c', path: ['edge', 'alice'] }],
        metrics: { STAGE: 'verifying', HISTORY: 'empty', KEYS: 'new' },
      },
    },
    {
      title: 'Restore from a cloud backup',
      badge: 'documented',
      body: [
        'If Alice backed up to Google Drive or iCloud with the same number, the app offers to restore it. For an end-to-end encrypted backup, she enters her password or 64-digit key first (lesson 10.1).',
      ],
      scene: {
        show: all,
        links: [{ from: 'backup', to: 'alice', dashed: true }],
        dim: ['old', 'bob', 'offline_q'],
        focus: [{ id: 'alice', note: 'enter backup password' }],
        chips: [{ id: 'b', at: 'alice', text: 'chats restored', flow: 'request', morphFrom: '▒▒▒▒▒' }],
        animate: [{ chip: 'b', path: ['backup', 'alice'] }],
        metrics: { STAGE: 'restoring', HISTORY: 'from backup', KEYS: 'new' },
      },
    },
    {
      title: 'Or transfer phone to phone',
      badge: 'documented',
      body: [
        'Alice can skip the cloud. With both phones side by side on Wi-Fi, the old phone scans a QR code on the new one, and history moves directly between them. The help pages say the service can’t see the data transferred.',
        'Moving from Android to iPhone works too; then the iPhone scans the Android’s code.',
      ],
      keyIdea: 'Direct transfer never touches the cloud.',
      scene: {
        show: all,
        links: [{ from: 'old', to: 'alice', flow: 'media', dashed: true }],
        dim: ['backup', 'bob', 'offline_q'],
        chips: [enc('h', 'alice', { text: 'chat history', flow: 'media' })],
        animate: [{ chip: 'h', path: ['old', 'alice'] }],
        metrics: { STAGE: 'transferring', HISTORY: 'from old phone', KEYS: 'new' },
      },
    },
    {
      title: 'New phone, new keys',
      badge: 'documented',
      body: [
        'History moves, but private keys don’t. The new phone generates its own keys and registers them in the key directory.',
        'If Bob has security notifications on, he sees that Alice’s security code changed. That’s expected when someone switches phones.',
      ],
      keyIdea: 'Restoring history doesn’t restore keys.',
      scene: {
        show: all,
        links,
        dim: ['old', 'backup', 'offline_q'],
        chips: [{ id: 'k', at: 'bob', text: 'new identity key', flow: 'control' }],
        animate: [{ chip: 'k', path: ['alice', 'edge', 'bob'] }],
        bubbles: { bob: { text: 'Alice’s security code changed', muted: true } },
        metrics: { STAGE: 'done', HISTORY: 'restored', KEYS: 'new, announced' },
      },
    },
    {
      title: 'Messages sent while switching',
      badge: 'documented',
      body: [
        'Messages Bob sends while Alice has no active phone wait encrypted in the offline queue, for up to 30 days. Once the new phone is registered, they’re delivered to it.',
      ],
      scene: {
        show: all,
        links: [...links!, { from: 'edge', to: 'offline_q' }],
        dim: ['old', 'backup'],
        chips: [enc('m', 'alice', { text: 'Bob: welcome back!' })],
        animate: [{ chip: 'm', path: ['bob', 'edge', 'offline_q'] }, { chip: 'm', path: ['offline_q', 'edge', 'alice'] }],
        metrics: { STAGE: 'catching up', HISTORY: 'restored', KEYS: 'new' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Your number moves by verification, your history by backup or transfer, and your keys don’t move at all: the new phone makes fresh ones.'],
      table: {
        head: ['What', 'How it moves'],
        rows: [
          ['Phone number', 're-verify by SMS or call'],
          ['Chat history', 'cloud backup or direct transfer'],
          ['Private keys', 'never; new ones made'],
          ['Waiting messages', 'offline queue, ≤ 30 days'],
        ],
      },
      keyIdea: 'History can move; keys are always new.',
      scene: {
        show: all,
        links: [...links!, { from: 'backup', to: 'alice', dashed: true }, { from: 'old', to: 'alice', dashed: true }],
        metrics: { STAGE: 'switched', HISTORY: 'brought over', KEYS: 'new' },
      },
    },
  ],
}
