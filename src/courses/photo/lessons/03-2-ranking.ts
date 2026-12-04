import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['bob', 'ig', 'feed', 'rank', 'graph', 'likes', 'posts']
const ask: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'feed' },
  { from: 'ig', to: 'rank', flow: 'control', dashed: true },
]
const signals: Scene['links'] = [
  { from: 'rank', to: 'graph', flow: 'read', dashed: true },
  { from: 'rank', to: 'likes', flow: 'read', dashed: true },
  { from: 'rank', to: 'posts', flow: 'read', dashed: true },
]

export const ranking: Lesson = {
  id: '3.2',
  title: 'How the Feed Is Ranked',
  summary: 'Hundreds of candidate posts, one screen. What Instagram says it looks at, what it predicts, and how you can push back.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['CANDIDATES', 'STEP', 'BOB’S FEED'],
  youWillLearn: [
    'The four groups of signals Instagram names for Feed',
    'The five actions it says it predicts most closely',
    'The controls that change what you see',
  ],
  actors: [
    cast.graph(-2.4, 0.2),
    cast.likes(0, -0.2),
    cast.posts(2.4, 0.2),
    cast.bob(-3, 3.6),
    cast.ig(-0.6, 3.4),
    cast.rank(1.8, 3.6),
    cast.feed(-0.6, 6.8),
  ],
  steps: [
    {
      title: 'Start with candidates',
      badge: 'model',
      body: [
        'Bob opens the app. The candidates (lesson 3.1) are recent posts from accounts he follows; Instagram also mixes in suggested posts from accounts he doesn’t follow.',
        'There are far more of them than Bob will scroll through, so the order decides what he actually sees.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'likes', 'posts', 'rank'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'feed' }],
        chips: [{ id: 'c', at: 'ig', text: 'hundreds of candidates', flow: 'request' }],
        animate: [{ chip: 'c', path: ['feed', 'ig'] }],
        metrics: { CANDIDATES: 'hundreds', STEP: 'gather', 'BOB’S FEED': '—' },
      },
    },
    {
      title: 'The signals',
      badge: 'documented',
      body: ['Instagram says Feed ranking uses thousands of signals. It lists the most important groups, roughly in order:'],
      table: {
        head: ['Signal', 'For example'],
        rows: [
          ['Your activity', 'posts you’ve liked, shared, saved or commented on'],
          ['The post', 'how popular it is, when it was posted'],
          ['The person who posted', 'how often people interacted with them lately'],
          ['Your history with them', 'whether you comment on each other’s posts'],
        ],
      },
      scene: {
        show: all,
        dim: ['feed'],
        links: [...ask!, ...signals!],
        focus: [{ id: 'rank', note: 'Reads signals for each candidate' }],
        metrics: { CANDIDATES: 'hundreds', STEP: 'collect signals', 'BOB’S FEED': '—' },
      },
    },
    {
      title: 'Predictions',
      badge: 'documented',
      body: [
        'From those signals, Instagram makes predictions about each post. It says the five it looks at most closely are how likely Bob is to spend a few seconds on the post, comment on it, like it, share it, and tap the poster’s profile photo.',
      ],
      keyIdea: 'Ranking is a guess about what you’ll do.',
      scene: {
        show: all,
        dim: ['feed', 'graph', 'likes', 'posts'],
        links: ask,
        chips: [{ id: 'p', at: 'rank', text: 'P(like) · P(comment) …', flow: 'control' }],
        focus: [{ id: 'rank', note: 'Five predictions per post' }],
        metrics: { CANDIDATES: 'hundreds', STEP: 'predict', 'BOB’S FEED': '—' },
      },
    },
    {
      title: 'From predictions to an order',
      badge: 'model',
      body: [
        'The predictions are combined into one score per post, and the posts are sorted by score.',
        'How much each prediction counts is Instagram’s choice and changes over time; it doesn’t publish the weights. A post Bob is very likely to comment on can beat one he’d merely like.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'likes', 'posts'],
        links: ask,
        chips: [{ id: 's', at: 'ig', text: 'sorted by score', flow: 'control' }],
        animate: [{ chip: 's', path: ['rank', 'ig'] }],
        metrics: { CANDIDATES: 'scored', STEP: 'sort', 'BOB’S FEED': 'ordered' },
      },
    },
    {
      title: 'Not too much of one thing',
      badge: 'documented',
      body: [
        'A pure sort could put five posts from one friend in a row. Instagram says it tries to avoid showing too many posts from the same person in a row, or too many suggested posts back to back.',
        'Posts that go against its Recommendation Guidelines are allowed on Instagram, but it says it tries not to show them where it recommends content.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'likes', 'posts', 'feed'],
        links: [...ask!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'f', at: 'bob', text: 'mixed, ranked feed', flow: 'response' }],
        animate: [{ chip: 'f', path: ['rank', 'ig', 'bob'] }],
        metrics: { CANDIDATES: 'adjusted', STEP: 'mix', 'BOB’S FEED': 'ready' },
      },
    },
    {
      title: 'Bob can push back',
      badge: 'documented',
      body: [
        'Instagram lists controls that feed back into ranking: mark a suggested post “Not interested”, snooze suggested posts for 30 days, mute or unfollow an account, or add accounts to Favorites (lesson 3.3).',
        'Each one becomes another signal about Bob, used the next time his feed is ranked.',
      ],
      keyIdea: 'Your taps are signals too.',
      scene: {
        show: all,
        dim: ['posts', 'feed'],
        links: [{ from: 'bob', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'graph' }, { from: 'rank', to: 'graph', flow: 'read', dashed: true }],
        chips: [{ id: 'n', at: 'graph', text: 'Not interested', flow: 'control' }],
        animate: [{ chip: 'n', path: ['bob', 'ig', 'graph'] }],
        metrics: { CANDIDATES: '—', STEP: 'feedback', 'BOB’S FEED': 'changes next time' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Gather candidates, read signals about Bob, each post and its author, predict what Bob will do, sort by a combined score, then mix so no one account or suggestion floods the feed. Bob’s own actions feed the next round.',
      ],
      keyIdea: 'Gather, predict, sort, mix.',
      scene: {
        show: all,
        links: [...ask!, ...signals!],
        metrics: { CANDIDATES: 'hundreds', STEP: 'all of them', 'BOB’S FEED': 'ranked' },
      },
    },
  ],
}
