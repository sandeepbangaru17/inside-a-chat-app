import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['bob', 'ig', 'rank', 'posts', 'likes', 'feed']
const base: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'rank', flow: 'control', dashed: true },
]

export const explore: Lesson = {
  id: '3.5',
  title: 'Explore and Suggested Posts',
  summary: 'Posts from accounts you don’t follow, picked from billions. How a recommender narrows a huge pool down to one screen.',
  minutes: 7,
  level: 'Advanced',
  metrics: ['POOL', 'STAGE', 'SHOWN'],
  youWillLearn: [
    'Why recommending is harder than ranking a feed',
    'The four stages Meta described for Explore',
    'What Instagram says Explore predicts',
  ],
  actors: [
    cast.posts(-2.2, 0.2, { label: 'All public posts', sub: 'billions' }),
    cast.likes(1.4, 0, { label: 'Bob’s activity', sub: 'likes · saves · shares' }),
    cast.bob(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.rank(2.6, 3.6),
    cast.feed(0.2, 6.8, { label: 'Shortlist', sub: 'narrowed at each stage' }),
  ],
  steps: [
    {
      title: 'Posts from strangers',
      badge: 'documented',
      body: [
        'Instagram describes Explore as photos and videos it goes out and finds for Bob from accounts he doesn’t yet follow. Suggested posts in his feed also come from accounts he doesn’t follow.',
        'Unlike the feed, there is no follow list to start from. The pool is every eligible public post.',
      ],
      keyIdea: 'No follow list, so the pool is enormous.',
      scene: {
        show: all,
        dim: ['likes', 'rank', 'feed'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'posts' }],
        focus: [{ id: 'posts', note: 'Billions to choose from' }],
        metrics: { POOL: 'billions', STAGE: '—', SHOWN: '—' },
      },
    },
    {
      title: 'A funnel in four stages',
      badge: 'reported',
      body: ['In 2023 Meta’s engineers described Explore as a funnel. Cheap models handle many items; costly models handle few.'],
      table: {
        head: ['Stage', 'What it does'],
        rows: [
          ['Retrieval', 'picks hundreds of relevant items from each source, out of billions'],
          ['First-stage ranking', 'a light model scores thousands of candidates'],
          ['Second-stage ranking', 'a heavier model scores the best 100'],
          ['Final reranking', 'adjusts the order before it is shown'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'feed' }],
        chips: [{ id: 'f', at: 'feed', text: 'billions → thousands → 100', flow: 'control' }],
        animate: [{ chip: 'f', path: ['posts', 'ig', 'feed'] }],
        metrics: { POOL: 'billions', STAGE: 'all four', SHOWN: 'one screen' },
      },
    },
    {
      title: 'Retrieval: two towers',
      badge: 'reported',
      body: [
        'Meta’s post names “Two Towers” networks for retrieval. One part turns Bob into a list of numbers from his activity; the other turns each post into a list of numbers too.',
        'Posts whose numbers sit close to Bob’s are likely matches. The post side can be computed in advance, so finding close matches among billions is fast.',
      ],
      scene: {
        show: all,
        dim: ['rank'],
        links: [{ from: 'ig', to: 'likes' }, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'feed' }],
        chips: [
          { id: 'u', at: 'likes', text: 'Bob → [0.2, 0.9, …]', flow: 'read' },
          { id: 'p', at: 'feed', text: 'nearest posts', flow: 'control' },
        ],
        animate: [{ chip: 'p', path: ['posts', 'ig', 'feed'] }],
        metrics: { POOL: 'billions', STAGE: 'retrieval', SHOWN: '—' },
      },
    },
    {
      title: 'What Explore predicts',
      badge: 'documented',
      body: [
        'Instagram says the most important actions it predicts in Explore are likes, saves and shares.',
        'Its signals, roughly in order: information about the post (such as how quickly people are liking it), Bob’s activity in Explore, his history with the poster, and information about the poster.',
      ],
      scene: {
        show: all,
        dim: ['posts'],
        links: [...base!, { from: 'ig', to: 'feed' }, { from: 'rank', to: 'likes', flow: 'read', dashed: true }],
        chips: [{ id: 'r', at: 'rank', text: 'P(like) · P(save) · P(share)', flow: 'control' }],
        animate: [{ chip: 'r', path: ['feed', 'ig', 'rank'] }],
        metrics: { POOL: 'about 100', STAGE: 'ranking', SHOWN: '—' },
      },
    },
    {
      title: 'Guardrails and controls',
      badge: 'documented',
      body: [
        'Instagram says posts that go against its Recommendation Guidelines can stay on the app but are kept out of places where it recommends content, like Explore.',
        'Bob can mark a suggestion “Not interested” or snooze suggested posts in his feed for 30 days. Like his likes and saves, those choices shape the next round.',
      ],
      keyIdea: 'Allowed on the app isn’t the same as recommended.',
      scene: {
        show: all,
        dim: ['posts'],
        links: [...base!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 's', at: 'bob', text: 'Explore grid', flow: 'response' }],
        animate: [{ chip: 's', path: ['rank', 'ig', 'bob'] }],
        metrics: { POOL: '—', STAGE: 'final reranking', SHOWN: 'a screen of posts' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Recommending means searching a pool of billions, so the work is a funnel: fast retrieval, a light ranker, a heavy ranker on the best 100, then final adjustments. Bob’s likes, saves, shares and “Not interested” taps steer every stage.',
        'Lesson 5.3 applies the same idea to Reels.',
      ],
      keyIdea: 'Narrow cheaply, then rank carefully.',
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'feed' }, { from: 'rank', to: 'likes', flow: 'read', dashed: true }],
        metrics: { POOL: 'billions', STAGE: 'four stages', SHOWN: 'a screen' },
      },
    },
  ],
}
