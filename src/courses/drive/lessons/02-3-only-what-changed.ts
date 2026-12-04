import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['history', 'meta', 'blocks', 'laptop', 'api', 'phone', 'local']
const up: Scene['links'] = [
  { from: 'local', to: 'laptop' },
  { from: 'laptop', to: 'api', flow: 'request', dashed: true },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]

export const onlyWhatChanged: Lesson = {
  id: '2.3',
  title: 'Only What Changed',
  summary: 'Editing one slide of a big file: why only the changed block travels, and how a new version is just a new list.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['EDIT', 'SENT', 'VERSIONS'],
  youWillLearn: [
    'Why a small edit to a big file uploads quickly',
    'How a new version reuses old blocks',
    'How compression cuts what is sent',
  ],
  actors: [
    cast.history(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.local(-3, 6.6),
  ],
  steps: [
    {
      title: 'A small edit',
      badge: 'model',
      body: [
        'Alice fixes a typo on the last slide of her 10 MB presentation and saves. The laptop cuts the file into blocks again and hashes them.',
        'The first two blocks are byte-for-byte the same as before, so their hashes are the same. Only the last block changed, so only it gets a new hash.',
      ],
      scene: {
        show: all,
        dim: ['history', 'phone', 'meta', 'blocks', 'api'],
        links: [{ from: 'local', to: 'laptop' }],
        chips: [{ id: 'h', at: 'laptop', text: 'a3f… · 9c2… · 7d0… (new)', flow: 'media' }],
        animate: [{ chip: 'h', path: ['local', 'laptop'] }],
        metrics: { EDIT: 'one slide', SENT: '—', VERSIONS: '1' },
      },
    },
    {
      title: 'Only the changed block',
      badge: 'documented',
      body: [
        'Dropbox’s security whitepaper says it synchronizes only blocks that have been modified between revisions. Asked for the new list, the servers find two hashes they already have and need just one.',
        'So a typo fix in a 10 MB file sends a block of at most 4 MB, not 10 MB.',
      ],
      keyIdea: 'The size of the upload follows the size of the change.',
      scene: {
        show: all,
        dim: ['history', 'phone'],
        links: up,
        chips: [{ id: 'n', at: 'blocks', text: '7d0…', flow: 'media' }],
        animate: [{ chip: 'n', path: ['laptop', 'api', 'blocks'] }],
        metrics: { EDIT: 'one slide', SENT: '1 block', VERSIONS: '1' },
      },
    },
    {
      title: 'A new version is a new list',
      badge: 'model',
      body: [
        'The commit records version 2 as [a3f…, 9c2…, 7d0…]. Version 1, [a3f…, 9c2…, 51e…], isn’t thrown away: it becomes an earlier version Alice can restore.',
        'Both lists point at the same first two blocks. Keeping history costs only the blocks that differ, which is why it can be kept for weeks or months (lesson 6.1).',
      ],
      scene: {
        show: all,
        dim: ['phone', 'local'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }, { from: 'meta', to: 'history', dashed: true }],
        chips: [
          { id: 'v2', at: 'meta', text: 'v2: a3f… 9c2… 7d0…', flow: 'request' },
          { id: 'v1', at: 'history', text: 'v1: kept', flow: 'read' },
        ],
        animate: [{ chip: 'v2', path: ['laptop', 'api', 'meta'] }, { chip: 'v1', path: ['meta', 'history'] }],
        metrics: { EDIT: 'saved', SENT: '1 block + a list', VERSIONS: '2' },
      },
    },
    {
      title: 'Compressing what’s sent',
      badge: 'reported',
      body: [
        'Blocks can also be squeezed on the way. In 2020 Dropbox’s engineers described Broccoli, a compression scheme built on the Brotli format, and reported upload bandwidth savings of around 33%.',
        'The name comes from Broccoli’s ability to join separately compressed Brotli pieces together.',
      ],
      scene: {
        show: all,
        dim: ['history', 'phone', 'meta'],
        links: [{ from: 'laptop', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'c', at: 'api', text: '7d0… · compressed', flow: 'media' }],
        animate: [{ chip: 'c', path: ['laptop', 'api'] }],
        metrics: { EDIT: 'saved', SENT: '~⅓ less (2020)', VERSIONS: '2' },
      },
    },
    {
      title: 'The phone gets only the change too',
      badge: 'documented',
      body: [
        'The whitepaper describes the other direction as well: with delta sync, only modified portions of files are downloaded or uploaded.',
        'If Alice’s phone already had version 1 saved for offline use, it needs just the one new block to rebuild version 2.',
      ],
      scene: {
        show: all,
        dim: ['history', 'local'],
        links: [{ from: 'api', to: 'blocks' }, { from: 'api', to: 'phone', flow: 'media', dashed: true }],
        chips: [{ id: 'p', at: 'phone', text: '7d0…', flow: 'media' }],
        animate: [{ chip: 'p', path: ['blocks', 'api', 'phone'] }],
        metrics: { EDIT: 'synced', SENT: '1 block each way', VERSIONS: '2' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['A save is a new list of hashes; only hashes the servers haven’t seen cost an upload.'],
      table: {
        head: ['', 'Version 1', 'Version 2'],
        rows: [
          ['Block 1', 'a3f…', 'a3f… (same block)'],
          ['Block 2', '9c2…', '9c2… (same block)'],
          ['Block 3', '51e…', '7d0… (new, uploaded)'],
        ],
      },
      keyIdea: 'Small change, small upload; old versions share the rest.',
      scene: {
        show: all,
        links: [...up!, { from: 'meta', to: 'history', dashed: true }, { from: 'api', to: 'phone', dashed: true }],
        metrics: { EDIT: 'one slide', SENT: '1 block', VERSIONS: '2' },
      },
    },
  ],
}
