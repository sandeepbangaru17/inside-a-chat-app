import type { Lesson, Scene } from '../../../engine/types'
import { at, enc, groupLinks as G, groupStage as S } from './cast'

const eve = { id: 'eve', kind: 'phone' as const, label: "Eve's phone", tone: 'secondary' as const, ...at(-2.6, 6.2) }
const links: Scene['links'] = [G.alice, ...G.members, { from: 'edge', to: 'meta_db' }]
const all = ['alice', 'edge', 'bob', 'carol', 'dave', 'meta_db']
const sys = (id: string, at: string, text: string) => ({ id, at, text, flow: 'control' as const })

export const groupAdmin: Lesson = {
  id: '6.2',
  title: 'Group Admin & Settings',
  summary: 'The server keeps the member list and settings; admins change them, and everyone sees a system message.',
  minutes: 7,
  level: 'Beginner',
  metrics: ['MEMBERS', 'ADMINS', 'SETTING'],
  youWillLearn: [
    'What group information the server stores',
    'How adding, removing and invite links work',
    'What admins can control',
  ],
  actors: [S.meta, S.alice, S.edge, S.bob, S.carol, S.dave, eve],
  steps: [
    {
      title: 'Group info lives on the server',
      badge: 'documented',
      body: [
        'To deliver messages to the right people, the service stores each group’s member list and who is an admin, along with its settings and info like the name and icon.',
        'The messages themselves stay end-to-end encrypted (lesson 6.1).',
      ],
      keyIdea: 'The server knows who’s in the group, not what they say.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'meta_db' }],
        chips: [
          { id: 'g', at: 'meta_db', text: 'Trip: 4 members', flow: 'request' },
          { id: 'a', at: 'meta_db', text: 'admin: Alice', flow: 'control' },
        ],
        metrics: { MEMBERS: '4', ADMINS: 'Alice', SETTING: 'defaults' },
      },
    },
    {
      title: 'Adding a member',
      badge: 'documented',
      body: [
        'Alice, an admin, adds Eve. The request goes to the server, which updates the member list. Every member’s app shows a system message: “Alice added Eve.”',
        'Senders’ phones then share their Sender Keys with Eve, so she can read new messages. Members can also choose to send her recent message history (25 to 100 messages), end-to-end encrypted.',
      ],
      scene: {
        show: [...all, 'eve'],
        links: [...links!, { from: 'edge', to: 'eve', dashed: true }],
        focus: [{ id: 'eve' }],
        chips: [
          sys('r', 'meta_db', 'add Eve'),
          sys('e', 'eve', 'Alice added you'),
        ],
        animate: [{ chip: 'r', path: ['alice', 'edge', 'meta_db'] }, { chip: 'e', path: ['edge', 'eve'] }],
        bubbles: { bob: { text: 'Alice added Eve', muted: true } },
        metrics: { MEMBERS: '5', ADMINS: 'Alice', SETTING: 'defaults' },
      },
    },
    {
      title: 'Removing a member',
      badge: 'documented',
      body: [
        'Removing works the same way in reverse: the server updates the list and members see “Alice removed Dave.” Sender Keys are reset so Dave can’t read anything new.',
      ],
      scene: {
        show: all,
        links: [G.alice, G.members[0], G.members[1], { from: 'edge', to: 'meta_db' }],
        dim: ['dave'],
        chips: [sys('r', 'meta_db', 'remove Dave')],
        animate: [{ chip: 'r', path: ['alice', 'edge', 'meta_db'] }],
        bubbles: { carol: { text: 'Alice removed Dave', muted: true } },
        metrics: { MEMBERS: '3', ADMINS: 'Alice', SETTING: 'defaults' },
      },
    },
    {
      title: 'Admin-only settings',
      badge: 'documented',
      body: [
        'Admins can choose who may send messages (everyone or only admins), who may edit the group’s info, and whether new members need admin approval to join.',
        'These settings are stored with the group and enforced for every member.',
      ],
      table: {
        head: ['Setting', 'Options'],
        rows: [
          ['Send messages', 'all members / only admins'],
          ['Edit group info', 'all members / only admins'],
          ['Approve new members', 'off / on'],
        ],
      },
      scene: {
        show: all,
        links,
        focus: [{ id: 'meta_db' }],
        chips: [sys('s', 'meta_db', 'send: only admins')],
        animate: [{ chip: 's', path: ['alice', 'edge', 'meta_db'] }],
        bubbles: { bob: { text: 'Only admins can send messages', muted: true } },
        metrics: { MEMBERS: '4', ADMINS: 'Alice', SETTING: 'only admins send' },
      },
    },
    {
      title: 'Invite links',
      badge: 'documented',
      body: [
        'An admin can share an invite link. Anyone who has it can join, or request to join if approval is on.',
        'Resetting the link makes the old one stop working, which is how a leaked link is shut off.',
      ],
      scene: {
        show: [...all, 'eve'],
        links: [...links!, { from: 'edge', to: 'eve', dashed: true }],
        chips: [
          { id: 'l', at: 'meta_db', text: 'invite link #7f3a', flow: 'danger', erased: true },
          { id: 'n', at: 'meta_db', text: 'invite link #c21d', flow: 'request' },
        ],
        bubbles: { eve: { text: 'This link was reset', muted: true } },
        metrics: { MEMBERS: '4', ADMINS: 'Alice', SETTING: 'link reset' },
      },
    },
    {
      title: 'Admins can delete for everyone',
      badge: 'documented',
      body: [
        'A group admin can delete any member’s message for everyone. It works like delete for everyone (lesson 5.2), and members see that an admin deleted it.',
      ],
      scene: {
        show: all,
        links,
        chips: members('delete msg', 'control').filter((c) => c.id !== 'c'),
        animate: [[
          { chip: 'b', path: ['alice', 'edge', 'bob'] },
          { chip: 'd', path: ['alice', 'edge', 'dave'] },
        ]],
        bubbles: { carol: { text: 'Deleted by an admin', muted: true } },
        metrics: { MEMBERS: '4', ADMINS: 'Alice', SETTING: 'admin delete' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Groups can have up to 1,024 members. The server holds the list, admins and settings; members’ phones hold the messages and the keys.',
      ],
      table: {
        head: ['Thing', 'Kept by', 'Encrypted?'],
        rows: [
          ['Member list, admins', 'server', 'no'],
          ['Settings, invite link', 'server', 'no'],
          ['Messages', 'phones', 'E2E'],
          ['Sender Keys', 'phones', 'E2E'],
        ],
      },
      keyIdea: 'Server runs the guest list; phones hold the conversation.',
      scene: {
        show: all,
        links,
        chips: [{ id: 'g', at: 'meta_db', text: 'Trip: 4 members', flow: 'request' }],
        metrics: { MEMBERS: 'up to 1,024', ADMINS: 'one or more', SETTING: 'stored per group' },
      },
    },
  ],
}

function members(text: string, flow: 'control') {
  return ['bob', 'carol', 'dave'].map((m) => enc(m[0], m, { text, flow }))
}
