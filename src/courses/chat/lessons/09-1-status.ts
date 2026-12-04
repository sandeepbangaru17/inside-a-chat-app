import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, groupLinks as G, groupStage as S } from './cast'

const links: Scene['links'] = [G.alice, ...G.members, { from: 'edge', to: 'blob', flow: 'media' }]
const all = ['blob', 'alice', 'edge', 'bob', 'carol', 'dave']
const stored = enc('p', 'blob', { text: 'status photo', flow: 'media' })

export const statusUpdates: Lesson = {
  id: '9.1',
  title: 'Status Updates',
  summary: 'A status is encrypted media shared with a chosen audience, much like a group message, and it disappears after 24 hours.',
  minutes: 8,
  level: 'Intermediate',
  metrics: ['AUDIENCE', 'VIEWS', 'EXPIRES'],
  youWillLearn: [
    'How a status is encrypted and shared',
    'How the audience settings work',
    'What happens after 24 hours',
  ],
  actors: [cast.blob(0, 0.2), S.alice, S.edge, S.bob, S.carol, S.dave],
  steps: [
    {
      title: 'Alice posts a photo',
      badge: 'documented',
      body: [
        'Alice posts a photo to her status. Like any photo (lesson 4.1), her phone encrypts it with a fresh key and uploads the encrypted blob to the media store.',
      ],
      scene: {
        show: all,
        links,
        chips: [stored],
        animate: [{ chip: 'p', path: ['alice', 'edge', 'blob'] }],
        bubbles: { alice: { text: 'My status · just now' } },
        metrics: { AUDIENCE: '—', VIEWS: '0', EXPIRES: 'in 24 h' },
      },
    },
    {
      title: 'Choosing the audience',
      badge: 'documented',
      body: [
        'Alice picks who can see her status: all her contacts, her contacts except some people, only a chosen few, or her Close friends list. Here she excludes Dave.',
        'To see each other’s statuses, both people should save each other’s number.',
      ],
      table: {
        head: ['Option', 'Who sees it'],
        rows: [
          ['My contacts', 'all contacts'],
          ['My contacts except…', 'all but the excluded'],
          ['Only share with…', 'just the chosen'],
          ['Close friends', 'her Close friends list'],
        ],
      },
      scene: {
        show: all,
        links: [G.alice, G.members[0], G.members[1], { from: 'edge', to: 'blob', flow: 'media' }],
        dim: ['dave'],
        focus: [{ id: 'dave', note: 'excluded' }],
        chips: [stored],
        metrics: { AUDIENCE: 'contacts except Dave', VIEWS: '0', EXPIRES: 'in 24 h' },
      },
    },
    {
      title: 'The key goes out like a group message',
      badge: 'documented',
      body: [
        'A status is handled much like a group message. The media key and pointer go out encrypted with a Sender Key, which is shared with each viewer’s devices over a pairwise encrypted session, possibly one used only for statuses (lesson 6.1).',
        'Only people in the audience get the key.',
      ],
      keyIdea: 'A status is a group message to your chosen audience.',
      scene: {
        show: all,
        links: [G.alice, G.members[0], G.members[1], { from: 'edge', to: 'blob', flow: 'media' }],
        dim: ['dave'],
        chips: [stored, enc('m', 'bob', { text: 'key · pointer' }), enc('m1', 'carol', { text: 'key · pointer' })],
        animate: [
          { chip: 'm', path: ['alice', 'edge'] },
          [
            { chip: 'm', path: ['edge', 'bob'] },
            { chip: 'm1', path: ['edge', 'carol'] },
          ],
        ],
        metrics: { AUDIENCE: 'contacts except Dave', VIEWS: '0', EXPIRES: 'in 24 h' },
      },
    },
    {
      title: 'Viewers download and decrypt',
      badge: 'documented',
      body: [
        'When Bob taps Alice’s status, his phone downloads the blob, checks it, and decrypts it with the key. The media store only ever handled ciphertext.',
      ],
      scene: {
        show: all,
        links: [G.alice, G.members[0], G.members[1], { from: 'edge', to: 'blob', flow: 'media' }],
        dim: ['dave'],
        chips: [stored, enc('d', 'bob', { text: 'status photo', flow: 'media' })],
        animate: [{ chip: 'd', path: ['blob', 'edge', 'bob'] }],
        bubbles: { bob: { text: 'Alice’s status' } },
        metrics: { AUDIENCE: 'contacts except Dave', VIEWS: '1', EXPIRES: 'in 23 h' },
      },
    },
    {
      title: 'Seen by…',
      badge: 'documented',
      body: [
        'Bob’s phone sends a view receipt back, so Alice can see who viewed her status.',
        'If Bob has turned read receipts off, Alice won’t see that he viewed it, and he won’t see who viewed his.',
      ],
      scene: {
        show: all,
        links: [G.alice, G.members[0], G.members[1], { from: 'edge', to: 'blob', flow: 'media' }],
        dim: ['dave'],
        chips: [stored, { id: 'r', at: 'alice', text: 'viewed: Bob', flow: 'read' }],
        animate: [{ chip: 'r', path: ['bob', 'edge', 'alice'] }],
        bubbles: { alice: { text: 'Viewed by 1' } },
        metrics: { AUDIENCE: 'contacts except Dave', VIEWS: '1', EXPIRES: 'in 23 h' },
      },
    },
    {
      title: 'Gone after 24 hours',
      badge: 'documented',
      body: [
        'After 24 hours the status disappears for viewers. With status archive on (the default), Alice’s own copy stays on her phone, end-to-end encrypted and visible only to her.',
        'As with any disappearing content, someone could still have taken a screenshot.',
      ],
      keyIdea: 'Statuses expire for viewers after 24 hours.',
      scene: {
        show: all,
        links,
        dim: ['dave'],
        chips: [
          { id: 'b', at: 'bob', text: 'status', flow: 'media', erased: true },
          { id: 'a', at: 'alice', text: 'archived', flow: 'media' },
        ],
        metrics: { AUDIENCE: 'contacts except Dave', VIEWS: '1', EXPIRES: 'expired' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['A status reuses two things you’ve already seen: encrypted media (Module 04) and group-style key sharing (Module 06), plus a 24-hour timer.'],
      table: {
        head: ['Part', 'How'],
        rows: [
          ['Photo / video', 'encrypted blob'],
          ['Key', 'group-style, to audience'],
          ['Audience', 'contacts / except / only'],
          ['Viewed by', 'receipts (if on)'],
          ['Lifetime', '24 hours'],
        ],
      },
      keyIdea: 'Encrypted media + chosen audience + 24-hour timer.',
      scene: {
        show: all,
        links,
        dim: ['dave'],
        chips: [stored],
        metrics: { AUDIENCE: 'you choose', VIEWS: 'by receipts', EXPIRES: '24 h' },
      },
    },
  ],
}
