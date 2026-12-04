import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc, stage, stageLinks as L } from './cast'

const fake = { id: 'fake', kind: 'phone' as const, label: 'Impostor device', sub: 'hypothetical attacker', tone: 'secondary' as const, ...at(0, 6.3) }
const links: Scene['links'] = [L.alice, L.bob, { from: 'edge', to: 'keys' }]
const all = ['keys', 'alice', 'edge', 'bob']
const code = '48213 90577 13…'

export const securityCodes: Lesson = {
  id: '11.2',
  title: 'Security Codes & Key Changes',
  summary: 'A security code lets you check you’re really talking to the right phone, not an impostor in the middle.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['CODE', 'VERIFIED', 'RISK'],
  youWillLearn: [
    'What a security code is made from',
    'Why keys change and what the notice means',
    'How verification and key transparency stop impostors',
  ],
  actors: [cast.keys(0, 0.3), stage.alice, stage.edge, stage.bob, fake],
  steps: [
    {
      title: 'Every chat has a security code',
      badge: 'documented',
      body: [
        'Each 1:1 chat has a security code, shown as a QR code and a 60-digit number. It’s computed from the identity keys of Alice’s and Bob’s devices.',
        'If both phones show the same code, each has the other’s real key.',
      ],
      keyIdea: 'Same code on both phones = the right keys.',
      scene: {
        show: all,
        links,
        chips: [
          { id: 'a', at: 'alice', text: code, flow: 'control' },
          { id: 'b', at: 'bob', text: code, flow: 'control' },
        ],
        metrics: { CODE: '60 digits / QR', VERIFIED: 'not yet', RISK: '—' },
      },
    },
    {
      title: 'Verify in person',
      badge: 'documented',
      body: [
        'Alice and Bob meet up. Alice scans the QR code on Bob’s screen, or they read the numbers to each other. If they match, the chat is verified.',
        'This check happens between the two phones, so the server can’t fake it.',
      ],
      scene: {
        show: all,
        links: [...links!, { from: 'alice', to: 'bob', flow: 'control' }],
        focus: [{ id: 'alice', note: 'codes match ✓' }],
        chips: [{ id: 'q', at: 'alice', text: 'Bob’s QR', flow: 'control' }],
        animate: [{ chip: 'q', path: ['bob', 'alice'] }],
        metrics: { CODE: 'matched', VERIFIED: 'yes', RISK: 'low' },
      },
    },
    {
      title: 'Why keys change',
      badge: 'documented',
      body: [
        'When Bob gets a new phone, reinstalls the app, or links or removes a device, the set of identity keys changes (lesson 10.2), so the security code changes.',
        'If Alice has security notifications turned on, her chat shows “Bob’s security code changed.” Usually that’s just a new phone.',
      ],
      scene: {
        show: all,
        links,
        chips: [{ id: 'k', at: 'keys', text: 'Bob: new identity key', flow: 'control' }],
        animate: [{ chip: 'k', path: ['bob', 'edge', 'keys'] }],
        bubbles: { alice: { text: 'Bob’s security code changed', muted: true } },
        metrics: { CODE: 'changed', VERIFIED: 'needs re-check', RISK: 'usually benign' },
      },
    },
    {
      title: 'The threat: an impostor in the middle',
      badge: 'model',
      body: [
        'Here’s what verification protects against. Suppose an attacker could make the key directory hand Alice a fake “Bob” key. She would encrypt to the impostor, who could read and pass messages on.',
        'The security code would no longer match Bob’s phone, which is exactly what checking reveals.',
      ],
      keyIdea: 'A mismatched code is how you catch a man in the middle.',
      scene: {
        show: [...all, 'fake'],
        links: [L.alice, { from: 'edge', to: 'fake', flow: 'danger', dashed: true }, { from: 'edge', to: 'keys' }],
        dim: ['bob'],
        focus: [{ id: 'fake', note: 'code wouldn’t match Bob’s' }],
        chips: [enc('m', 'fake', { text: 'meant for Bob', flow: 'danger' })],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'fake'] }],
        metrics: { CODE: 'mismatch', VERIFIED: 'fails', RISK: 'caught by checking' },
      },
    },
    {
      title: 'Key transparency',
      badge: 'documented',
      body: [
        'Few people compare codes in person. So the service has rolled out key transparency: public keys are kept in an auditable key directory whose history can be checked, and phones can automatically verify that the key they’re given is the one everyone else sees.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'keys', note: 'auditable key directory' }],
        chips: [{ id: 'p', at: 'alice', text: 'key verified ✓', flow: 'response' }],
        animate: [{ chip: 'p', path: ['keys', 'edge', 'alice'] }],
        metrics: { CODE: 'auto-checked', VERIFIED: 'automatically', RISK: 'lower' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['End-to-end encryption is only as good as knowing whose key you’re using. Security codes, change notices and key transparency are how you check.'],
      table: {
        head: ['Tool', 'Catches'],
        rows: [
          ['Security code', 'wrong key, by hand'],
          ['Change notice', 'any key change'],
          ['Key transparency', 'wrong key, automatically'],
        ],
      },
      keyIdea: 'Encryption needs the right key; verification proves it.',
      scene: {
        show: all,
        links,
        chips: [
          { id: 'a', at: 'alice', text: code, flow: 'control' },
          { id: 'b', at: 'bob', text: code, flow: 'control' },
        ],
        metrics: { CODE: 'matches', VERIFIED: 'yes', RISK: 'low' },
      },
    },
  ],
}
