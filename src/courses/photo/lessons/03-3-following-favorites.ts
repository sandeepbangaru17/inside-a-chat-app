import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['bob', 'ig', 'feed', 'rank', 'graph']
const base: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'feed' },
]

export const followingFavorites: Lesson = {
  id: '3.3',
  title: 'Following and Favorites',
  summary: 'The same candidate posts, ordered by time instead of by prediction, and a short list of people who always come first.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['VIEW', 'ORDER', 'TIME SPAN'],
  youWillLearn: [
    'What the Following view shows',
    'Why a chronological feed is simpler to build',
    'What Favorites change',
  ],
  actors: [
    cast.graph(-2.2, 0.2),
    cast.rank(1.6, 0),
    cast.bob(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.feed(2.4, 3.6),
  ],
  steps: [
    {
      title: 'A feed in time order',
      badge: 'documented',
      body: [
        'Besides the ranked home feed, Instagram offers a Following view. It says Following shows the last 30 days of posts from accounts Bob follows, in chronological order.',
        'No predictions, no suggested posts from strangers: newest first.',
      ],
      scene: {
        show: all,
        dim: ['rank', 'graph'],
        links: [...base!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'f', at: 'bob', text: 'newest first', flow: 'response' }],
        animate: [{ chip: 'f', path: ['feed', 'ig', 'bob'] }],
        metrics: { VIEW: 'Following', ORDER: 'time', 'TIME SPAN': '30 days' },
      },
    },
    {
      title: 'Same candidates, simpler sort',
      badge: 'model',
      body: [
        'In system terms, Following can use the same candidate list as the home feed. It skips the ranking step: sort by post time, drop anything older than 30 days, and leave out suggestions.',
        'Post IDs that begin with the time (lesson 2.1) make that sort cheap.',
      ],
      keyIdea: 'Chronological is ranking with one signal: time.',
      scene: {
        show: all,
        dim: ['graph'],
        links: base,
        chips: [{ id: 's', at: 'feed', text: 'sort by time · ≤ 30 days', flow: 'control' }],
        focus: [{ id: 'rank', note: 'Skipped for Following' }],
        metrics: { VIEW: 'Following', ORDER: 'time', 'TIME SPAN': '30 days' },
      },
    },
    {
      title: 'Favorites',
      badge: 'documented',
      body: [
        'Bob marks a few close friends as Favorites. Instagram says new posts from Favorites appear higher in his Feed.',
        'In this model, the list is stored with Bob’s other social-graph data, and ranking reads it as one more signal, a strong one.',
      ],
      scene: {
        show: all,
        dim: ['feed'],
        links: [{ from: 'bob', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'graph' }],
        chips: [{ id: 'v', at: 'graph', text: 'Favorites: Alice, Carol', flow: 'control' }],
        animate: [{ chip: 'v', path: ['bob', 'ig', 'graph'] }],
        focus: [{ id: 'graph', note: 'Bob’s Favorites list' }],
        metrics: { VIEW: 'home', ORDER: 'ranked', 'TIME SPAN': '—' },
      },
    },
    {
      title: 'Favorites first',
      badge: 'model',
      body: [
        'Next time Bob’s feed is ranked, the ranking step reads his Favorites and lifts new posts from those accounts above the rest.',
        'Alice doesn’t know she’s on Bob’s list; it changes only Bob’s view.',
      ],
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'rank', flow: 'control', dashed: true }, { from: 'rank', to: 'graph', flow: 'read', dashed: true }],
        chips: [{ id: 'u', at: 'bob', text: 'Alice’s post on top', flow: 'response' }],
        animate: [{ chip: 'u', path: ['rank', 'ig', 'bob'] }],
        metrics: { VIEW: 'home', ORDER: 'ranked · Favorites up', 'TIME SPAN': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Three ways to see the same posts:'],
      table: {
        head: ['View', 'Order', 'Includes'],
        rows: [
          ['Home feed', 'ranked by prediction', 'followed accounts and suggestions'],
          ['Following', 'newest first', 'followed accounts, last 30 days'],
          ['Favorites', 'higher in Feed', 'accounts Bob picked'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'rank', flow: 'control', dashed: true }, { from: 'ig', to: 'graph' }],
        metrics: { VIEW: 'home · Following · Favorites', ORDER: 'ranked or by time', 'TIME SPAN': '30 days for Following' },
      },
    },
  ],
}
