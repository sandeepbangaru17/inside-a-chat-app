import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['bob', 'ig', 'rank', 'posts', 'likes', 'feed']
const base: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'rank', flow: 'control', dashed: true },
]

export const recommendingReels: Lesson = {
  id: '5.3',
  title: 'Recommending Reels',
  summary: 'An endless feed, mostly from strangers. The signals and predictions Instagram says decide which Reel comes next.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['FROM', 'STEP', 'NEXT REEL'],
  youWillLearn: [
    'Where Reels candidates come from',
    'The signals and predictions Instagram lists for Reels',
    'How Reels differ from the main feed',
  ],
  actors: [
    cast.posts(-2.2, 0.2, { label: 'All Reels', sub: 'public, eligible' }),
    cast.likes(1.4, 0, { label: 'Bob’s activity', sub: 'watches · likes · shares' }),
    cast.bob(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.rank(2.6, 3.6),
    cast.feed(0.2, 6.8, { label: 'Shortlist', sub: 'candidate Reels' }),
  ],
  steps: [
    {
      title: 'Mostly from strangers',
      badge: 'documented',
      body: [
        'Bob opens Reels. Instagram says the majority of what he’ll see there comes from accounts he doesn’t follow.',
        'So, like Explore (lesson 3.5), it starts from a huge pool and narrows it to a shortlist before ranking.',
      ],
      scene: {
        show: all,
        dim: ['likes', 'rank'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'feed' }],
        chips: [{ id: 's', at: 'feed', text: 'shortlist', flow: 'control' }],
        animate: [{ chip: 's', path: ['posts', 'ig', 'feed'] }],
        metrics: { FROM: 'mostly strangers', STEP: 'gather', 'NEXT REEL': '—' },
      },
    },
    {
      title: 'The signals',
      badge: 'documented',
      body: ['Instagram lists the most important Reels signals, roughly in order:'],
      table: {
        head: ['Signal', 'For example'],
        rows: [
          ['Your activity', 'Reels you’ve liked, saved, reshared or commented on'],
          ['Your history with the poster', 'whether you’ve interacted with them before'],
          ['The Reel', 'its audio, its visuals, how popular it is'],
          ['The person who posted', 'how popular they are'],
        ],
      },
      scene: {
        show: all,
        dim: ['posts'],
        links: [...base!, { from: 'rank', to: 'likes', flow: 'read', dashed: true }, { from: 'ig', to: 'feed' }],
        focus: [{ id: 'rank', note: 'Reads Bob’s activity' }],
        metrics: { FROM: 'shortlist', STEP: 'signals', 'NEXT REEL': '—' },
      },
    },
    {
      title: 'The predictions',
      badge: 'documented',
      body: [
        'Instagram says it predicts how likely Bob is to reshare a Reel, watch it all the way through, like it, and go to its audio page.',
        'It also asks people in surveys whether a Reel was worth their time or fun, and uses their answers to improve its predictions.',
      ],
      keyIdea: 'Watching to the end is a vote.',
      scene: {
        show: all,
        dim: ['posts', 'likes'],
        links: [...base!, { from: 'ig', to: 'feed' }],
        chips: [{ id: 'p', at: 'rank', text: 'P(reshare) · P(watch to end) …', flow: 'control' }],
        animate: [{ chip: 'p', path: ['feed', 'ig', 'rank'] }],
        metrics: { FROM: 'shortlist', STEP: 'predict', 'NEXT REEL': '—' },
      },
    },
    {
      title: 'One Reel at a time',
      badge: 'model',
      body: [
        'Unlike a feed of posts, Reels play one after another, and each swipe tells the system something: Bob watched this one to the end, skipped that one after a second.',
        'That feedback is fast and plentiful, so the next batch can reflect what Bob did a minute ago.',
      ],
      scene: {
        show: all,
        dim: ['posts', 'feed'],
        links: [...base!, { from: 'ig', to: 'likes' }, { from: 'ig', to: 'bob', flow: 'media', dashed: true }],
        chips: [
          { id: 'w', at: 'likes', text: 'watched to end', flow: 'control' },
          { id: 'n', at: 'bob', text: 'next Reel', flow: 'media' },
        ],
        animate: [{ chip: 'w', path: ['bob', 'ig', 'likes'] }, { chip: 'n', path: ['rank', 'ig', 'bob'] }],
        metrics: { FROM: '—', STEP: 'feedback', 'NEXT REEL': 'ready' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Reels work like Explore with video: a big pool of mostly strangers’ Reels, narrowed and ranked by predictions such as watching to the end and visiting the audio page. Every swipe is a fresh signal, and Reels over 3 minutes stay out of recommendations to new audiences.',
      ],
      keyIdea: 'Every swipe trains the next pick.',
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'feed' }, { from: 'rank', to: 'likes', flow: 'read', dashed: true }],
        metrics: { FROM: 'mostly strangers', STEP: 'gather · predict · show', 'NEXT REEL': 'ranked' },
      },
    },
  ],
}
