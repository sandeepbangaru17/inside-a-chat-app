import type { Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const thief = { id: 'thief', kind: 'phone' as const, label: 'Attacker’s phone', sub: 'swapped SIM', tone: 'secondary' as const, ...at(2.9, 3.4) }
const laptop = { id: 'alice_web', kind: 'laptop' as const, label: 'New linked device', ...at(2.9, 0.4) }
const account = cast.meta(0, 0.3, { label: 'Account', sub: 'number · PIN · email' })
const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'meta_db' },
]
const all = ['meta_db', 'alice', 'edge', 'thief']

export const accountProtection: Lesson = {
  id: '11.3',
  title: 'Account Protection',
  summary: 'Your phone number is your login, so the threats are about someone else registering it. Here’s what stops them.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['ATTACK', 'DEFENCE', 'RESULT'],
  youWillLearn: [
    'Why an SMS code alone isn’t enough',
    'How the two-step PIN, email and passkeys help',
    'How abuse is detected without reading messages',
  ],
  actors: [account, cast.alice(-2.9, 3.4), cast.edge(0, 3.2), thief, laptop],
  steps: [
    {
      title: 'The SIM-swap risk',
      badge: 'documented',
      body: [
        'Registration proves you control a phone number with an SMS or call code (lesson 1.2). If an attacker tricks a mobile carrier into moving Alice’s number to their SIM, they receive that code.',
        'Even then, they don’t get her chat history: it lives on her phone, and new keys mean contacts see a security code change.',
      ],
      scene: {
        show: all,
        links: [...links!, { from: 'edge', to: 'thief', flow: 'danger', dashed: true }],
        chips: [{ id: 'c', at: 'thief', text: 'SMS code: 418 027', flow: 'danger' }],
        animate: [{ chip: 'c', path: ['edge', 'thief'] }],
        metrics: { ATTACK: 'SIM swap', DEFENCE: 'SMS code only', RESULT: 'account at risk' },
      },
    },
    {
      title: 'Two-step verification PIN',
      badge: 'documented',
      body: [
        'With two-step verification on, re-registering the number also needs Alice’s PIN (which the app is upgrading to a password). The SMS code alone is no longer enough.',
        'The app asks Alice for her PIN now and then so she doesn’t forget it.',
      ],
      keyIdea: 'Something you have (the number) + something you know (the PIN).',
      scene: {
        show: all,
        links: [...links!, { from: 'edge', to: 'thief', flow: 'danger', dashed: true }],
        focus: [{ id: 'meta_db', note: 'PIN required' }],
        chips: [{ id: 'x', at: 'edge', text: 'code ✓ · PIN ✗', flow: 'danger', erased: true }],
        animate: [{ chip: 'x', path: ['thief', 'edge'] }],
        metrics: { ATTACK: 'SIM swap', DEFENCE: 'PIN / password', RESULT: 'blocked' },
      },
    },
    {
      title: 'Email and passkeys',
      badge: 'documented',
      body: [
        'Alice can add an email address to her account to help verify it and recover access, for example if SMS doesn’t arrive.',
        'She can also set up a passkey, so logging back in uses her device’s fingerprint, face or screen lock instead of a code.',
      ],
      scene: {
        show: all,
        links,
        dim: ['thief'],
        chips: [
          { id: 'e', at: 'meta_db', text: 'email added', flow: 'control' },
          { id: 'p', at: 'meta_db', text: 'passkey', flow: 'control' },
        ],
        animate: [{ chip: 'e', path: ['alice', 'edge', 'meta_db'] }, { chip: 'p', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { ATTACK: '—', DEFENCE: 'email + passkey', RESULT: 'easier recovery' },
      },
    },
    {
      title: 'Linked-device alerts',
      badge: 'documented',
      body: [
        'Linking a new device needs Alice’s phone to scan its QR code (lesson 7.1), and she’s notified when a device is linked. Under Linked devices she can see every device and log any of them out.',
      ],
      scene: {
        show: ['meta_db', 'alice', 'edge', 'alice_web'],
        links: [...links!, { from: 'edge', to: 'alice_web', dashed: true }],
        chips: [{ id: 'n', at: 'alice', text: 'new device linked', flow: 'control' }],
        animate: [{ chip: 'n', path: ['edge', 'alice'] }],
        bubbles: { alice_web: { text: 'Linked · Chrome on Windows', muted: true } },
        metrics: { ATTACK: 'unwanted link', DEFENCE: 'alert + device list', RESULT: 'easy to spot' },
      },
    },
    {
      title: 'Spotting spam and abuse',
      badge: 'reported',
      body: [
        'The service can’t read messages, so to fight spam it looks at behaviour: how new an account is, how fast it messages strangers, how often it’s blocked, plus reports from users.',
        'Accounts that look like bulk spam are banned, often before most people ever hear from them.',
      ],
      keyIdea: 'Abuse detection uses behaviour and reports, not message content.',
      scene: {
        show: all,
        links: [...links!, { from: 'edge', to: 'thief', flow: 'danger', dashed: true }],
        focus: [{ id: 'thief', note: '900 strangers / hour' }],
        chips: [{ id: 'b', at: 'thief', text: 'account banned', flow: 'danger' }],
        animate: [{ chip: 'b', path: ['meta_db', 'edge', 'thief'] }],
        metrics: { ATTACK: 'bulk spam', DEFENCE: 'behaviour signals', RESULT: 'banned' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Your phone number is the login, so protect it with layers. Each one closes a gap the last one leaves.'],
      table: {
        head: ['Layer', 'Protects against'],
        rows: [
          ['SMS / call code', 'casual misuse'],
          ['Two-step PIN', 'SIM swap'],
          ['Email, passkey', 'lockout, weak codes'],
          ['Device alerts', 'unwanted linked devices'],
          ['Abuse detection', 'spam accounts'],
        ],
      },
      keyIdea: 'Turn on two-step verification.',
      scene: {
        show: all,
        links,
        dim: ['thief'],
        chips: [{ id: 'l', at: 'meta_db', text: 'PIN · email · passkey', flow: 'control' }],
        metrics: { ATTACK: 'many', DEFENCE: 'layers', RESULT: 'protected' },
      },
    },
  ],
}
