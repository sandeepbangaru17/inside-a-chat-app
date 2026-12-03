import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const toSnap = { from: 'alice', to: 'snap', flow: 'request' as const, dashed: true }
const toBob = { from: 'snap', to: 'bob', flow: 'request' as const, dashed: true }

export const signingUp: Lesson = {
  id: '1.2',
  title: 'Signing Up and Adding Friends',
  summary: 'An account, a friend graph, and the check that runs on every single send.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['ACCOUNT', 'FRIENDS', 'CAN BOB SEND?'],
  youWillLearn: [
    'What Snap stores when you sign up',
    'How a friendship is recorded on the server',
    'Why strangers can’t send you snaps by default',
  ],
  actors: [
    cast.account(-2.1, 0.2),
    cast.friends(2.1, 0.2),
    cast.alice(-2.6, 3.4),
    cast.snap(0, 3),
    cast.bob(2.6, 3.4),
    cast.carol(0, 6.6, { label: 'A stranger', tone: 'secondary' }),
  ],
  steps: [
    {
      title: 'Create an account',
      badge: 'documented',
      body: [
        'Alice picks a username and enters her birthday, plus a phone number or email address.',
        'This is account information: Snap keeps it for as long as it needs it to run the account. The birthday matters later, because teens get stricter default settings.',
      ],
      keyIdea: 'Your account is kept; your snaps are not.',
      scene: {
        show: ['alice', 'snap', 'account'],
        links: [toSnap, { from: 'snap', to: 'account', flow: 'request', dashed: true }],
        chips: [{ id: 'acct', at: 'account', text: 'alice_23 · birthday · email', flow: 'request' }],
        animate: [{ chip: 'acct', path: ['alice', 'snap', 'account'] }],
        metrics: { ACCOUNT: 'created', FRIENDS: '0', 'CAN BOB SEND?': '—' },
      },
    },
    {
      title: 'Prove it’s you',
      badge: 'model',
      body: [
        'To confirm the phone number or email, the server sends a one-time code and Alice types it back.',
        'Later, the same contact details help her recover the account if she forgets her password.',
      ],
      keyIdea: 'A code you can receive proves you own the number.',
      scene: {
        show: ['alice', 'snap', 'account'],
        links: [toSnap, { from: 'snap', to: 'account' }],
        chips: [
          { id: 'code', at: 'alice', text: 'code 482 913', flow: 'control' },
          { id: 'ok', at: 'snap', text: '482 913', flow: 'control' },
        ],
        animate: [{ chip: 'code', path: ['snap', 'alice'] }, { chip: 'ok', path: ['alice', 'snap'] }],
        metrics: { ACCOUNT: 'verified', FRIENDS: '0', 'CAN BOB SEND?': '—' },
      },
    },
    {
      title: 'The friend graph',
      badge: 'documented',
      body: [
        'Alice adds Bob. That sends Bob a friend request. When Bob adds her back, they are friends.',
        'Snap records the friendship on its servers, in what engineers call a graph: people are points, friendships are lines between them.',
      ],
      keyIdea: 'A friendship is a two-way line stored on the server.',
      scene: {
        show: ['alice', 'snap', 'bob', 'account', 'friends'],
        links: [toSnap, toBob, { from: 'snap', to: 'account' }, { from: 'snap', to: 'friends', flow: 'request', dashed: true }],
        chips: [
          { id: 'req', at: 'bob', text: 'friend request', flow: 'control' },
          { id: 'edge', at: 'friends', text: 'Alice — Bob', flow: 'response' },
        ],
        animate: [{ chip: 'req', path: ['alice', 'snap', 'bob'] }, { chip: 'edge', path: ['bob', 'snap', 'friends'] }],
        bubbles: { bob: { text: 'Alice added you' } },
        metrics: { ACCOUNT: 'verified', FRIENDS: 'Bob', 'CAN BOB SEND?': 'yes' },
      },
    },
    {
      title: 'Ways to find people',
      badge: 'documented',
      body: [
        'You can add someone by username, by scanning their Snapcode (a QR-style code), from your phone’s contacts if you allow it, or from Find Friends suggestions (once called Quick Add).',
        'Suggestions are based on things like mutual friends. Each one still starts as a request.',
      ],
      keyIdea: 'Many doors in, one request to get through.',
      scene: {
        show: ['alice', 'snap', 'bob', 'account', 'friends'],
        links: [toSnap, toBob, { from: 'snap', to: 'account' }, { from: 'snap', to: 'friends' }],
        focus: [{ id: 'friends', note: 'Suggestions use mutual friends' }],
        metrics: { ACCOUNT: 'verified', FRIENDS: 'Bob', 'CAN BOB SEND?': 'yes' },
      },
    },
    {
      title: 'Who can contact you',
      badge: 'documented',
      body: [
        'Contact Me can be set to Friends, or to Friends and Contacts; Snap no longer offers Everyone to most accounts. Someone you haven’t added can send a friend request, but not a message.',
        'Settings can widen it to friends and phone contacts, but not to everyone. Teens get extra protections (lesson 9.1).',
      ],
      keyIdea: 'The default audience is your friends.',
      scene: {
        show: ['alice', 'snap', 'bob', 'account', 'friends', 'carol'],
        links: [toSnap, toBob, { from: 'snap', to: 'friends' }, { from: 'carol', to: 'snap', flow: 'danger', dashed: true }],
        focus: [{ id: 'carol', note: 'Not on Alice’s friend list' }],
        metrics: { ACCOUNT: 'verified', FRIENDS: 'Bob', 'CAN BOB SEND?': 'yes · stranger: no' },
      },
    },
    {
      title: 'Checked on every send',
      badge: 'model',
      body: [
        'Every time someone sends a snap, the servers look up the friend graph first. The stranger’s snap to Alice is turned away before it gets anywhere near her phone.',
        'Blocking someone removes them from this check too: their snaps stop at the server.',
      ],
      keyIdea: 'The server is the gatekeeper.',
      scene: {
        show: ['alice', 'snap', 'bob', 'account', 'friends', 'carol'],
        links: [toSnap, toBob, { from: 'snap', to: 'friends', flow: 'control', dashed: true }, { from: 'carol', to: 'snap', flow: 'danger', dashed: true }],
        chips: [{ id: 'x', at: 'snap', text: 'snap for Alice', flow: 'danger', erased: true }],
        animate: [{ chip: 'x', path: ['carol', 'snap'] }],
        focus: [{ id: 'friends', note: 'Alice and the stranger: not friends' }],
        metrics: { ACCOUNT: 'verified', FRIENDS: 'Bob', 'CAN BOB SEND?': 'yes · stranger: blocked' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Signing up stores account details that Snap keeps while it runs the account. Adding a friend writes a line into the friend graph.',
        'That graph decides who can reach you, and the servers check it on every send.',
      ],
      keyIdea: 'Accounts and friendships are kept; messages are not.',
      scene: {
        show: ['alice', 'snap', 'bob', 'account', 'friends', 'carol'],
        links: [toSnap, toBob, { from: 'snap', to: 'account' }, { from: 'snap', to: 'friends' }],
        chips: [
          { id: 'acct', at: 'account', text: 'alice_23', flow: 'request' },
          { id: 'edge', at: 'friends', text: 'Alice — Bob', flow: 'response' },
        ],
        dim: ['carol'],
        metrics: { ACCOUNT: 'kept', FRIENDS: 'kept', 'CAN BOB SEND?': 'yes' },
      },
    },
  ],
}
