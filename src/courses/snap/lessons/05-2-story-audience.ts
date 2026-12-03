import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const stranger: ActorDef = { id: 'dan', kind: 'phone', label: 'A stranger', tone: 'secondary', ...at(3.2, 6.4) }
const all = ['alice', 'snap', 'story', 'friends', 'bob', 'carol', 'dan']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'story' },
  { from: 'snap', to: 'friends', flow: 'control', dashed: true },
]
const ask = (id: string, flow: 'media' | 'danger' = 'media') => ({ from: id, to: 'snap', flow, dashed: true })

export const storyAudience: Lesson = {
  id: '5.2',
  title: 'Who Can See Your Story',
  summary: 'Friends, a custom list, or everyone: the audience is a rule the servers check on every view.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['AUDIENCE', 'BOB', 'CAROL · STRANGER'],
  youWillLearn: [
    'The audience options for a Story',
    'Where the audience is enforced',
    'What a screenshot notice can and can’t do',
  ],
  actors: [
    cast.friends(-2.2, 0.4),
    cast.story(2.2, 0.4),
    cast.alice(-3.2, 3.4),
    cast.snap(0, 3),
    cast.bob(-1.2, 6.6, { label: "Bob's phone" }),
    cast.carol(1, 6.8, { label: "Carol's phone" }),
    stranger,
  ],
  steps: [
    {
      title: 'My Story · Friends',
      badge: 'documented',
      body: [
        'Posting to My Story · Friends shares the Story with Alice’s friends. Bob and Carol are friends, so both can watch it.',
        'Someone who isn’t her friend doesn’t see it at all.',
      ],
      scene: {
        show: all,
        links: [...base!, ask('bob'), ask('carol'), ask('dan', 'danger')],
        chips: [
          { id: 'b', at: 'bob', text: 'Story', flow: 'media' },
          { id: 'c', at: 'carol', text: 'Story', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['story', 'snap', 'bob'] }, { chip: 'c', path: ['story', 'snap', 'carol'] }]],
        dim: ['dan'],
        metrics: { AUDIENCE: 'friends', BOB: 'sees it', 'CAROL · STRANGER': 'sees it · no' },
      },
    },
    {
      title: 'Custom lists and Private Stories',
      badge: 'documented',
      body: [
        'Alice can narrow the audience. With Custom she hides her Story from particular friends, here Carol.',
        'A Private Story goes further: Alice picks exactly who can see it, and only they can.',
      ],
      keyIdea: 'The audience is a list Alice controls.',
      scene: {
        show: all,
        links: [...base!, ask('bob'), ask('carol', 'danger')],
        chips: [{ id: 'b', at: 'bob', text: 'Story', flow: 'media' }],
        animate: [{ chip: 'b', path: ['story', 'snap', 'bob'] }],
        dim: ['carol', 'dan'],
        focus: [{ id: 'carol', note: 'Hidden from Carol' }],
        metrics: { AUDIENCE: 'custom', BOB: 'sees it', 'CAROL · STRANGER': 'no · no' },
      },
    },
    {
      title: 'My Story · Public',
      badge: 'documented',
      body: [
        'Posting to My Story · Public opens it to everyone, including people Alice doesn’t know. Public Stories can also appear on her Public Profile.',
        'Snap notes that for public Stories it may keep some data about the snap for up to 30 days, even after the Story itself expires.',
      ],
      scene: {
        show: all,
        links: [...base!, ask('bob'), ask('carol'), ask('dan')],
        chips: [{ id: 'd', at: 'dan', text: 'Story', flow: 'media' }],
        animate: [{ chip: 'd', path: ['story', 'snap', 'dan'] }],
        focus: [{ id: 'dan', note: 'Public: anyone' }],
        metrics: { AUDIENCE: 'public', BOB: 'sees it', 'CAROL · STRANGER': 'sees it · sees it' },
      },
    },
    {
      title: 'Checked on every view',
      badge: 'model',
      body: [
        'The audience isn’t a list of copies sent out; it is a rule stored with the Story. Each time a phone asks for the Story, the servers check the rule against the friend graph and Alice’s list.',
        'That is why changing the audience, or removing a friend, takes effect for the next view.',
      ],
      keyIdea: 'Pull-based sharing lets the server decide each time.',
      scene: {
        show: all,
        links: [...base!, ask('carol', 'danger')],
        chips: [{ id: 'q', at: 'snap', text: 'Carol allowed? no', flow: 'control' }],
        animate: [{ chip: 'q', path: ['carol', 'snap', 'friends', 'snap'] }],
        focus: [{ id: 'snap', note: 'Rule checked per request' }],
        dim: ['dan'],
        metrics: { AUDIENCE: 'custom', BOB: 'allowed', 'CAROL · STRANGER': 'refused · refused' },
      },
    },
    {
      title: 'Screenshots',
      badge: 'documented',
      body: [
        'In her view list, Alice can see if someone took a screenshot of her Story.',
        'But Snap is clear that anyone who can see a Story can always screenshot or screen record it. The audience decides who sees it, not what they keep.',
      ],
      scene: {
        show: all,
        links: [...base!, ask('bob')],
        chips: [{ id: 's', at: 'alice', text: 'Bob took a screenshot', flow: 'control' }],
        animate: [{ chip: 's', path: ['bob', 'snap', 'alice'] }],
        dim: ['carol', 'dan'],
        bubbles: { alice: { text: '1 screenshot' } },
        metrics: { AUDIENCE: 'friends', BOB: 'kept a copy', 'CAROL · STRANGER': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A Story’s audience is friends, a custom list, a Private Story’s members, or everyone. The servers enforce it each time someone asks to watch.',
        'Screenshots are reported, but they can’t be prevented.',
      ],
      keyIdea: 'Choose the audience as if they could keep it.',
      scene: {
        show: all,
        links: [...base!, ask('bob'), ask('carol'), ask('dan')],
        metrics: { AUDIENCE: 'your choice', BOB: 'per rule', 'CAROL · STRANGER': 'per rule' },
      },
    },
  ],
}
