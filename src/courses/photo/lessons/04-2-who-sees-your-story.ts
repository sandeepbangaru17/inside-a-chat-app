import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'story', 'graph', 'bob', 'carol']
const base: Scene['links'] = [
  { from: 'ig', to: 'story' },
  { from: 'ig', to: 'graph', flow: 'control', dashed: true },
]

export const whoSeesYourStory: Lesson = {
  id: '4.2',
  title: 'Who Sees Your Story',
  summary: 'Followers, Close Friends, or everyone but one person: each Story carries its own audience, checked every time someone taps.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['AUDIENCE', 'BOB', 'CAROL'],
  youWillLearn: [
    'Who can see a Story by default',
    'How Close Friends works and who is told',
    'What hiding your Story from someone does',
  ],
  actors: [
    cast.story(-2.2, 0.2),
    cast.graph(1.6, 0),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.bob(2.8, 3.4),
    cast.carol(0.6, 6.8),
  ],
  steps: [
    {
      title: 'The default audience',
      badge: 'documented',
      body: [
        'Instagram says the Stories you see are from people you’ve chosen to follow, plus ads. Bob and Carol follow Alice, so her Story appears at the top of their apps.',
        'If Alice’s account is private, those followers are only the people she approved (lesson 1.2).',
      ],
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'bob', flow: 'media', dashed: true }, { from: 'ig', to: 'carol', flow: 'media', dashed: true }],
        chips: [
          { id: 'b', at: 'bob', text: 'Story', flow: 'media' },
          { id: 'c', at: 'carol', text: 'Story', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['story', 'ig', 'bob'] }, { chip: 'c', path: ['story', 'ig', 'carol'] }]],
        metrics: { AUDIENCE: 'followers', BOB: 'sees it', CAROL: 'sees it' },
      },
    },
    {
      title: 'Checked at every tap',
      badge: 'model',
      body: [
        'The Story record carries its audience. Each time someone taps, the servers compare that audience with the social graph: does Carol follow Alice, is she on the list, has Alice hidden it from her?',
        'Because the check happens at view time, a change Alice makes applies to the very next tap.',
      ],
      keyIdea: 'The audience is checked, not copied.',
      scene: {
        show: all,
        dim: ['bob'],
        links: [{ from: 'carol', to: 'ig', flow: 'request', dashed: true }, ...base!],
        chips: [{ id: 'q', at: 'graph', text: 'may Carol see it?', flow: 'control' }],
        animate: [{ chip: 'q', path: ['carol', 'ig', 'graph'] }],
        focus: [{ id: 'graph', note: 'Follows · lists · hidden' }],
        metrics: { AUDIENCE: 'followers', BOB: '—', CAROL: 'being checked' },
      },
    },
    {
      title: 'Close Friends',
      badge: 'documented',
      body: [
        'Alice keeps a Close Friends list with Bob on it. She can share a Story with just that list.',
        'Instagram says no one can ask to be added to someone’s Close Friends. The list is Alice’s alone, stored with her social-graph data, and the Story’s audience becomes “Close Friends”.',
      ],
      scene: {
        show: all,
        dim: ['carol'],
        links: [{ from: 'alice', to: 'ig', flow: 'media', dashed: true }, ...base!, { from: 'ig', to: 'bob', flow: 'media', dashed: true }],
        chips: [{ id: 'cf', at: 'story', text: 'audience: Close Friends', flow: 'control' }],
        animate: [{ chip: 'cf', path: ['alice', 'ig', 'story'] }],
        bubbles: { carol: { text: 'No new Story', muted: true } },
        metrics: { AUDIENCE: 'Close Friends', BOB: 'sees it', CAROL: 'doesn’t' },
      },
    },
    {
      title: 'Nobody is told',
      badge: 'documented',
      body: [
        'Instagram says people aren’t notified when Alice adds them to her Close Friends list or removes them.',
        'Bob only finds out he’s on it by seeing a Close Friends Story. Carol gets no signal that one exists.',
      ],
      scene: {
        show: all,
        dim: ['story'],
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'graph' }],
        chips: [{ id: 'r', at: 'graph', text: 'remove Bob', flow: 'control' }],
        animate: [{ chip: 'r', path: ['alice', 'ig', 'graph'] }],
        focus: [{ id: 'graph', note: 'Changed silently' }],
        metrics: { AUDIENCE: 'Close Friends', BOB: 'not notified', CAROL: 'not notified' },
      },
    },
    {
      title: 'Hiding your Story from someone',
      badge: 'documented',
      body: [
        'Alice can also hide her Story from specific people. She hides it from Carol, who still follows her and still sees her posts.',
        'In this model the graph gains one entry, “Alice hides Stories from Carol”, and Carol’s taps skip Alice’s Stories.',
      ],
      scene: {
        show: all,
        dim: [],
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, ...base!, { from: 'ig', to: 'bob', flow: 'media', dashed: true }],
        chips: [{ id: 'h', at: 'graph', text: 'hide Story: Carol', flow: 'control' }],
        animate: [{ chip: 'h', path: ['alice', 'ig', 'graph'] }],
        bubbles: { carol: { text: 'No Story from Alice', muted: true } },
        metrics: { AUDIENCE: 'followers − Carol', BOB: 'sees it', CAROL: 'doesn’t' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Each Story carries an audience, checked against the social graph at every tap.'],
      table: {
        head: ['Alice chooses', 'Who sees it'],
        rows: [
          ['Default', 'her followers (approved ones, if private)'],
          ['Close Friends', 'only people on her list'],
          ['Hide from Carol', 'everyone above except Carol'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'bob', flow: 'media', dashed: true }, { from: 'ig', to: 'carol', flow: 'media', dashed: true }],
        metrics: { AUDIENCE: 'per Story', BOB: 'depends', CAROL: 'depends' },
      },
    },
  ],
}
