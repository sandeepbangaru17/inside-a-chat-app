import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'likes', 'rank', 'archive', 'direct', 'account']
const base: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'likes' },
  { from: 'rank', to: 'likes', flow: 'read', dashed: true },
]

export const whatMetaUses: Lesson = {
  id: '9.1',
  title: 'What Meta Uses',
  summary: 'Your activity shapes what you see, including ads, and since December 2025 so do your chats with Meta AI. What Meta has said, and what it hasn’t.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['DATA', 'USED FOR', 'SAID BY META'],
  youWillLearn: [
    'Which of your data feeds recommendations and ads',
    'What changed on 16 December 2025',
    'Where Meta’s statements stop',
  ],
  actors: [
    cast.likes(-2.4, 0.2, { label: 'Your activity', sub: 'likes · follows · views' }),
    cast.rank(0, -0.2, { label: 'Recommendations and ads', sub: 'chooses what you see' }),
    cast.account(2.4, 0.2, { label: 'Accounts Centre', sub: 'linked Meta accounts' }),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.archive(2.6, 3.6, { label: 'Meta AI chats', sub: 'talks with the assistant' }),
    cast.direct(-0.4, 6.8),
  ],
  steps: [
    {
      title: 'Activity shapes what you see',
      badge: 'documented',
      body: [
        'Everything Alice likes, follows, saves, shares and watches is recorded (lesson 7.1). Instagram says her activity is the most important signal for ranking her feed.',
        'The same records feed Explore and Reels recommendations. This is the trade at the heart of the app: what you do teaches it what to show you.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'direct', 'account'],
        links: base,
        chips: [{ id: 'a', at: 'likes', text: 'liked 3 hiking posts', flow: 'control' }],
        animate: [{ chip: 'a', path: ['alice', 'ig', 'likes'] }],
        metrics: { DATA: 'activity', 'USED FOR': 'ranking', 'SAID BY META': 'yes' },
      },
    },
    {
      title: 'Ads too',
      badge: 'documented',
      body: [
        'Meta’s Privacy Policy says it uses the information it has about you to personalise ads as well as content.',
        'Ads are chosen by the same kind of prediction as posts: which one is Alice most likely to care about, using what she has done on Meta’s apps.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'direct'],
        links: [...base!, { from: 'rank', to: 'account', flow: 'read', dashed: true }, { from: 'ig', to: 'alice', flow: 'response', dashed: true }],
        chips: [{ id: 'd', at: 'alice', text: 'ad: hiking boots', flow: 'response' }],
        animate: [{ chip: 'd', path: ['rank', 'ig', 'alice'] }],
        metrics: { DATA: 'activity', 'USED FOR': 'ads', 'SAID BY META': 'yes' },
      },
    },
    {
      title: 'Meta AI conversations',
      badge: 'documented',
      body: [
        'In October 2025 Meta announced that, from 16 December 2025, it would use people’s interactions with Meta AI to personalise the content and ads they see, in most regions.',
        'It applies across accounts Alice has added to the same Accounts Centre. A chat with the assistant about hiking can now shape her feed and her ads.',
      ],
      keyIdea: 'Talking to the assistant is activity too.',
      scene: {
        show: all,
        dim: ['direct'],
        links: [...base!, { from: 'ig', to: 'archive' }, { from: 'rank', to: 'archive', flow: 'read', dashed: true }],
        chips: [{ id: 'm', at: 'archive', text: '“plan a hiking trip”', flow: 'request' }],
        animate: [{ chip: 'm', path: ['alice', 'ig', 'archive'] }],
        metrics: { DATA: 'Meta AI chats', 'USED FOR': 'content and ads', 'SAID BY META': 'from 16 Dec 2025' },
      },
    },
    {
      title: 'Sensitive topics',
      badge: 'documented',
      body: [
        'Meta says it doesn’t use certain topics to show people ads, even when they come up in conversations with Meta AI: religious views, sexual orientation, political views, health, racial or ethnic origin, philosophical beliefs and trade union membership.',
        'Note what that statement covers: ads.',
      ],
      scene: {
        show: all,
        dim: ['direct', 'likes'],
        links: [{ from: 'rank', to: 'archive', flow: 'read', dashed: true }],
        chips: [{ id: 's', at: 'archive', text: 'health question', flow: 'danger' }],
        focus: [{ id: 'rank', note: 'Not used to choose ads' }],
        metrics: { DATA: 'sensitive topics', 'USED FOR': 'not ads', 'SAID BY META': 'yes' },
      },
    },
    {
      title: 'Messages: no statement either way',
      badge: 'model',
      body: [
        'Are the contents of Alice’s Instagram messages used for ads? The official pages reviewed for this course don’t say, so the course makes no claim either way.',
        'What is documented: Instagram chats are no longer end-to-end encrypted (lesson 6.5), so Instagram’s systems can technically read them. Policy, not cryptography, decides how they’re used.',
      ],
      keyIdea: 'No official statement, so no claim.',
      scene: {
        show: all,
        dim: ['likes', 'archive', 'account'],
        links: [{ from: 'ig', to: 'direct' }, { from: 'rank', to: 'direct', dashed: true }],
        focus: [{ id: 'direct', note: 'Readable; use not stated' }],
        metrics: { DATA: 'messages', 'USED FOR': 'not stated', 'SAID BY META': 'no statement found' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['What Meta has said about using your data:'],
      table: {
        head: ['Data', 'Used for', 'Source'],
        rows: [
          ['Your activity', 'ranking content and ads', 'Ranking explainer; Privacy Policy'],
          ['Meta AI chats', 'content and ads, from 16 Dec 2025', 'Meta newsroom'],
          ['Public archived Stories', 'improving AI at Meta', 'Help Center (lesson 4.1)'],
          ['Message contents', 'no official statement found', '—'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'archive' }, { from: 'ig', to: 'direct' }],
        metrics: { DATA: 'many kinds', 'USED FOR': 'content and ads', 'SAID BY META': 'mostly' },
      },
    },
  ],
}
