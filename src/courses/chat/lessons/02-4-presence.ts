import type { Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'edge', flow: 'control', dashed: true },
  { from: 'edge', to: 'bob', flow: 'control', dashed: true },
  { from: 'edge', to: 'presence' },
]
const withCarol: Scene['links'] = [...links!, { from: 'edge', to: 'carol', flow: 'control', dashed: true }]

export const presence: Lesson = {
  id: '2.4',
  title: 'Typing, Online & Last Seen',
  summary: 'Presence signals are tiny, short-lived, and filtered by privacy settings on the server.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['BOB IS', 'ALICE SEES', 'CAROL SEES'],
  youWillLearn: [
    'How “typing…” reaches the other person',
    'Where “online” and “last seen” come from',
    'How privacy settings decide who sees them',
  ],
  actors: [
    { id: 'presence', kind: 'database', label: 'Presence', sub: 'online · last seen', glyph: 'user', ...at(-1.5, 0.4) },
    cast.carol(2.0, 0.4, { sub: 'not in Bob’s contacts' }),
    cast.alice(-2.7, 3.4, { sub: 'in Bob’s contacts' }),
    cast.edge(0, 3),
    cast.bob(2.7, 3.4),
  ],
  steps: [
    {
      title: '“typing…”',
      badge: 'model',
      body: [
        'While Bob types a reply, his phone sends a small “typing” signal through the server to Alice. Her app shows “typing…” under his name.',
        'It’s a fleeting status, not a message: it isn’t shown in the chat history, and it stops when Bob stops typing.',
      ],
      keyIdea: 'Typing is a signal, not a message you keep.',
      scene: {
        show: ['alice', 'edge', 'bob'],
        links,
        bubbles: { alice: { text: 'Bob is typing…', muted: true } },
        chips: [{ id: 't', at: 'alice', text: 'typing…', flow: 'control' }],
        animate: [{ chip: 't', path: ['bob', 'edge', 'alice'] }],
        metrics: { 'BOB IS': 'typing', 'ALICE SEES': 'typing…', 'CAROL SEES': '—' },
      },
    },
    {
      title: 'Online',
      badge: 'documented',
      body: [
        'While Bob has the app open and connected, the service marks him online and can show that to people who have his chat open.',
        'The server has to know this to show it: presence is metadata.',
      ],
      scene: {
        show: ['alice', 'edge', 'bob', 'presence'],
        links,
        bubbles: { alice: { text: 'Bob · online', muted: true } },
        chips: [
          { id: 'on', at: 'presence', text: 'Bob: online', flow: 'control' },
          { id: 'on2', at: 'alice', text: 'online', flow: 'control' },
        ],
        animate: [{ chip: 'on', path: ['bob', 'edge', 'presence'] }, { chip: 'on2', path: ['edge', 'alice'] }],
        metrics: { 'BOB IS': 'online', 'ALICE SEES': 'online', 'CAROL SEES': '—' },
      },
    },
    {
      title: 'Last seen',
      badge: 'documented',
      body: [
        'When Bob closes the app, the service records the time he was last active. Alice now sees “last seen today at 21:14”.',
      ],
      scene: {
        show: ['alice', 'edge', 'bob', 'presence'],
        dim: ['bob'],
        links: [{ from: 'alice', to: 'edge', flow: 'control', dashed: true }, { from: 'edge', to: 'presence' }],
        focus: [{ id: 'presence', note: 'Bob · last seen 21:14' }],
        bubbles: { alice: { text: 'last seen today at 21:14', muted: true } },
        chips: [{ id: 'ls', at: 'presence', text: 'last seen 21:14', flow: 'control' }],
        metrics: { 'BOB IS': 'away', 'ALICE SEES': 'last seen 21:14', 'CAROL SEES': '—' },
      },
    },
    {
      title: 'Privacy settings filter who sees it',
      badge: 'documented',
      body: [
        'Bob sets “Last seen” to My contacts. Alice is in his contacts, so she sees it. Carol isn’t, so the server simply doesn’t share it with her.',
        'Options are Everyone, My contacts, My contacts except…, or Nobody. If Bob hides his last seen, he can’t see other people’s either.',
      ],
      keyIdea: 'Privacy settings decide what the server shares, and with whom.',
      scene: {
        show: ['alice', 'edge', 'bob', 'presence', 'carol'],
        dim: ['bob'],
        links: [{ from: 'alice', to: 'edge', flow: 'control', dashed: true }, { from: 'edge', to: 'presence' }, { from: 'edge', to: 'carol', flow: 'control', dashed: true }],
        bubbles: { alice: { text: 'last seen today at 21:14', muted: true }, carol: { text: 'Bob', muted: true } },
        chips: [
          { id: 'a', at: 'alice', text: 'last seen 21:14', flow: 'control' },
          { id: 'c', at: 'carol', text: 'hidden', flow: 'danger' },
        ],
        animate: [[{ chip: 'a', path: ['presence', 'edge', 'alice'] }, { chip: 'c', path: ['presence', 'edge', 'carol'] }]],
        metrics: { 'BOB IS': 'away', 'ALICE SEES': 'last seen 21:14', 'CAROL SEES': 'nothing' },
      },
    },
    {
      title: 'Who sees “online”',
      badge: 'documented',
      body: [
        'The same setting covers “online”: it is one “Last seen and online” choice. Even Everyone only reaches people Bob has messaged or called before, or saved as contacts.',
        'With My contacts, Carol doesn’t see Bob come online even while he’s actively chatting with Alice.',
      ],
      scene: {
        show: ['alice', 'edge', 'bob', 'presence', 'carol'],
        links: withCarol,
        bubbles: { alice: { text: 'Bob · online', muted: true }, carol: { text: 'Bob', muted: true } },
        chips: [
          { id: 'a', at: 'alice', text: 'online', flow: 'control' },
          { id: 'c', at: 'carol', text: 'hidden', flow: 'danger' },
        ],
        animate: [[{ chip: 'a', path: ['bob', 'edge', 'alice'] }, { chip: 'c', path: ['bob', 'edge', 'carol'] }]],
        metrics: { 'BOB IS': 'online', 'ALICE SEES': 'online', 'CAROL SEES': 'nothing' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Typing is a short-lived signal. Online and last seen are presence data the server keeps so it can show them, filtered by each person’s privacy settings.',
        'End-to-end encryption protects what you say; presence settings control who learns when you’re around.',
      ],
      keyIdea: 'Presence is metadata the server must know.',
      scene: {
        links: withCarol,
        bubbles: { alice: { text: 'Bob · online', muted: true }, carol: { text: 'Bob', muted: true } },
        chips: [{ id: 'on', at: 'presence', text: 'Bob: online', flow: 'control' }],
        metrics: { 'BOB IS': 'online', 'ALICE SEES': 'online', 'CAROL SEES': 'nothing' },
      },
    },
  ],
}
