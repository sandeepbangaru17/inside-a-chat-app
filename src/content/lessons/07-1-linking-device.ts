import type { Lesson, Scene } from '../../engine/types'
import { at, cast, enc } from './cast'

const laptop = { id: 'alice_web', kind: 'laptop' as const, label: "Alice's laptop", sub: 'linked device', ...at(-2.8, 0.3) }
const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'alice_web', to: 'edge', dashed: true },
  { from: 'edge', to: 'bob', dashed: true },
  { from: 'edge', to: 'keys' },
]
const all = ['alice_web', 'keys', 'alice', 'edge', 'bob']
const qr = { from: 'alice', to: 'alice_web', flow: 'control' as const }

export const linkingDevice: Lesson = {
  id: '7.1',
  title: 'Linking a Device',
  summary: 'A linked laptop is a full device with its own keys, vouched for by your phone.',
  minutes: 9,
  level: 'Intermediate',
  metrics: ['DEVICES', 'LAPTOP KEYS', 'NEEDS PHONE ONLINE'],
  youWillLearn: [
    'What happens when you scan the QR code',
    'How contacts learn to trust your new device',
    'Why your phone can be off while the laptop works',
  ],
  actors: [laptop, cast.keys(0.6, 0.1), cast.alice(-2.8, 3.6), cast.edge(0, 3.2), cast.bob(2.8, 3.6)],
  steps: [
    {
      title: 'Open the app on a laptop',
      badge: 'documented',
      body: [
        'Alice opens the web or desktop app. It shows a QR code.',
        'Behind the scenes, the laptop has just generated its own identity key pair. The QR code carries its public key and a one-time linking secret.',
      ],
      scene: {
        show: all,
        links,
        dim: ['bob'],
        focus: [{ id: 'alice_web', note: 'shows QR code' }],
        chips: [{ id: 'k', at: 'alice_web', text: 'new identity key', flow: 'control' }],
        metrics: { DEVICES: 'phone', 'LAPTOP KEYS': 'just created', 'NEEDS PHONE ONLINE': '—' },
      },
    },
    {
      title: 'The phone scans the QR',
      badge: 'documented',
      body: [
        'On her phone, Alice goes to Linked devices and scans the code. Now the phone has the laptop’s public key, read straight off the screen and not via the server.',
      ],
      keyIdea: 'The QR code is a secure channel between two screens.',
      scene: {
        show: all,
        links: [...links!, qr],
        dim: ['bob'],
        chips: [{ id: 'q', at: 'alice', text: 'laptop’s public key', flow: 'control' }],
        animate: [{ chip: 'q', path: ['alice_web', 'alice'] }],
        metrics: { DEVICES: 'phone', 'LAPTOP KEYS': 'shown to phone', 'NEEDS PHONE ONLINE': 'yes, to link' },
      },
    },
    {
      title: 'The laptop is its own device',
      badge: 'documented',
      body: [
        'The laptop keeps its own private keys and has its own sessions. It is not a mirror of the phone; it is a separate device on Alice’s account.',
      ],
      scene: {
        show: all,
        links: [...links!, qr],
        dim: ['bob'],
        focus: [{ id: 'alice_web' }, { id: 'alice' }],
        chips: [
          { id: 'kl', at: 'alice_web', text: 'laptop private key', flow: 'control' },
          { id: 'kp', at: 'alice', text: 'phone private key', flow: 'control' },
        ],
        metrics: { DEVICES: 'phone + laptop', 'LAPTOP KEYS': 'its own', 'NEEDS PHONE ONLINE': 'yes, to link' },
      },
    },
    {
      title: 'The phone vouches for it',
      badge: 'documented',
      body: [
        'Alice’s phone signs the laptop’s identity key with her account’s identity key and publishes the signed device list.',
        'When Bob’s phone fetches Alice’s devices, it checks that signature. A device the phone didn’t sign won’t be trusted.',
      ],
      keyIdea: 'Your phone signs every device on your account.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'keys', note: 'Alice: phone + laptop (signed)' }],
        chips: [{ id: 's', at: 'keys', text: 'signed device list', flow: 'control' }],
        animate: [{ chip: 's', path: ['alice', 'edge', 'keys'] }],
        metrics: { DEVICES: 'phone + laptop', 'LAPTOP KEYS': 'signed by phone', 'NEEDS PHONE ONLINE': 'yes, to link' },
      },
    },
    {
      title: 'Recent history is copied over',
      badge: 'documented',
      body: [
        'So the laptop isn’t empty, the phone encrypts a bundle of recent chats and sends it to the laptop, end-to-end encrypted. The server relays it but can’t read it.',
      ],
      scene: {
        show: all,
        links,
        dim: ['bob'],
        chips: [enc('h', 'alice_web', { text: 'recent chats', flow: 'media' })],
        animate: [{ chip: 'h', path: ['alice', 'edge', 'alice_web'] }],
        metrics: { DEVICES: 'phone + laptop', 'LAPTOP KEYS': 'signed by phone', 'NEEDS PHONE ONLINE': 'only for the copy' },
      },
    },
    {
      title: 'The phone can go offline',
      badge: 'documented',
      body: [
        'Because the laptop has its own keys, it sends and receives on its own. Alice’s phone can be off or out of battery and the laptop keeps working.',
      ],
      keyIdea: 'Linked devices don’t relay through your phone.',
      scene: {
        show: all,
        links: [links![1], links![2], links![3]],
        dim: ['alice'],
        chips: [enc('m', 'bob', { text: 'from laptop' })],
        animate: [{ chip: 'm', path: ['alice_web', 'edge', 'bob'] }],
        bubbles: { alice_web: { text: 'On my way!', ticks: 'delivered' } },
        metrics: { DEVICES: 'phone + laptop', 'LAPTOP KEYS': 'signed by phone', 'NEEDS PHONE ONLINE': 'no' },
      },
    },
    {
      title: 'Up to four linked devices',
      badge: 'documented',
      body: [
        'Alice can link up to four devices, such as laptops, tablets or the desktop app, alongside her main phone. Each one gets its own keys and its own place in the signed device list.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'keys', note: 'phone + up to 4 linked' }],
        chips: [{ id: 's', at: 'keys', text: 'signed device list', flow: 'control' }],
        metrics: { DEVICES: 'phone + up to 4', 'LAPTOP KEYS': 'one set per device', 'NEEDS PHONE ONLINE': 'no' },
      },
    },
    {
      title: 'Unlinking',
      badge: 'documented',
      body: [
        'Alice can log out a linked device from her phone at any time. Linked devices are also logged out automatically if she doesn’t use her phone for 14 days.',
        'Once removed from the signed device list, contacts stop encrypting messages for it.',
      ],
      scene: {
        show: all,
        links,
        dim: ['alice_web'],
        chips: [
          { id: 's', at: 'keys', text: 'device list: phone', flow: 'control' },
          { id: 'x', at: 'alice_web', text: 'logged out', flow: 'danger', erased: true },
        ],
        animate: [{ chip: 's', path: ['alice', 'edge', 'keys'] }],
        metrics: { DEVICES: 'phone', 'LAPTOP KEYS': 'no longer trusted', 'NEEDS PHONE ONLINE': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Linking creates a new device with its own keys, signed by your phone, seeded with recent history over E2E, and able to work on its own.'],
      table: {
        head: ['Step', 'What happens'],
        rows: [
          ['QR scan', 'phone gets laptop’s key'],
          ['Sign', 'phone vouches for laptop'],
          ['History', 'E2E copy from phone'],
          ['After', 'laptop works alone'],
          ['14 days phone idle', 'auto log-out'],
        ],
      },
      keyIdea: 'A linked device is a peer, not a mirror.',
      scene: {
        show: all,
        links,
        chips: [{ id: 's', at: 'keys', text: 'signed device list', flow: 'control' }],
        metrics: { DEVICES: 'phone + up to 4', 'LAPTOP KEYS': 'own, signed', 'NEEDS PHONE ONLINE': 'no' },
      },
    },
  ],
}
