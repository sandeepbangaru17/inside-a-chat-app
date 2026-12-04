import type { Lesson, Scene } from '../../../engine/types'
import { at, enc, groupStage as S } from './cast'

const store = { id: 'channel_db', kind: 'database' as const, label: 'Channel store', sub: 'not end-to-end encrypted', glyph: 'bell' as const, ...at(0, 0.2) }
const links: Scene['links'] = [
  { from: 'alice', to: 'edge', flow: 'request', dashed: true },
  { from: 'edge', to: 'channel_db' },
  { from: 'edge', to: 'bob', dashed: true },
  { from: 'edge', to: 'carol', dashed: true },
  { from: 'edge', to: 'dave', dashed: true },
]
const all = ['alice', 'edge', 'channel_db', 'bob', 'carol', 'dave']
const update = (id: string, at: string) => ({ id, at, text: 'Match at 6pm!', flow: 'request' as const })

export const channels: Lesson = {
  id: '6.4',
  title: 'Channels',
  summary: 'Channels broadcast to many followers. Unlike chats, their updates are not end-to-end encrypted.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['AUDIENCE', 'E2E', 'STORED'],
  youWillLearn: [
    'How channels differ from groups',
    'Why channel updates aren’t end-to-end encrypted',
    'What followers and admins can see about each other',
  ],
  actors: [store, { ...S.alice, label: 'Channel admin' }, S.edge, { ...S.bob, label: 'Follower' }, { ...S.carol, label: 'Follower' }, { ...S.dave, label: 'Follower' }],
  steps: [
    {
      title: 'One-to-many broadcast',
      badge: 'documented',
      body: [
        'A channel lets an admin broadcast updates to many followers. It’s one-way: followers can’t reply in the channel.',
        'Followers’ phone numbers are hidden from the admin and from each other, and the admin’s number is hidden from followers.',
      ],
      keyIdea: 'Channels are broadcasts, not conversations.',
      scene: {
        show: all,
        links,
        chips: [update('m', 'bob'), update('m1', 'carol'), update('m2', 'dave')],
        animate: [
          { chip: 'm', path: ['alice', 'edge'] },
          [
            { chip: 'm', path: ['edge', 'bob'] },
            { chip: 'm1', path: ['edge', 'carol'] },
            { chip: 'm2', path: ['edge', 'dave'] },
          ],
        ],
        metrics: { AUDIENCE: 'many followers', E2E: '—', STORED: '—' },
      },
    },
    {
      title: 'Not end-to-end encrypted',
      badge: 'documented',
      body: [
        'Channel updates are public content, meant to reach anyone who follows, so they are not end-to-end encrypted. The service can read them.',
        'Notice the chips here are plain, not locked like chat messages.',
      ],
      keyIdea: 'Public broadcasts don’t need, and don’t get, E2E.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'channel_db', note: 'readable by the service' }],
        chips: [update('m', 'channel_db')],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'channel_db'] }],
        metrics: { AUDIENCE: 'many followers', E2E: 'no', STORED: 'on servers' },
      },
    },
    {
      title: 'Stored for a limited time',
      badge: 'documented',
      body: [
        'Because followers come and go, the channel’s history is kept on the servers so anyone can scroll back, for up to 30 days.',
        'A new follower sees recent updates from the store, not from the admin’s phone.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'dave', note: 'new follower' }],
        chips: [update('m', 'channel_db'), { id: 'h', at: 'dave', text: 'last 30 days', flow: 'response' }],
        animate: [{ chip: 'h', path: ['channel_db', 'edge', 'dave'] }],
        metrics: { AUDIENCE: 'many followers', E2E: 'no', STORED: 'up to 30 days' },
      },
    },
    {
      title: 'Reactions and polls',
      badge: 'documented',
      body: [
        'Followers can react with an emoji and vote in polls. Other followers see only the totals, not your choice. Admins can see your profile name next to your reactions and votes.',
      ],
      scene: {
        show: all,
        links,
        chips: [
          { id: 'r1', at: 'channel_db', text: 'reaction +1', flow: 'read' },
          { id: 'r2', at: 'channel_db', text: 'reaction +1', flow: 'read' },
          { id: 't', at: 'alice', text: '2,060 reactions', flow: 'read' },
        ],
        animate: [
          [
            { chip: 'r1', path: ['bob', 'edge', 'channel_db'] },
            { chip: 'r2', path: ['carol', 'edge', 'channel_db'] },
          ],
          { chip: 't', path: ['channel_db', 'edge', 'alice'] },
        ],
        metrics: { AUDIENCE: 'many followers', E2E: 'no', STORED: 'counts to followers' },
      },
    },
    {
      title: 'Channels vs groups',
      badge: 'documented',
      body: [
        'Groups are private conversations among up to 1,024 people, encrypted end to end. Channels are public, one-way broadcasts to many followers, stored on the servers.',
      ],
      table: {
        head: ['', 'Group', 'Channel'],
        rows: [
          ['Who posts', 'members', 'admins'],
          ['Size', '≤ 1,024', 'no stated limit'],
          ['E2E', 'yes', 'no'],
          ['Numbers visible', 'to members', 'hidden'],
          ['History', 'on phones', 'servers, ≤ 30 days'],
        ],
      },
      scene: {
        show: all,
        links,
        chips: [update('m', 'channel_db'), enc('g', 'bob', { text: 'group msg' })],
        metrics: { AUDIENCE: 'followers', E2E: 'no', STORED: 'up to 30 days' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Channels trade encryption for reach: public updates, stored for a while on servers, with everyone’s phone number kept private.'],
      keyIdea: 'Chats are private and encrypted; channels are public broadcasts.',
      scene: {
        show: all,
        links,
        chips: [update('m', 'channel_db'), update('b', 'bob'), update('c', 'carol'), update('d', 'dave')],
        metrics: { AUDIENCE: 'many followers', E2E: 'no', STORED: 'up to 30 days' },
      },
    },
  ],
}
