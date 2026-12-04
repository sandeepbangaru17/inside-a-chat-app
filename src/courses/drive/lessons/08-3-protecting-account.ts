import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const thief: ActorDef = { id: 'thief', kind: 'laptop', label: 'Someone else', sub: 'has Alice’s password', tone: 'secondary', ...at(2.6, 6.6) }
const all = ['account', 'keys', 'laptop', 'api', 'phone', 'local', 'tablet', 'thief']

export const protectingAccount: Lesson = {
  id: '8.3',
  title: 'Protecting Your Account',
  summary: 'Encryption doesn’t help if someone signs in as you. Two-step verification, passkeys, and what unlinking a lost device removes.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['SIGN-IN NEEDS', 'DEVICES', 'LOST DEVICE'],
  youWillLearn: [
    'What two-step verification asks for',
    'How passkeys and security keys differ from codes',
    'What unlinking a lost laptop or phone removes',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    { ...cast.keys(2.4, 0.2), label: 'Passkey', sub: 'public key only' },
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.local(-3, 6.6),
    cast.tablet(0.2, 6.8, { sub: 'a new device' }),
    thief,
  ],
  steps: [
    {
      title: 'A password isn’t enough',
      badge: 'model',
      body: [
        'Everything in the last two lessons protects files from outsiders on the network and on the disks. None of it helps if someone simply signs in as Alice.',
        'If her password leaks, whoever has it looks, to the servers, exactly like her.',
      ],
      scene: {
        show: all,
        dim: ['keys', 'phone', 'local', 'tablet', 'laptop'],
        links: [{ from: 'thief', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'account' }],
        chips: [{ id: 'p', at: 'api', text: 'alice + password', flow: 'danger' }],
        animate: [{ chip: 'p', path: ['thief', 'api'] }],
        metrics: { 'SIGN-IN NEEDS': 'password', DEVICES: '—', 'LOST DEVICE': '—' },
      },
    },
    {
      title: 'Two-step verification',
      badge: 'documented',
      body: [
        'With two-step verification on, Dropbox says it requires a six-digit security code as well as the password, at sign-in or when linking a new computer, phone or tablet.',
        'Codes come by text message or from an authenticator app; a 16-digit emergency backup code covers a lost phone.',
      ],
      keyIdea: 'Something you know, plus something you have.',
      scene: {
        show: all,
        dim: ['keys', 'local', 'laptop'],
        links: [{ from: 'thief', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'account' }, { from: 'phone', to: 'api', flow: 'control', dashed: true }],
        chips: [
          { id: 'x', at: 'thief', text: 'code needed', flow: 'danger' },
          { id: 'c', at: 'phone', text: '6-digit code', flow: 'control' },
        ],
        animate: [{ chip: 'x', path: ['api', 'thief'] }],
        metrics: { 'SIGN-IN NEEDS': 'password + code', DEVICES: '—', 'LOST DEVICE': '—' },
      },
    },
    {
      title: 'Security keys and passkeys',
      badge: 'documented',
      body: [
        'Dropbox says it also supports USB security keys (FIDO U2F) instead of a six-digit code.',
        'And passkeys for signing in on the web: they use public key cryptography, the private key never leaves Alice’s device, and Dropbox stores only the public key.',
      ],
      scene: {
        show: all,
        dim: ['local', 'thief', 'phone'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'keys' }],
        chips: [{ id: 'k', at: 'keys', text: 'public key only', flow: 'control' }],
        animate: [{ chip: 'k', path: ['laptop', 'api', 'keys'] }],
        focus: [{ id: 'laptop', note: 'Private key stays here' }],
        metrics: { 'SIGN-IN NEEDS': 'passkey', DEVICES: '—', 'LOST DEVICE': '—' },
      },
    },
    {
      title: 'Watching your devices',
      badge: 'documented',
      body: [
        'Alice’s security settings list every linked computer and phone. Dropbox says she can choose to get an email automatically whenever a device is linked.',
        'A new tablet appearing that she didn’t link is the moment to act.',
      ],
      scene: {
        show: all,
        dim: ['keys', 'thief', 'local'],
        links: [{ from: 'tablet', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'phone', flow: 'control', dashed: true }],
        chips: [{ id: 'e', at: 'phone', text: 'new device linked', flow: 'control' }],
        animate: [{ chip: 'e', path: ['tablet', 'api', 'phone'] }],
        metrics: { 'SIGN-IN NEEDS': 'password + code', DEVICES: '3', 'LOST DEVICE': '—' },
      },
    },
    {
      title: 'Unlinking a lost laptop',
      badge: 'documented',
      body: [
        'Alice loses her laptop. Dropbox says unlinking a computer removes its sign-in data and gives the option to delete the local copies of files the next time the computer comes online.',
        'On a phone, unlinking removes offline files, cached data and sign-in information. Until a lost laptop goes online, its copies stay on its disk.',
      ],
      keyIdea: 'A wipe waits for the device to come online.',
      scene: {
        show: all,
        dim: ['keys', 'thief', 'tablet'],
        links: [{ from: 'phone', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'laptop', flow: 'danger', dashed: true }, { from: 'laptop', to: 'local' }],
        chips: [
          { id: 'u', at: 'laptop', text: 'unlink + delete files', flow: 'danger' },
          { id: 'l', at: 'local', text: 'local copies', flow: 'danger', erased: true },
        ],
        animate: [{ chip: 'u', path: ['phone', 'api', 'laptop'] }],
        metrics: { 'SIGN-IN NEEDS': 'password + code', DEVICES: '2', 'LOST DEVICE': 'wiped when online' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Four habits that protect the account the encryption can’t.'],
      table: {
        head: ['Tool', 'What it stops'],
        rows: [
          ['Two-step verification', 'a leaked password alone'],
          ['Security key or passkey', 'signing in with no code to type'],
          ['Email when a device links', 'a quiet new device'],
          ['Unlink and delete files', 'a lost device’s copies, once it’s online'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'phone', to: 'api', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'keys' }],
        metrics: { 'SIGN-IN NEEDS': 'password + second step', DEVICES: 'listed', 'LOST DEVICE': 'unlink it' },
      },
    },
  ],
}
