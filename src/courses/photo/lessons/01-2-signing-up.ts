import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'bob', 'carol', 'account', 'graph', 'push']
const base: Scene['links'] = [
  { from: 'ig', to: 'account' },
  { from: 'ig', to: 'graph' },
]

export const signingUp: Lesson = {
  id: '1.2',
  title: 'Signing Up and Following',
  summary: 'An account, a follow, a follow request: how the social graph gets built one arrow at a time.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['ACCOUNT', 'GRAPH', 'BOB SEES'],
  youWillLearn: [
    'What is stored when you sign up',
    'Why following is one-way',
    'How a private account changes a follow',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.graph(1.4, 0),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.8, 3.4),
    cast.push(0.4, 6.6),
    cast.carol(-2.6, 6.8, { label: 'Teen’s phone' }),
  ],
  steps: [
    {
      title: 'Creating an account',
      badge: 'model',
      body: [
        'Alice signs up with an email address or phone number, a username, a password and her birthday.',
        'The servers store this as her account. The birthday matters: under-18s get different defaults, as step 5 shows.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'carol', 'push', 'graph'],
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, ...base!],
        chips: [{ id: 'a', at: 'account', text: 'alice · birthday', flow: 'request' }],
        animate: [{ chip: 'a', path: ['alice', 'ig', 'account'] }],
        metrics: { ACCOUNT: 'created', GRAPH: 'empty', 'BOB SEES': '—' },
      },
    },
    {
      title: 'Following is one-way',
      badge: 'model',
      body: [
        'Bob taps Follow on Alice’s profile. The social graph gets one arrow: Bob → Alice. Alice doesn’t have to follow him back.',
        'That one-way arrow is the big difference from a friends list. It lets one account have millions of followers who never hear back.',
      ],
      keyIdea: 'A follow is an arrow, not a handshake.',
      scene: {
        show: all,
        dim: ['carol', 'account'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, ...base!, { from: 'ig', to: 'push', dashed: true }, { from: 'push', to: 'alice', dashed: true }],
        chips: [
          { id: 'f', at: 'graph', text: 'Bob → Alice', flow: 'control' },
          { id: 'n', at: 'alice', text: 'Bob followed you', flow: 'response' },
        ],
        animate: [{ chip: 'f', path: ['bob', 'ig', 'graph'] }, { chip: 'n', path: ['ig', 'push', 'alice'] }],
        metrics: { ACCOUNT: 'public', GRAPH: 'Bob → Alice', 'BOB SEES': 'Alice’s posts' },
      },
    },
    {
      title: 'A private account: follow requests',
      badge: 'documented',
      body: [
        'If Alice’s account is private, Instagram says only people she approves can follow her and see her posts.',
        'So Bob’s tap becomes a request. Until Alice approves it, the graph holds “Bob requested Alice”, and Bob can find her profile but not see her posts.',
      ],
      scene: {
        show: all,
        dim: ['carol', 'account'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, ...base!, { from: 'ig', to: 'alice', flow: 'control', dashed: true }],
        chips: [{ id: 'r', at: 'alice', text: 'Bob wants to follow you', flow: 'control' }],
        animate: [{ chip: 'r', path: ['bob', 'ig', 'alice'] }],
        focus: [{ id: 'graph', note: 'Pending: Bob → Alice' }],
        bubbles: { bob: { text: 'Requested', muted: true } },
        metrics: { ACCOUNT: 'private', GRAPH: 'request pending', 'BOB SEES': 'profile only' },
      },
    },
    {
      title: 'Approved',
      badge: 'documented',
      body: [
        'Alice approves. The pending request becomes a real follow, and from now on Bob can see her posts and Stories.',
        'If she later removes him as a follower, the arrow is deleted and he can no longer see her posts.',
      ],
      scene: {
        show: all,
        dim: ['carol', 'account'],
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, ...base!],
        chips: [{ id: 'ok', at: 'graph', text: 'Bob → Alice ✓', flow: 'control' }],
        animate: [{ chip: 'ok', path: ['alice', 'ig', 'graph'] }],
        metrics: { ACCOUNT: 'private', GRAPH: 'Bob → Alice', 'BOB SEES': 'posts and Stories' },
      },
    },
    {
      title: 'Under 18: private by default',
      badge: 'documented',
      body: [
        'Instagram says accounts of people under 18 are private by default, and Teen Accounts must accept new followers.',
        'Teens also get the strictest messaging settings. Module 08 covers Teen Accounts in full.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'push'],
        links: [{ from: 'carol', to: 'ig', flow: 'request', dashed: true }, ...base!],
        chips: [{ id: 't', at: 'account', text: 'age 15 · private', flow: 'control' }],
        animate: [{ chip: 't', path: ['carol', 'ig', 'account'] }],
        focus: [{ id: 'account', note: 'Private by default' }],
        metrics: { ACCOUNT: 'teen · private', GRAPH: 'approval needed', 'BOB SEES': '—' },
      },
    },
    {
      title: 'Checked on every request',
      badge: 'model',
      body: [
        'The graph isn’t just a list for the profile page. Every time Bob opens the app, the servers use it to decide what he may see and what goes into his feed.',
        'Follow, unfollow, block and approve all change the same arrows, so the next request already sees the new answer.',
      ],
      keyIdea: 'The graph is the gatekeeper.',
      scene: {
        show: all,
        dim: ['carol', 'push', 'account'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'graph', flow: 'control', dashed: true }],
        focus: [{ id: 'graph', note: 'Who may see what' }],
        metrics: { ACCOUNT: '—', GRAPH: 'read on every request', 'BOB SEES': 'what the graph allows' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'An account is a record; a follow is a one-way arrow in the social graph. A private account turns the arrow into a request until it is approved, and under-18s start private.',
        'Next: what happens when the app opens and asks for a feed.',
      ],
      scene: {
        show: all,
        links: [...base!, { from: 'bob', to: 'ig', dashed: true }, { from: 'ig', to: 'push', dashed: true }],
        metrics: { ACCOUNT: 'public or private', GRAPH: 'follows and requests', 'BOB SEES': 'what Alice allows' },
      },
    },
  ],
}
