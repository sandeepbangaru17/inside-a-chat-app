import type { Lesson, Scene } from '../../../engine/types'
import { enc, groupLinks as G, groupStage as S } from './cast'

const community = { ...S.meta, label: 'Community', sub: 'groups + announcements' }
const links: Scene['links'] = [G.alice, ...G.members, { from: 'edge', to: 'meta_db' }]
const all = ['alice', 'edge', 'bob', 'carol', 'dave', 'meta_db']
const groups = [
  { id: 'g1', at: 'meta_db', text: 'Announcements', flow: 'control' as const },
  { id: 'g2', at: 'meta_db', text: 'Group: Parents', flow: 'request' as const },
  { id: 'g3', at: 'meta_db', text: 'Group: Sports', flow: 'request' as const },
]

export const communities: Lesson = {
  id: '6.3',
  title: 'Communities',
  summary: 'A community bundles related groups under one roof, with an announcement group that reaches everyone.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['STRUCTURE', 'WHO CAN POST', 'NUMBERS VISIBLE TO'],
  youWillLearn: [
    'How a community is built out of groups',
    'How announcements reach every member',
    'Who can see your phone number',
  ],
  actors: [community, S.alice, S.edge, S.bob, S.carol, S.dave],
  steps: [
    {
      title: 'A container of groups',
      badge: 'documented',
      body: [
        'A community, like a school, links several related groups together. Alice, the community admin, created it with a Parents group and a Sports group.',
        'Every community also has an announcement group that includes all its members.',
      ],
      keyIdea: 'A community is groups plus one announcement group.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'meta_db' }],
        chips: groups,
        metrics: { STRUCTURE: '2 groups + announcements', 'WHO CAN POST': '—', 'NUMBERS VISIBLE TO': '—' },
      },
    },
    {
      title: 'Announcements reach everyone',
      badge: 'documented',
      body: [
        'Admins post in the announcement group, and it reaches every member of the community, whichever groups they joined.',
        'It’s a group under the hood, so the same encrypt-once, server-fan-out approach from lesson 6.1 applies, and it’s end-to-end encrypted.',
      ],
      scene: {
        show: all,
        links,
        chips: [enc('m', 'bob', { text: 'announcement' }), enc('m1', 'carol', { text: 'announcement' }), enc('m2', 'dave', { text: 'announcement' })],
        animate: [
          { chip: 'm', path: ['alice', 'edge'] },
          [
            { chip: 'm', path: ['edge', 'bob'] },
            { chip: 'm1', path: ['edge', 'carol'] },
            { chip: 'm2', path: ['edge', 'dave'] },
          ],
        ],
        bubbles: { alice: { text: 'School closed Friday', ticks: 'sent' } },
        metrics: { STRUCTURE: 'announcement group', 'WHO CAN POST': 'admins', 'NUMBERS VISIBLE TO': '—' },
      },
    },
    {
      title: 'Your number isn’t shown to everyone',
      badge: 'documented',
      body: [
        'Bob is in the Parents group; Dave is only in Sports. In the announcement group they can’t see each other’s phone numbers.',
        'Your number is visible only to community admins, people who have saved your number, and people who have it from your other chats.',
      ],
      keyIdea: 'Sharing a community doesn’t mean sharing your number.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'dave', note: 'sees “~ Bob”, no number' }],
        chips: [
          { id: 'b', at: 'bob', text: 'Parents', flow: 'request' },
          { id: 'd', at: 'dave', text: 'Sports', flow: 'request' },
        ],
        metrics: { STRUCTURE: 'separate groups', 'WHO CAN POST': 'admins', 'NUMBERS VISIBLE TO': 'admins + people who have it' },
      },
    },
    {
      title: 'Admin controls',
      badge: 'documented',
      body: [
        'Community admins decide which groups belong to the community, can add or remove groups and members, and are the only ones who can post announcements.',
        'Each group inside keeps its own admins and settings (lesson 6.2).',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'meta_db', note: 'add group: Music' }],
        chips: [...groups, { id: 'g4', at: 'meta_db', text: 'Group: Music', flow: 'control' }],
        animate: [{ chip: 'g4', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { STRUCTURE: '3 groups + announcements', 'WHO CAN POST': 'admins', 'NUMBERS VISIBLE TO': 'admins + people who have it' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['A community is a way of organising groups, not a new kind of messaging. Everything inside is still end-to-end encrypted groups.'],
      table: {
        head: ['', 'Group', 'Community'],
        rows: [
          ['Made of', 'members', 'groups'],
          ['Reach everyone', 'yes', 'announcement group'],
          ['Numbers visible', 'all members', 'admins + people who have it'],
          ['E2E encrypted', 'yes', 'yes'],
        ],
      },
      keyIdea: 'Communities organise groups; groups carry the messages.',
      scene: {
        show: all,
        links,
        chips: groups,
        metrics: { STRUCTURE: 'groups of groups', 'WHO CAN POST': 'admins (announcements)', 'NUMBERS VISIBLE TO': 'admins + people who have it' },
      },
    },
  ],
}
