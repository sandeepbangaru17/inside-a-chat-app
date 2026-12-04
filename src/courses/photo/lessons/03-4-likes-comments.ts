import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['bob', 'carol', 'ig', 'likes', 'posts', 'push', 'alice']
const like: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'control', dashed: true },
  { from: 'carol', to: 'ig', flow: 'control', dashed: true },
  { from: 'ig', to: 'likes' },
  { from: 'ig', to: 'posts' },
]

export const likesComments: Lesson = {
  id: '3.4',
  title: 'Likes and Comments',
  summary: 'A tap on a heart is the smallest thing you can write to Instagram. Millions of them on one post make it a scaling problem.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['LIKES', 'COUNT SHOWN', 'ALICE TOLD'],
  youWillLearn: [
    'What a like writes, and why counting is hard',
    'Why notifications get bundled',
    'The controls for like counts and comments',
  ],
  actors: [
    cast.likes(-2.2, 0.2),
    cast.posts(1.4, 0),
    cast.bob(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.alice(2.8, 3.6),
    cast.carol(-2.4, 6.8),
    cast.push(0.6, 6.8),
  ],
  steps: [
    {
      title: 'A like is a tiny write',
      badge: 'model',
      body: [
        'Bob taps the heart on Alice’s post. The servers store one small fact: Bob likes post #1. Storing it as a pair means Bob can’t like the same post twice, and unliking deletes the pair.',
        'The heart turns red on Bob’s screen at once; the app doesn’t wait for the server to answer.',
      ],
      scene: {
        show: all,
        dim: ['carol', 'push', 'alice', 'posts'],
        links: [{ from: 'bob', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'likes' }],
        chips: [{ id: 'l', at: 'likes', text: 'Bob ♥ post #1', flow: 'control' }],
        animate: [{ chip: 'l', path: ['bob', 'ig', 'likes'] }],
        metrics: { LIKES: '1', 'COUNT SHOWN': '1', 'ALICE TOLD': '—' },
      },
    },
    {
      title: 'Counting at scale',
      badge: 'model',
      body: [
        'A popular post can collect millions of likes. Counting millions of rows every time someone views the post would be far too slow.',
        'So systems keep a counter alongside the post and add one for each like. Under heavy load the count is often split into pieces that are added up when read, so it may lag by a few likes.',
      ],
      keyIdea: 'Store the count; don’t recount.',
      scene: {
        show: all,
        dim: ['push', 'alice'],
        links: like,
        chips: [
          { id: 'b', at: 'likes', text: '+1', flow: 'control' },
          { id: 'c', at: 'posts', text: 'count: 1,204,311', flow: 'control' },
        ],
        animate: [[{ chip: 'b', path: ['bob', 'ig', 'likes'] }, { chip: 'c', path: ['carol', 'ig', 'posts'] }]],
        focus: [{ id: 'posts', note: 'Counter kept with the post' }],
        metrics: { LIKES: 'millions', 'COUNT SHOWN': 'close to exact', 'ALICE TOLD': '—' },
      },
    },
    {
      title: 'Telling Alice',
      badge: 'model',
      body: [
        'Alice gets a notification through the push service. If thousands of people like her post in an hour, one notification each would be useless noise.',
        'So notifications are grouped: “Bob, Carol and 2,000 others liked your post.”',
      ],
      scene: {
        show: all,
        dim: ['posts'],
        links: [...like!, { from: 'ig', to: 'push', dashed: true }, { from: 'push', to: 'alice', dashed: true }],
        chips: [{ id: 'n', at: 'alice', text: 'Bob, Carol and 2,000 others', flow: 'response' }],
        animate: [{ chip: 'n', path: ['ig', 'push', 'alice'] }],
        metrics: { LIKES: 'thousands', 'COUNT SHOWN': '—', 'ALICE TOLD': 'one grouped notice' },
      },
    },
    {
      title: 'Hiding like counts',
      badge: 'documented',
      body: [
        'Instagram lets people hide like counts: on posts from others they see, and on their own posts.',
        'The likes themselves are still stored, one pair each. Hiding the count only changes what the app displays.',
      ],
      keyIdea: 'Hidden on screen, still stored.',
      scene: {
        show: all,
        dim: ['push', 'carol'],
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'h', at: 'posts', text: 'hide count', flow: 'control' }],
        animate: [{ chip: 'h', path: ['alice', 'ig', 'posts'] }],
        bubbles: { bob: { text: 'Liked by Carol and others', muted: true } },
        metrics: { LIKES: 'stored', 'COUNT SHOWN': 'hidden', 'ALICE TOLD': '—' },
      },
    },
    {
      title: 'Comments and Hidden Words',
      badge: 'documented',
      body: [
        'A comment is a longer write: text attached to the post. Instagram lets Alice turn comments off for a post.',
        'Its Hidden Words filter hides comments with offensive words and phrases; that filter is on by default, and the commenter isn’t told. Alice can add her own words to the list.',
      ],
      scene: {
        show: all,
        dim: ['push', 'bob'],
        links: [{ from: 'carol', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'likes' }],
        chips: [{ id: 'x', at: 'likes', text: 'offensive comment', flow: 'danger', erased: true }],
        animate: [{ chip: 'x', path: ['carol', 'ig', 'likes'] }],
        focus: [{ id: 'likes', note: 'Hidden Words filter' }],
        metrics: { LIKES: '—', 'COUNT SHOWN': '—', 'ALICE TOLD': 'not shown it' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A like is a tiny pair (who, which post). Popular posts need stored counters instead of recounting, and grouped notifications instead of floods. Hiding counts changes the display, not the data; Hidden Words keeps unwanted comments off the post.',
      ],
      scene: {
        show: all,
        links: [...like!, { from: 'ig', to: 'push', dashed: true }],
        metrics: { LIKES: 'pairs + counter', 'COUNT SHOWN': 'or hidden', 'ALICE TOLD': 'grouped' },
      },
    },
  ],
}
