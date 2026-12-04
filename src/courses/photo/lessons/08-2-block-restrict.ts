import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'graph', 'direct', 'likes', 'bob']
const base: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'control', dashed: true },
  { from: 'ig', to: 'graph' },
]

export const blockRestrict: Lesson = {
  id: '8.2',
  title: 'Block, Restrict, Hidden Words',
  summary: 'Three ways to keep someone at a distance, each with different effects, and none of them announced to the other person.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['ACTION', 'BOB IS TOLD', 'BOB CAN'],
  youWillLearn: [
    'What blocking removes and what it stops',
    'How restrict hides someone without them knowing',
    'Where Hidden Words fits in',
  ],
  actors: [
    cast.graph(-2.4, 0.2),
    cast.direct(0, -0.2),
    cast.likes(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6),
  ],
  steps: [
    {
      title: 'Blocking',
      badge: 'documented',
      body: [
        'Alice blocks Bob. Instagram says people aren’t notified when you block them.',
        'She can block his existing accounts and any new ones he creates. In the graph, that’s a “blocked” entry checked on almost every request Bob makes about Alice.',
      ],
      scene: {
        show: all,
        dim: ['direct', 'likes'],
        links: base,
        chips: [{ id: 'b', at: 'graph', text: 'Alice blocks Bob', flow: 'danger' }],
        animate: [{ chip: 'b', path: ['alice', 'ig', 'graph'] }],
        metrics: { ACTION: 'block', 'BOB IS TOLD': 'no', 'BOB CAN': '—' },
      },
    },
    {
      title: 'What a block removes',
      badge: 'documented',
      body: [
        'Bob’s likes and comments are removed from Alice’s photos and videos, and unblocking won’t restore them. He can’t mention or tag her.',
        'Their old chat stays in Alice’s inbox, but Bob’s new messages aren’t delivered, and Instagram says they won’t be delivered later even if she unblocks him.',
      ],
      keyIdea: 'A block deletes some things for good.',
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'likes', flow: 'danger' }, { from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'direct' }],
        chips: [
          { id: 'l', at: 'likes', text: 'Bob’s likes, comments', flow: 'danger', erased: true },
          { id: 'm', at: 'direct', text: 'Bob’s new message', flow: 'danger', erased: true },
        ],
        metrics: { ACTION: 'block', 'BOB IS TOLD': 'no', 'BOB CAN': 'not reach Alice' },
      },
    },
    {
      title: 'Restricting',
      badge: 'documented',
      body: [
        'Blocking can feel drastic, so Instagram offers restrict. Alice restricts Bob instead.',
        'His chat with her moves to her message requests, and she can read his messages without him knowing. He can’t see when she’s online or whether she’s read his messages.',
      ],
      scene: {
        show: all,
        dim: ['likes'],
        links: [...base!, { from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'direct' }],
        chips: [{ id: 'r', at: 'direct', text: 'Bob → requests', flow: 'control' }],
        animate: [{ chip: 'r', path: ['bob', 'ig', 'direct'] }],
        bubbles: { bob: { text: 'No “Seen”, no “Active”', muted: true } },
        metrics: { ACTION: 'restrict', 'BOB IS TOLD': 'no', 'BOB CAN': 'message, unseen' },
      },
    },
    {
      title: 'Restricted comments',
      badge: 'documented',
      body: [
        'Bob comments on Alice’s post. Instagram says a restricted person’s new comments are visible only to them, until Alice approves one.',
        'To Bob, the comment looks posted. To everyone else, it isn’t there. Alice gets no notifications for his comments.',
      ],
      keyIdea: 'Restrict is a one-way mirror.',
      scene: {
        show: all,
        dim: ['direct'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'likes' }, { from: 'ig', to: 'graph' }],
        chips: [{ id: 'c', at: 'likes', text: 'comment · only Bob sees', flow: 'control' }],
        animate: [{ chip: 'c', path: ['bob', 'ig', 'likes'] }],
        metrics: { ACTION: 'restrict', 'BOB IS TOLD': 'no', 'BOB CAN': 'see his own comment' },
      },
    },
    {
      title: 'Hidden Words',
      badge: 'documented',
      body: [
        'Hidden Words works on words, not people. Instagram says it hides comments with offensive words and phrases by default, and Alice can add her own list.',
        'The person who wrote the comment isn’t told it was hidden.',
      ],
      scene: {
        show: all,
        dim: ['direct', 'graph'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'likes' }],
        chips: [{ id: 'h', at: 'likes', text: 'offensive comment', flow: 'danger', erased: true }],
        focus: [{ id: 'likes', note: 'Filtered by word lists' }],
        metrics: { ACTION: 'Hidden Words', 'BOB IS TOLD': 'no', 'BOB CAN': 'comment, hidden' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['None of the three tells the other person.'],
      table: {
        head: ['', 'Block', 'Restrict', 'Hidden Words'],
        rows: [
          ['Aimed at', 'a person', 'a person', 'words'],
          ['Messages', 'not delivered, ever', 'go to requests', '—'],
          ['Comments', 'removed', 'only they see them', 'hidden'],
          ['They’re told', 'no', 'no', 'no'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'direct' }, { from: 'ig', to: 'likes' }],
        metrics: { ACTION: 'three tools', 'BOB IS TOLD': 'never', 'BOB CAN': 'depends' },
      },
    },
  ],
}
