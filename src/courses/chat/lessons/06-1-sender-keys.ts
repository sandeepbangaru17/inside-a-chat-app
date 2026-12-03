import type { Lesson, Scene } from '../../../engine/types'
import { enc, groupLinks as G, groupStage as S } from './cast'

const links: Scene['links'] = [G.alice, ...G.members]
const all = ['alice', 'edge', 'bob', 'carol', 'dave']
const members = ['bob', 'carol', 'dave']

/** One ciphertext from Alice to the server, then copied to every member. */
const fanOut = (to = members) => [
  { chip: 'm', path: ['alice', 'edge'] },
  to.map((m, i) => ({ chip: i === 0 ? 'm' : `m${i}`, path: ['edge', m] })),
]
const fanChips = (text: string, to = members) => to.map((m, i) => enc(i === 0 ? 'm' : `m${i}`, m, { text }))

export const senderKeys: Lesson = {
  id: '6.1',
  title: 'Group Messages with Sender Keys',
  summary: 'Alice encrypts a group message once; the server copies it to every member.',
  minutes: 10,
  level: 'Intermediate',
  metrics: ['ENCRYPTIONS', 'UPLOADS', 'SERVER FAN-OUT'],
  youWillLearn: [
    'Why encrypting separately for every member doesn’t scale',
    'How a Sender Key lets Alice encrypt once',
    'What happens when someone leaves the group',
  ],
  actors: [S.alice, S.edge, S.bob, S.carol, S.dave, S.queue],
  steps: [
    {
      title: 'A group of four',
      badge: 'documented',
      body: [
        'Alice, Bob, Carol and Dave are in a group called “Trip”. Every group message must reach all the other members, and stay end-to-end encrypted.',
      ],
      scene: {
        show: all,
        links,
        bubbles: { alice: { text: 'Trip · 4 members' } },
        metrics: { ENCRYPTIONS: '—', UPLOADS: '—', 'SERVER FAN-OUT': '—' },
      },
    },
    {
      title: 'The naive way: encrypt for each member',
      badge: 'model',
      body: [
        'Alice could encrypt the message separately for Bob, Carol and Dave over her 1:1 sessions with each, and upload three copies.',
        'That works for three people. For a group of 1,000 it means 999 encryptions and uploads from one phone for every message.',
      ],
      keyIdea: 'Pairwise encryption grows with group size.',
      scene: {
        show: all,
        links,
        chips: [enc('b', 'bob', { text: 'for Bob' }), enc('c', 'carol', { text: 'for Carol' }), enc('d', 'dave', { text: 'for Dave' })],
        animate: [[
          { chip: 'b', path: ['alice', 'edge', 'bob'] },
          { chip: 'c', path: ['alice', 'edge', 'carol'] },
          { chip: 'd', path: ['alice', 'edge', 'dave'] },
        ]],
        metrics: { ENCRYPTIONS: '3 per message', UPLOADS: '3 per message', 'SERVER FAN-OUT': 'none' },
      },
    },
    {
      title: 'Alice makes a Sender Key',
      badge: 'documented',
      body: [
        'Instead, the first time Alice sends to the group, her phone creates a Sender Key: a random chain key plus a signing key pair.',
        'She sends this Sender Key to each member once, encrypted over her ordinary 1:1 sessions with them.',
      ],
      keyIdea: 'Hand out the group key once, over 1:1 encryption.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice', note: 'chain key + signing key' }],
        chips: [
          enc('b', 'bob', { text: 'Alice’s sender key', flow: 'control' }),
          enc('c', 'carol', { text: 'Alice’s sender key', flow: 'control' }),
          enc('d', 'dave', { text: 'Alice’s sender key', flow: 'control' }),
        ],
        animate: [[
          { chip: 'b', path: ['alice', 'edge', 'bob'] },
          { chip: 'c', path: ['alice', 'edge', 'carol'] },
          { chip: 'd', path: ['alice', 'edge', 'dave'] },
        ]],
        metrics: { ENCRYPTIONS: '3, once', UPLOADS: '3, once', 'SERVER FAN-OUT': '—' },
      },
    },
    {
      title: 'Encrypt once',
      badge: 'documented',
      body: [
        'Now, for each group message, Alice derives a fresh message key from her chain key, encrypts the message once with AES-256 and signs it with her signing key.',
        'She uploads a single ciphertext, no matter how big the group is.',
      ],
      scene: {
        show: all,
        links,
        chips: [enc('m', 'edge', { text: 'Trip: landing 9am', morphFrom: 'Trip: landing 9am' })],
        animate: [{ chip: 'm', path: ['alice', 'edge'] }],
        bubbles: { alice: { text: 'Landing at 9am!', ticks: 'sent' } },
        metrics: { ENCRYPTIONS: '1', UPLOADS: '1', 'SERVER FAN-OUT': '—' },
      },
    },
    {
      title: 'The server fans out',
      badge: 'documented',
      body: [
        'The server knows the group’s member list, so it copies that one ciphertext to every member. This is server-side fan-out.',
        'Alice’s phone does the work once; the server does the copying.',
      ],
      keyIdea: 'Encrypt once, server copies to all.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'edge', note: 'copy ×3' }],
        chips: fanChips('Trip'),
        animate: fanOut(),
        bubbles: { alice: { text: 'Landing at 9am!', ticks: 'sent' } },
        metrics: { ENCRYPTIONS: '1', UPLOADS: '1', 'SERVER FAN-OUT': '3 copies' },
      },
    },
    {
      title: 'Each member decrypts',
      badge: 'documented',
      body: [
        'Bob, Carol and Dave each hold Alice’s Sender Key from step 3. They verify her signature, derive the same message key and decrypt.',
        'The server only ever copied ciphertext.',
      ],
      scene: {
        show: all,
        links,
        chips: members.map((m) => ({ id: m, at: m, text: 'Landing at 9am!', flow: 'request' as const, morphFrom: '▒▒▒▒▒' })),
        bubbles: { alice: { text: 'Landing at 9am!', ticks: 'delivered' } },
        metrics: { ENCRYPTIONS: '1', UPLOADS: '1', 'SERVER FAN-OUT': '3 copies' },
      },
    },
    {
      title: 'An offline member',
      badge: 'documented',
      body: [
        'If Dave’s phone is offline, his copy waits in the offline queue like any 1:1 message, and is delivered when he reconnects.',
      ],
      scene: {
        show: [...all, 'offline_q'],
        links: [G.alice, G.members[0], G.members[1], { from: 'edge', to: 'offline_q' }],
        dim: ['dave'],
        chips: [enc('m', 'bob', { text: 'Trip' }), enc('m1', 'carol', { text: 'Trip' }), enc('m2', 'offline_q', { text: 'for Dave' })],
        animate: fanOut(['bob', 'carol', 'offline_q']),
        metrics: { ENCRYPTIONS: '1', UPLOADS: '1', 'SERVER FAN-OUT': '2 + 1 queued' },
      },
    },
    {
      title: 'Someone leaves: new keys',
      badge: 'documented',
      body: [
        'When Dave leaves, everyone throws away their Sender Keys and makes new ones, sent only to the remaining members.',
        'Dave still has the old keys, but no new message is encrypted with them.',
      ],
      keyIdea: 'Leaving the group means losing access to future messages.',
      scene: {
        show: all,
        links: [G.alice, G.members[0], G.members[1]],
        dim: ['dave'],
        focus: [{ id: 'dave', note: 'left the group' }],
        chips: [
          enc('b', 'bob', { text: 'new sender key', flow: 'control' }),
          enc('c', 'carol', { text: 'new sender key', flow: 'control' }),
        ],
        animate: [[
          { chip: 'b', path: ['alice', 'edge', 'bob'] },
          { chip: 'c', path: ['alice', 'edge', 'carol'] },
        ]],
        metrics: { ENCRYPTIONS: 'keys reset', UPLOADS: '—', 'SERVER FAN-OUT': '2 members' },
      },
    },
    {
      title: 'Ticks per member',
      badge: 'documented',
      body: [
        'Each member’s phone sends its own delivery and read receipts. In Message info, Alice can see who has received and who has read.',
        'Her message shows two blue ticks only once every member has read it.',
      ],
      table: {
        head: ['Member', 'Delivered', 'Read'],
        rows: [
          ['Bob', '18:02', '18:03'],
          ['Carol', '18:02', '—'],
          ['Dave', '18:40', '—'],
        ],
      },
      scene: {
        show: all,
        links,
        chips: [
          { id: 'rb', at: 'alice', text: 'Bob: read', flow: 'read' },
          { id: 'rc', at: 'alice', text: 'Carol: delivered', flow: 'response' },
        ],
        animate: [[
          { chip: 'rb', path: ['bob', 'edge', 'alice'] },
          { chip: 'rc', path: ['carol', 'edge', 'alice'] },
        ]],
        bubbles: { alice: { text: 'Landing at 9am!', ticks: 'delivered' } },
        metrics: { ENCRYPTIONS: '1', UPLOADS: '1', 'SERVER FAN-OUT': 'receipts too' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Sender Keys turn a group message into one encryption and one upload. The server, knowing only who’s in the group, does the copying.'],
      table: {
        head: ['', 'Pairwise', 'Sender Key'],
        rows: [
          ['Encryptions / msg', 'N − 1', '1'],
          ['Uploads / msg', 'N − 1', '1'],
          ['Who copies', 'the phone', 'the server'],
          ['Member leaves', '—', 'keys reset'],
        ],
      },
      keyIdea: 'Encrypt once, fan out on the server.',
      scene: {
        show: all,
        links,
        chips: fanChips('Trip'),
        metrics: { ENCRYPTIONS: '1', UPLOADS: '1', 'SERVER FAN-OUT': 'N − 1 copies' },
      },
    },
  ],
}
