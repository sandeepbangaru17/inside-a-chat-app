import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const engine: ActorDef = { id: 'engine', kind: 'server', label: 'Sync engine', sub: 'inside the desktop app', glyph: 'sparkle', ...at(-2.6, 0.4) }
const synced: ActorDef = { id: 'synced', kind: 'database', label: 'Synced tree', sub: 'last agreed state', glyph: 'history', small: true, ...at(-0.4, 6.8) }

const all = ['engine', 'meta', 'laptop', 'api', 'phone', 'local', 'synced']

export const syncEngine: Lesson = {
  id: '3.3',
  title: 'The Sync Engine',
  summary: 'The part of the desktop app that decides what to upload, what to download and what to leave alone, and the three pictures of your files it compares.',
  minutes: 6,
  level: 'Advanced',
  metrics: ['REMOTE', 'LOCAL', 'SYNCED'],
  youWillLearn: [
    'What Nucleus is',
    'The Remote, Local and Synced trees',
    'How comparing three trees tells which side changed',
  ],
  actors: [
    engine,
    cast.meta(0.4, -0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.local(-3, 6.6),
    synced,
  ],
  steps: [
    {
      title: 'The hard part',
      badge: 'model',
      body: [
        'Uploading and downloading blocks is the easy part. The hard part is deciding what to do.',
        'A file on the laptop differs from the one on the servers. Did Alice edit it here, or did her phone change it there? Was it deleted here, or created there? Guess wrong, and the app could overwrite her work.',
      ],
      scene: {
        show: all,
        dim: ['synced'],
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [
          { id: 'l', at: 'local', text: 'report · edited?', flow: 'request' },
          { id: 'r', at: 'meta', text: 'report · edited?', flow: 'request' },
        ],
        focus: [{ id: 'engine', note: 'Which one is newer?' }],
        metrics: { REMOTE: 'differs', LOCAL: 'differs', SYNCED: '—' },
      },
    },
    {
      title: 'Nucleus',
      badge: 'reported',
      body: [
        'In 2020 Dropbox’s engineers wrote that they had rewritten the desktop app’s sync engine, codenamed Nucleus, and shipped it to all users.',
        'They wrote it in Rust and called that “one of the best decisions we made”. At the time they wrote that Dropbox held hundreds of billions of files and exabytes of customer data.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'meta', 'api', 'synced'],
        links: [{ from: 'engine', to: 'laptop' }, { from: 'local', to: 'laptop' }],
        focus: [{ id: 'engine', note: 'Nucleus, written in Rust' }],
        metrics: { REMOTE: '—', LOCAL: '—', SYNCED: '—' },
      },
    },
    {
      title: 'The Remote tree',
      badge: 'reported',
      body: [
        'Nucleus keeps three pictures of the folder, which its engineers called trees.',
        'The Remote tree is the latest state of Alice’s Dropbox in the cloud, as the servers last described it.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'local', 'synced'],
        links: [{ from: 'api', to: 'meta' }, { from: 'api', to: 'engine', flow: 'response', dashed: true }],
        chips: [{ id: 'r', at: 'engine', text: 'Remote: report v2', flow: 'response' }],
        animate: [{ chip: 'r', path: ['meta', 'api', 'engine'] }],
        metrics: { REMOTE: 'report v2', LOCAL: '—', SYNCED: '—' },
      },
    },
    {
      title: 'The Local and Synced trees',
      badge: 'reported',
      body: [
        'The Local tree is the last state the app observed on the laptop’s disk.',
        'The Synced tree is the last state both sides agreed on: what was true the last time everything was fully synced. It is the reference point the other two are compared against.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'meta', 'api'],
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'engine' }, { from: 'synced', to: 'laptop' }],
        chips: [
          { id: 'l', at: 'local', text: 'Local: report v1', flow: 'request' },
          { id: 's', at: 'synced', text: 'Synced: report v1', flow: 'read' },
        ],
        metrics: { REMOTE: 'report v2', LOCAL: 'report v1', SYNCED: 'report v1' },
      },
    },
    {
      title: 'Which side changed?',
      badge: 'model',
      body: [
        'Now the answer is simple. Remote differs from Synced, Local doesn’t: the change came from the cloud, so download it.',
        'If Local had differed and Remote hadn’t, Alice edited it here: upload. If both differ from Synced, both sides changed, and lesson 3.4 shows what happens then.',
      ],
      keyIdea: 'The last agreed state tells you who moved.',
      scene: {
        show: all,
        dim: ['phone'],
        links: [{ from: 'api', to: 'laptop', flow: 'response', dashed: true }, { from: 'laptop', to: 'local' }, { from: 'synced', to: 'laptop' }],
        chips: [
          { id: 'd', at: 'local', text: 'download v2', flow: 'response' },
          { id: 's', at: 'synced', text: 'Synced: report v2', flow: 'read' },
        ],
        animate: [{ chip: 'd', path: ['api', 'laptop', 'local'] }, { chip: 's', path: ['laptop', 'synced'] }],
        metrics: { REMOTE: 'report v2', LOCAL: 'report v2', SYNCED: 'report v2' },
      },
    },
    {
      title: 'Never lose an edit',
      badge: 'reported',
      body: [
        'The engineers who tested Nucleus wrote that losing data the user intended to sync “must be avoided at all costs.”',
        'It is a useful way to read behaviour you can see: when in doubt, keep both versions rather than pick one. A conflicted copy (lesson 3.4) does exactly that.',
      ],
      scene: {
        show: all,
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'phone', to: 'api', dashed: true }],
        focus: [{ id: 'engine', note: 'When unsure, keep both' }],
        metrics: { REMOTE: '—', LOCAL: '—', SYNCED: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: ['Three trees, one decision per file.'],
      table: {
        head: ['Tree', 'What it is'],
        rows: [
          ['Remote', 'the latest state in the cloud'],
          ['Local', 'the last state seen on the disk'],
          ['Synced', 'the last state both agreed on'],
        ],
      },
      keyIdea: 'Compare each side with the last agreed state.',
      scene: {
        show: all,
        links: [{ from: 'local', to: 'laptop' }, { from: 'synced', to: 'laptop' }, { from: 'laptop', to: 'engine' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }],
        metrics: { REMOTE: 'cloud', LOCAL: 'disk', SYNCED: 'last agreed' },
      },
    },
  ],
}
