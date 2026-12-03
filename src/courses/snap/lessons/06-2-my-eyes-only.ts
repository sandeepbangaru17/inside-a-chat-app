import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'memories', 'meo']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'memories' },
  { from: 'memories', to: 'meo' },
]

export const myEyesOnly: Lesson = {
  id: '6.2',
  title: 'My Eyes Only',
  summary: 'A locked folder inside Memories: encrypted, opened with a passcode, and gone if the passcode is lost.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['FOLDER', 'STORED AS', 'IF PASSCODE LOST'],
  youWillLearn: [
    'What My Eyes Only adds to Memories',
    'Why a forgotten passcode can’t be rescued',
    'The trade-off between protection and recovery',
  ],
  actors: [cast.alice(-3, 3.2), cast.snap(-0.4, 2.6), cast.memories(2.4, 1.2), cast.meo(2.4, 5.4)],
  steps: [
    {
      title: 'Moving a snap into My Eyes Only',
      badge: 'documented',
      body: [
        'Some photos Alice wants kept, but not visible to anyone who borrows her phone. She moves them from Memories into My Eyes Only.',
        'The first time, she sets a passcode. From then on, that folder only opens with it.',
      ],
      scene: {
        show: all,
        links: base,
        chips: [{ id: 'p', at: 'meo', text: 'private.jpg', flow: 'media' }],
        animate: [{ chip: 'p', path: ['memories', 'meo'] }],
        bubbles: { alice: { text: 'Set a passcode' } },
        metrics: { FOLDER: 'My Eyes Only', 'STORED AS': '—', 'IF PASSCODE LOST': '—' },
      },
    },
    {
      title: 'Stored encrypted',
      badge: 'documented',
      body: [
        'Snap says snaps in My Eyes Only are encrypted, and that this content is not accessible to Snap and cannot be decrypted by Snap. On its servers they are scrambled bytes, not a viewable photo.',
        'To see them again, Alice enters her passcode and the app turns them back into photos on her phone.',
      ],
      keyIdea: 'Locked with something only Alice knows.',
      scene: {
        show: all,
        links: base,
        chips: [{ id: 'p', at: 'meo', text: 'private.jpg', flow: 'media', encrypted: true, morphFrom: 'private.jpg' }],
        focus: [{ id: 'meo', note: 'Encrypted' }],
        metrics: { FOLDER: 'My Eyes Only', 'STORED AS': 'encrypted', 'IF PASSCODE LOST': '—' },
      },
    },
    {
      title: 'A forgotten passcode',
      badge: 'documented',
      body: [
        'If Alice forgets the passcode, she can reset it, but resetting deletes everything that was in My Eyes Only. Snap says it can’t recover the passcode or those snaps.',
        'That is the price of real protection: if the company could unlock it for Alice, it could unlock it for someone else too.',
      ],
      keyIdea: 'Whoever holds the key holds the data.',
      scene: {
        show: all,
        links: base,
        chips: [{ id: 'p', at: 'meo', text: 'private.jpg', flow: 'danger', encrypted: true }],
        bubbles: { alice: { text: 'Forgot passcode?' } },
        focus: [{ id: 'meo', note: 'No way back in' }],
        metrics: { FOLDER: 'My Eyes Only', 'STORED AS': 'encrypted', 'IF PASSCODE LOST': 'reset = contents deleted' },
      },
    },
    {
      title: 'Regular Memories are different',
      badge: 'documented',
      body: [
        'Everything else in Memories is backed up so Snap can serve it to Alice on any phone with just her login. Snap’s systems can read it: they tag Memories to make them searchable, and Snap’s law-enforcement guide says Memories content can be obtained with a search warrant.',
        'My Eyes Only trades that convenience away.',
      ],
      table: {
        head: ['', 'Memories', 'My Eyes Only'],
        rows: [
          ['Opens with', 'your login', 'your passcode'],
          ['Readable by Snap', 'yes', 'no'],
          ['Forgot how to open it', 'reset your login', 'reset deletes the contents'],
          ['Protects against', 'losing your phone', 'someone with your phone or account'],
        ],
      },
      scene: {
        show: all,
        links: base,
        chips: [
          { id: 'm', at: 'memories', text: 'beach.jpg', flow: 'media' },
          { id: 'p', at: 'meo', text: 'private.jpg', flow: 'media', encrypted: true },
        ],
        metrics: { FOLDER: 'both', 'STORED AS': 'readable · encrypted', 'IF PASSCODE LOST': 'only My Eyes Only' },
      },
    },
    {
      title: 'What it doesn’t protect',
      badge: 'model',
      body: [
        'Encryption protects the copy in My Eyes Only. It doesn’t reach a copy Alice exported to her Camera Roll, sent to a friend, or screenshotted before moving it.',
        'Lock the photo before you make copies of it, or there will be unlocked copies elsewhere.',
      ],
      scene: {
        show: all,
        links: base,
        chips: [{ id: 'p', at: 'meo', text: 'private.jpg', flow: 'media', encrypted: true }],
        focus: [{ id: 'alice', note: 'Copies made earlier aren’t locked' }],
        metrics: { FOLDER: 'My Eyes Only', 'STORED AS': 'encrypted', 'IF PASSCODE LOST': 'reset = contents deleted' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'My Eyes Only is a passcode-locked part of Memories. Snap says it can’t decrypt what is inside, so a forgotten passcode means a reset that deletes the contents.',
        'Stronger protection, no rescue: a fair trade only if you remember the passcode.',
      ],
      keyIdea: 'No recovery is the proof of real protection.',
      scene: {
        show: all,
        links: base,
        chips: [{ id: 'p', at: 'meo', text: 'private.jpg', flow: 'media', encrypted: true }],
        metrics: { FOLDER: 'My Eyes Only', 'STORED AS': 'encrypted', 'IF PASSCODE LOST': 'reset = contents deleted' },
      },
    },
  ],
}
