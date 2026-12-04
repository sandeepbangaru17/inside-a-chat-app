import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

const vault = { id: 'vault', kind: 'vault' as const, label: 'Backup key vault', sub: 'hardware security modules', ...at(2.7, 5.6) }
const toCloud = { from: 'alice', to: 'backup', flow: 'request' as const, dashed: true }
const toVault = { from: 'alice', to: 'vault', flow: 'control' as const, dashed: true }
const base: Scene['links'] = [{ from: 'alice', to: 'alice_db' }, toCloud]
const all = ['backup', 'alice', 'alice_db', 'vault']

export const chatBackup: Lesson = {
  id: '10.1',
  title: 'Chat Backup',
  summary: 'Backups go to your Google account or iCloud, or to the app’s own cloud storage where offered. With end-to-end encrypted backup, only you hold the key.',
  minutes: 9,
  level: 'Intermediate',
  metrics: ['BACKUP', 'ENCRYPTION', 'WHO CAN READ'],
  youWillLearn: [
    'Where your chat backup is stored',
    'How end-to-end encrypted backup protects it',
    'What backups mean for deleted messages',
  ],
  actors: [cast.backup(2.7, 1.2, { sub: 'Google Drive / iCloud' }), cast.alice(-2.7, 3.4), cast.aliceDb(-2.7, 5.8), vault],
  steps: [
    {
      title: 'Packing up the chat database',
      badge: 'documented',
      body: [
        'A backup starts on Alice’s phone: her chat database (lesson 3.2) and, optionally, media are packaged into a backup.',
      ],
      scene: {
        show: all,
        links: [{ from: 'alice', to: 'alice_db' }],
        dim: ['backup', 'vault'],
        chips: [{ id: 'b', at: 'alice', text: 'backup: chats + photos', flow: 'request' }],
        animate: [{ chip: 'b', path: ['alice_db', 'alice'] }],
        metrics: { BACKUP: 'being made', ENCRYPTION: '—', 'WHO CAN READ': '—' },
      },
    },
    {
      title: 'Uploaded to your own cloud',
      badge: 'documented',
      body: [
        'The backup goes to Alice’s own cloud storage: Google Drive on Android or iCloud on iPhone. It counts against her storage there.',
        'The app is also testing its own cloud storage, where backups are always end-to-end encrypted. It isn’t available to everyone yet.',
      ],
      keyIdea: 'Your backup lives in your cloud account.',
      scene: {
        show: all,
        links: base,
        dim: ['vault'],
        chips: [{ id: 'b', at: 'backup', text: 'backup: chats + photos', flow: 'request' }],
        animate: [{ chip: 'b', path: ['alice', 'backup'] }],
        metrics: { BACKUP: 'in Alice’s cloud', ENCRYPTION: '—', 'WHO CAN READ': '—' },
      },
    },
    {
      title: 'Without end-to-end encryption',
      badge: 'documented',
      body: [
        'By default, a backup in Google Drive or iCloud is not protected by the app’s end-to-end encryption. It relies on the cloud provider’s own security.',
      ],
      scene: {
        show: all,
        links: base,
        dim: ['vault'],
        focus: [{ id: 'backup', note: 'protected by the cloud provider' }],
        chips: [{ id: 'b', at: 'backup', text: 'backup: chats + photos', flow: 'danger' }],
        metrics: { BACKUP: 'in Alice’s cloud', ENCRYPTION: 'cloud provider only', 'WHO CAN READ': 'depends on the provider' },
      },
    },
    {
      title: 'End-to-end encrypted backup',
      badge: 'documented',
      body: [
        'Alice turns on end-to-end encrypted backup. Her phone generates a random 64-digit encryption key and encrypts the backup with it before uploading.',
        'Now Google or Apple stores only ciphertext.',
      ],
      keyIdea: 'Encrypt before upload: the cloud gets ciphertext.',
      scene: {
        show: all,
        links: base,
        dim: ['vault'],
        chips: [
          { id: 'k', at: 'alice', text: '64-digit key', flow: 'control' },
          enc('b', 'backup', { text: 'backup', morphFrom: 'backup: chats + photos' }),
        ],
        animate: [{ chip: 'b', path: ['alice', 'backup'] }],
        metrics: { BACKUP: 'in Alice’s cloud', ENCRYPTION: 'end-to-end', 'WHO CAN READ': 'only the key holder' },
      },
    },
    {
      title: 'Protecting the key',
      badge: 'documented',
      body: [
        'Alice can save the 64-digit key herself. Or she can set a password, and the key is stored in a vault of hardware security modules that releases it only for the right password. Passkeys are offered too.',
        'The vault limits wrong guesses, then locks the key for good.',
      ],
      table: {
        head: ['Option', 'Alice needs'],
        rows: [
          ['64-digit key', 'to keep the key safe'],
          ['Password + vault', 'to remember the password'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, toVault],
        focus: [{ id: 'vault', note: 'limited password attempts' }],
        chips: [enc('b', 'backup', { text: 'backup' }), enc('k', 'vault', { text: '64-digit key', flow: 'control' })],
        animate: [{ chip: 'k', path: ['alice', 'vault'] }],
        metrics: { BACKUP: 'in Alice’s cloud', ENCRYPTION: 'end-to-end', 'WHO CAN READ': 'password or key holder' },
      },
    },
    {
      title: 'Schedule and size',
      badge: 'documented',
      body: [
        'Backups can run daily, weekly or monthly, or only when Alice taps Back up. She can choose whether to include videos, which are often the largest part.',
      ],
      scene: {
        show: all,
        links: base,
        dim: ['vault'],
        focus: [{ id: 'alice', note: 'daily · videos off' }],
        chips: [enc('b', 'backup', { text: 'backup 02:00' })],
        animate: [{ chip: 'b', path: ['alice', 'backup'] }],
        metrics: { BACKUP: 'daily', ENCRYPTION: 'end-to-end', 'WHO CAN READ': 'only Alice' },
      },
    },
    {
      title: 'Backups and deleted messages',
      badge: 'model',
      body: [
        'A backup is a snapshot. If Alice deletes a message after last night’s backup, that backup still contains it until the next backup replaces it.',
        'Deleting from the phone doesn’t reach into a backup that already exists.',
      ],
      keyIdea: 'A backup is a snapshot until the next one replaces it.',
      scene: {
        show: all,
        links: base,
        dim: ['vault'],
        chips: [
          { id: 'd', at: 'alice_db', text: 'msg deleted 09:00', flow: 'danger', erased: true },
          enc('b', 'backup', { text: 'backup 02:00 (has it)' }),
        ],
        metrics: { BACKUP: 'last night', ENCRYPTION: 'end-to-end', 'WHO CAN READ': 'only Alice' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['The backup is Alice’s copy, in Alice’s cloud. End-to-end encrypted backup makes it unreadable to anyone without her password or key.'],
      table: {
        head: ['', 'Standard backup', 'E2E backup'],
        rows: [
          ['Stored in', 'Drive / iCloud', 'Drive / iCloud'],
          ['Encrypted by', 'cloud provider', 'Alice’s key'],
          ['Unlock with', 'cloud account', 'password, passkey or 64-digit key'],
          ['Forget the key', '—', 'backup lost'],
        ],
      },
      keyIdea: 'Lose the password and key, and an E2E backup is gone for good.',
      scene: {
        show: all,
        links: [...base!, toVault],
        chips: [enc('b', 'backup', { text: 'backup' }), enc('k', 'vault', { text: 'key', flow: 'control' })],
        metrics: { BACKUP: 'your cloud', ENCRYPTION: 'optional E2E', 'WHO CAN READ': 'you decide' },
      },
    },
  ],
}
