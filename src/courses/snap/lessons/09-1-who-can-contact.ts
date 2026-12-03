import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const parent: ActorDef = { id: 'parent', kind: 'phone', label: "Parent's phone", sub: 'Family Center', tone: 'secondary', ...at(-3.4, 6.6) }
const review: ActorDef = { id: 'review', kind: 'server', label: 'Safety review', sub: 'checks reports', glyph: 'shield', ...at(2.6, 0.4) }
const all = ['alice', 'snap', 'friends', 'bob', 'carol', 'parent', 'review']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'friends', flow: 'control', dashed: true },
]

export const whoCanContact: Lesson = {
  id: '9.1',
  title: 'Who Can Contact You',
  summary: 'Contact settings, extra protections for teens, parental tools, blocking and reporting.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['CONTACT ME', 'STRANGER', 'PARENT SEES'],
  youWillLearn: [
    'Who can send you snaps, chats and calls',
    'What is different for teens',
    'What blocking and reporting do',
  ],
  actors: [
    cast.alice(-3, 3.2),
    cast.snap(-0.4, 2.8),
    cast.friends(-1.6, 0.2),
    cast.bob(2.2, 4.4, { label: "Bob's phone" }),
    cast.carol(0.8, 7, { label: 'A stranger' }),
    parent,
    review,
  ],
  steps: [
    {
      title: 'Friends, or friends and contacts',
      badge: 'documented',
      body: [
        'Contact Me has two choices. Friends: only people you have added can send you snaps, chats or calls. Friends and Contacts: also people in your phone’s contacts.',
        'There used to be an Everyone option. Snap says it is no longer available, except for creator and business accounts.',
      ],
      keyIdea: 'A stranger can’t message you; at most they can ask to be friends.',
      scene: {
        show: all,
        dim: ['parent', 'review'],
        links: [...base!, { from: 'snap', to: 'bob', dashed: true }, { from: 'carol', to: 'snap', flow: 'danger', dashed: true }],
        chips: [{ id: 'x', at: 'snap', text: 'chat from stranger', flow: 'danger', erased: true }],
        animate: [{ chip: 'x', path: ['carol', 'snap'] }],
        metrics: { 'CONTACT ME': 'Friends', STRANGER: 'blocked at the server', 'PARENT SEES': '—' },
      },
    },
    {
      title: 'Extra protections for teens',
      badge: 'documented',
      body: [
        'For 13 to 17-year-olds, messaging is limited to accepted friends and phone contacts. Teens appear in other people’s Find Friends suggestions only in limited cases, like having many mutual friends.',
        'Location sharing is off by default and friends-only, and only 16 and 17-year-olds can have a Public Profile, which starts off.',
      ],
      scene: {
        show: all,
        dim: ['parent', 'review'],
        links: [...base!, { from: 'carol', to: 'snap', flow: 'danger', dashed: true }],
        focus: [{ id: 'friends', note: 'Fewer suggestions for teens' }],
        metrics: { 'CONTACT ME': 'friends, contacts', STRANGER: 'not suggested', 'PARENT SEES': '—' },
      },
    },
    {
      title: 'Family Center',
      badge: 'documented',
      body: [
        'Parents can link to a teen’s account with Family Center. They can see the teen’s friend list and new friends, and who the teen has talked to in the last 7 days.',
        'They can’t see what was said: message contents stay private.',
      ],
      keyIdea: 'Who, not what.',
      scene: {
        show: all,
        dim: ['carol', 'review'],
        links: [...base!, { from: 'snap', to: 'parent', flow: 'control', dashed: true }],
        chips: [{ id: 'p', at: 'parent', text: 'talked to: Bob', flow: 'control' }],
        animate: [{ chip: 'p', path: ['snap', 'parent'] }],
        metrics: { 'CONTACT ME': 'friends, contacts', STRANGER: '—', 'PARENT SEES': 'who, not what' },
      },
    },
    {
      title: 'Blocking',
      badge: 'documented',
      body: [
        'Alice blocks Bob. He can no longer send her snaps or chats, and her Stories and Map location are hidden from him.',
        'Bob isn’t notified. On the server, a block is one more rule checked on every send and every view.',
      ],
      scene: {
        show: all,
        dim: ['carol', 'parent', 'review'],
        links: [...base!, { from: 'bob', to: 'snap', flow: 'danger', dashed: true }],
        chips: [{ id: 'x', at: 'snap', text: 'snap from Bob', flow: 'danger', erased: true }],
        animate: [{ chip: 'x', path: ['bob', 'snap'] }],
        focus: [{ id: 'friends', note: 'Alice ⊘ Bob' }],
        metrics: { 'CONTACT ME': 'Friends', STRANGER: '—', 'PARENT SEES': '—' },
      },
    },
    {
      title: 'Reporting',
      badge: 'documented',
      body: [
        'Alice can report a snap, chat, Story or account. The report goes to Snap, where it is reviewed against Snap’s rules.',
        'Snap says it doesn’t tell the reported person who reported them. If content is removed for breaking the rules, the account holder may be notified.',
      ],
      keyIdea: 'Reports are reviewed; your identity isn’t shared.',
      scene: {
        show: all,
        dim: ['carol', 'parent'],
        links: [{ from: 'alice', to: 'snap', flow: 'control', dashed: true }, { from: 'snap', to: 'review', flow: 'control', dashed: true }],
        chips: [{ id: 'r', at: 'review', text: 'report: harassment', flow: 'control' }],
        animate: [{ chip: 'r', path: ['alice', 'snap', 'review'] }],
        metrics: { 'CONTACT ME': 'Friends', STRANGER: '—', 'PARENT SEES': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Only friends, or friends and contacts, can message you. Teens get tighter limits, parents can see who but not what, and blocks and reports are rules and reviews on Snap’s side.',
        'All of it is enforced on the servers, on every message.',
      ],
      keyIdea: 'The gate is on the server.',
      scene: {
        show: all,
        links: [...base!, { from: 'snap', to: 'bob', dashed: true }, { from: 'snap', to: 'parent', dashed: true }, { from: 'snap', to: 'review', dashed: true }],
        metrics: { 'CONTACT ME': 'your choice', STRANGER: 'can’t message', 'PARENT SEES': 'who, not what' },
      },
    },
  ],
}
