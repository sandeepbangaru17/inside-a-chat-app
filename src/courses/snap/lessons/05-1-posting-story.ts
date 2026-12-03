import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'story', 'cdn', 'bob', 'carol', 'memories']
const post: Scene['links'] = [
  { from: 'alice', to: 'snap', flow: 'media', dashed: true },
  { from: 'snap', to: 'story', flow: 'media', dashed: true },
]
const serve: Scene['links'] = [
  { from: 'story', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
  { from: 'cdn', to: 'carol', flow: 'media', dashed: true },
]

export const postingStory: Lesson = {
  id: '5.1',
  title: 'Posting a Story',
  summary: 'One upload, many viewers, a list of who watched, and a 24-hour clock.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['UPLOADS', 'VIEWERS', 'EXPIRES'],
  youWillLearn: [
    'Why a Story is uploaded once and fetched many times',
    'What the view list shows',
    'When a Story is deleted, and what keeps it longer',
  ],
  actors: [
    cast.alice(-3.2, 3.2),
    cast.snap(-1, 1.4),
    cast.story(1.4, 0.4),
    cast.cdn(1.2, 3.8),
    cast.bob(-0.6, 6.6, { label: "Bob's phone" }),
    cast.carol(3.2, 6.4, { label: "Carol's phone" }),
    cast.memories(-3, 6.6),
  ],
  steps: [
    {
      title: 'Alice posts to her Story',
      badge: 'model',
      body: [
        'Alice takes a snap and adds it to My Story instead of sending it to one person. Her phone uploads it once.',
        'A snap is one-to-one; a Story is one-to-many. Alice doesn’t send it to each friend: she puts it in one place where her friends can come and get it.',
      ],
      keyIdea: 'Send once, fetch many.',
      scene: {
        show: all,
        dim: ['cdn', 'bob', 'carol', 'memories'],
        links: post,
        chips: [{ id: 's', at: 'story', text: 'Alice’s Story', flow: 'media' }],
        animate: [{ chip: 's', path: ['alice', 'snap', 'story'] }],
        metrics: { UPLOADS: '1', VIEWERS: '0', EXPIRES: 'in 24 h' },
      },
    },
    {
      title: 'Friends fetch it',
      badge: 'model',
      body: [
        'Nothing is pushed to Bob and Carol. When each of them opens Stories, their app asks the servers for new Stories from friends and downloads Alice’s.',
        'That is the opposite of a snap: the viewer pulls, instead of the sender pushing.',
      ],
      scene: {
        show: all,
        dim: ['memories'],
        links: [...post!, ...serve!],
        chips: [
          { id: 'b', at: 'bob', text: 'Alice’s Story', flow: 'media' },
          { id: 'c', at: 'carol', text: 'Alice’s Story', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['story', 'cdn', 'bob'] }, { chip: 'c', path: ['story', 'cdn', 'carol'] }]],
        metrics: { UPLOADS: '1', VIEWERS: '2', EXPIRES: 'in 24 h' },
      },
    },
    {
      title: 'Served from nearby',
      badge: 'reported',
      body: [
        'A popular Story may be watched by many people in many countries. Snap’s engineering blog says it uses global content distribution partners to bring media close to the people using it.',
        'So most viewers download from an edge server near them, not from Snap’s central storage (lesson 5.4).',
      ],
      scene: {
        show: all,
        dim: ['memories'],
        links: [...post!, ...serve!],
        focus: [{ id: 'cdn', note: 'A copy near the viewers' }],
        metrics: { UPLOADS: '1', VIEWERS: 'many', EXPIRES: 'in 24 h' },
      },
    },
    {
      title: 'Who watched',
      badge: 'documented',
      body: [
        'Each view sends a small receipt back, so Alice can open her Story and see who has watched it: the names of up to 200 viewers, then just a number.',
        'She can also see if someone took a screenshot.',
      ],
      scene: {
        show: all,
        dim: ['memories'],
        links: [
          { from: 'alice', to: 'snap', flow: 'response', dashed: true },
          { from: 'snap', to: 'story', flow: 'response', dashed: true },
          ...serve!,
        ],
        chips: [{ id: 'v', at: 'alice', text: 'seen by Bob, Carol', flow: 'response' }],
        animate: [{ chip: 'v', path: ['story', 'snap', 'alice'] }],
        bubbles: { alice: { text: '2 views · 1 screenshot' } },
        metrics: { UPLOADS: '1', VIEWERS: '2', EXPIRES: 'in 24 h' },
      },
    },
    {
      title: 'It expires',
      badge: 'documented',
      body: [
        'Most Stories are set to expire 24 hours after posting. When a Story expires, Snap’s servers are designed to delete it.',
        'After that, friends who open Stories no longer see it.',
      ],
      keyIdea: 'A Story has a clock from the moment it is posted.',
      scene: {
        show: all,
        dim: ['memories', 'bob', 'carol'],
        links: [...post!, { from: 'story', to: 'cdn', dashed: true }],
        chips: [{ id: 's', at: 'story', text: 'Alice’s Story · 24 h', flow: 'danger', erased: true }],
        metrics: { UPLOADS: '1', VIEWERS: '2', EXPIRES: 'now' },
      },
    },
    {
      title: 'Unless it was saved',
      badge: 'documented',
      body: [
        'Snap lists what keeps a Story longer: saving it to a Public Profile, having Stories auto-saved to Memories, or someone (Alice or a friend) saving it in a chat.',
        'Each of these is a separate copy with its own rules. The original Story still expires.',
      ],
      table: {
        head: ['Saved to', 'Kept'],
        rows: [
          ['Memories (incl. auto-save)', 'until Alice deletes it'],
          ['Public Profile', 'until removed'],
          ['A chat', 'while saved'],
        ],
      },
      scene: {
        show: all,
        links: [...post!, { from: 'snap', to: 'memories', flow: 'media', dashed: true }],
        chips: [{ id: 'm', at: 'memories', text: 'Alice’s Story', flow: 'media' }],
        animate: [{ chip: 'm', path: ['story', 'snap', 'memories'] }],
        focus: [{ id: 'memories', note: 'A saved copy' }],
        metrics: { UPLOADS: '1', VIEWERS: '2', EXPIRES: 'original only' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A Story is uploaded once and pulled by each friend who opens it, usually from an edge server nearby. Views and screenshots come back as receipts.',
        'Most Stories expire after 24 hours; saved copies follow their own rules.',
      ],
      keyIdea: 'Send once, fetch many, forget in a day.',
      scene: {
        show: all,
        links: [...post!, ...serve!, { from: 'snap', to: 'memories' }],
        metrics: { UPLOADS: '1', VIEWERS: 'many', EXPIRES: 'usually 24 h' },
      },
    },
  ],
}
