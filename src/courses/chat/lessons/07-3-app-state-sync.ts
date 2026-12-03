import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

const actors = [
  { id: 'alice_web', kind: 'laptop' as const, label: "Alice's laptop", ...at(2.8, 3.4) },
  { id: 'state', kind: 'database' as const, label: 'App-state store', sub: 'encrypted patches', glyph: 'lock' as const, ...at(0, 0.3) },
  cast.alice(-2.8, 3.4),
  cast.edge(0, 3.1),
]
const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'alice_web', dashed: true },
  { from: 'edge', to: 'state' },
]
const all = actors.map((a) => a.id)

export const appStateSync: Lesson = {
  id: '7.3',
  title: 'App-State Sync',
  summary: 'Archived, muted, pinned and starred stay in step across your devices through encrypted patches the server can’t read.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['CHANGE', 'SERVER HOLDS', 'LAPTOP'],
  youWillLearn: [
    'What “app state” is',
    'How changes reach your other devices',
    'What happens when two devices disagree',
  ],
  actors,
  steps: [
    {
      title: 'Settings that aren’t messages',
      badge: 'documented',
      body: [
        'Some things aren’t messages but should match on all of Alice’s devices: archived, muted and pinned chats, starred messages, and contact names. Together these are her app state.',
      ],
      scene: {
        show: all,
        links,
        chips: [
          { id: 'a', at: 'alice', text: 'archived · muted · pinned', flow: 'control' },
          { id: 'b', at: 'alice_web', text: 'archived · muted · pinned', flow: 'control' },
        ],
        metrics: { CHANGE: '—', 'SERVER HOLDS': '—', LAPTOP: 'in sync' },
      },
    },
    {
      title: 'Changes become encrypted patches',
      badge: 'documented',
      body: [
        'When Alice pins a chat on her phone, the phone records the change as a small patch, encrypts it with keys only her devices share, and uploads it.',
        'Her laptop downloads the patch, decrypts it and applies it.',
      ],
      keyIdea: 'Settings sync as encrypted patches between your own devices.',
      scene: {
        show: all,
        links,
        chips: [
          enc('p', 'state', { text: 'pin: Bob', flow: 'control', morphFrom: 'pin: Bob' }),
          { id: 'l', at: 'alice_web', text: 'pin: Bob', flow: 'control' },
        ],
        animate: [{ chip: 'p', path: ['alice', 'edge', 'state'] }, { chip: 'l', path: ['state', 'edge', 'alice_web'] }],
        metrics: { CHANGE: 'pin chat with Bob', 'SERVER HOLDS': 'encrypted patch', LAPTOP: 'pinned' },
      },
    },
    {
      title: 'When two devices disagree',
      badge: 'model',
      body: [
        'Alice mutes a chat on her laptop while, offline, her phone unmutes it. When both sync, the devices need a rule to agree.',
        'A simple one is “last writer wins”: the most recent change is kept. The real details aren’t public, but every device must reach the same result.',
      ],
      table: {
        head: ['Time', 'Device', 'Change'],
        rows: [
          ['18:01', 'laptop', 'mute'],
          ['18:03', 'phone', 'unmute ✓'],
        ],
      },
      scene: {
        show: all,
        links,
        chips: [
          enc('m', 'state', { text: 'mute · 18:01', flow: 'control' }),
          enc('u', 'state', { text: 'unmute · 18:03', flow: 'control' }),
        ],
        animate: [[
          { chip: 'm', path: ['alice_web', 'edge', 'state'] },
          { chip: 'u', path: ['alice', 'edge', 'state'] },
        ]],
        metrics: { CHANGE: 'conflict', 'SERVER HOLDS': 'both patches', LAPTOP: 'unmuted (latest)' },
      },
    },
    {
      title: 'The server only stores ciphertext',
      badge: 'documented',
      body: [
        'The app-state store keeps encrypted patches so a device that was offline can catch up. It can’t tell which chats Alice pinned or what she named her contacts.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'state', note: 'can’t read the patches' }],
        chips: [enc('a', 'state', { text: 'patch', flow: 'control' }), enc('b', 'state', { text: 'patch', flow: 'control' })],
        metrics: { CHANGE: '—', 'SERVER HOLDS': 'encrypted patches', LAPTOP: 'in sync' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Messages are fanned out to each device; settings travel as encrypted app-state patches that all of Alice’s devices apply in the same order.'],
      table: {
        head: ['Synced', 'How'],
        rows: [
          ['Messages', 'copy per device (7.2)'],
          ['Archive, mute, pin', 'app-state patch'],
          ['Starred, contact names', 'app-state patch'],
          ['History on linking', 'one-time E2E copy (7.1)'],
        ],
      },
      keyIdea: 'Your devices agree without the server ever reading your settings.',
      scene: {
        show: all,
        links,
        chips: [
          { id: 'a', at: 'alice', text: 'pinned · muted', flow: 'control' },
          enc('s', 'state', { text: 'patches', flow: 'control' }),
          { id: 'b', at: 'alice_web', text: 'pinned · muted', flow: 'control' },
        ],
        metrics: { CHANGE: 'any setting', 'SERVER HOLDS': 'ciphertext only', LAPTOP: 'in sync' },
      },
    },
  ],
}
