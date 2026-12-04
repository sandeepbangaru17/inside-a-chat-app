import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['history', 'meta', 'blocks', 'laptop', 'api', 'bob', 'web']
const save: Scene['links'] = [
  { from: 'laptop', to: 'api', flow: 'request', dashed: true },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]

export const versionHistory: Lesson = {
  id: '6.1',
  title: 'Version History',
  summary: 'Every save becomes a version. How long Dropbox keeps them, how restoring works, and why old versions cost so little to keep.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['VERSIONS', 'KEPT FOR', 'CURRENT'],
  youWillLearn: [
    'What a version is, in terms of blocks and metadata',
    'How long version history lasts on each plan',
    'What restoring an old version really changes',
  ],
  actors: [
    cast.history(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.bob(2.8, 3.6),
    cast.web(0.2, 6.8),
  ],
  steps: [
    {
      title: 'Every save is a version',
      badge: 'model',
      body: [
        'Alice edits her report on Monday, Tuesday and Wednesday. Each save sends the servers a new list of blocks for the file.',
        'The old list isn’t thrown away. In this model the metadata keeps each earlier list as a version, with when it was saved and by whom.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'web'],
        links: [...save!, { from: 'meta', to: 'history', dashed: true }],
        chips: [
          { id: 'v', at: 'meta', text: 'report · v3 (Wed)', flow: 'request' },
          { id: 'h', at: 'history', text: 'v1 Mon · v2 Tue', flow: 'control' },
        ],
        animate: [{ chip: 'v', path: ['laptop', 'api', 'meta'] }, { chip: 'h', path: ['meta', 'history'] }],
        metrics: { VERSIONS: '3', 'KEPT FOR': '—', CURRENT: 'v3' },
      },
    },
    {
      title: 'How long versions last',
      badge: 'documented',
      body: ['Dropbox says how long version history goes back depends on the plan.'],
      table: {
        head: ['Plan', 'Version history'],
        rows: [
          ['Basic, Plus, Family', '30 days'],
          ['Professional, Essentials, Business, Standard', '180 days'],
          ['Business Plus, Advanced, Enterprise', '365 days'],
        ],
      },
      scene: {
        show: all,
        dim: ['bob', 'web', 'blocks', 'laptop'],
        links: [{ from: 'api', to: 'meta' }, { from: 'meta', to: 'history', dashed: true }],
        focus: [{ id: 'history', note: '30, 180 or 365 days' }],
        metrics: { VERSIONS: '3', 'KEPT FOR': 'by plan', CURRENT: 'v3' },
      },
    },
    {
      title: 'Why versions are cheap',
      badge: 'model',
      body: [
        'Alice changed one paragraph on Tuesday, so most of the file’s blocks are the same as Monday’s. Blocks are stored by hash, so the two versions can point at the same blocks.',
        'Only the blocks that changed are new. A long history of small edits costs little extra storage.',
      ],
      keyIdea: 'A version is a list of blocks; unchanged blocks are shared.',
      scene: {
        show: all,
        dim: ['bob', 'web', 'laptop'],
        links: [{ from: 'history', to: 'blocks', dashed: true }, { from: 'meta', to: 'blocks', dashed: true }],
        focus: [{ id: 'blocks', note: 'Shared by v1, v2 and v3' }],
        chips: [{ id: 'n', at: 'blocks', text: '1 new block in v2', flow: 'media' }],
        metrics: { VERSIONS: '3', 'KEPT FOR': 'by plan', CURRENT: 'v3' },
      },
    },
    {
      title: 'Restoring a version',
      badge: 'model',
      body: [
        'Wednesday’s edit was a mistake. On dropbox.com Alice picks Tuesday’s version and restores it.',
        'In this model nothing is copied: the metadata says “the current version is Tuesday’s block list” again. Her laptop and Bob’s are told the file changed, and fetch it like any other edit.',
      ],
      scene: {
        show: all,
        links: [{ from: 'web', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'meta' }, { from: 'history', to: 'meta', dashed: true }, { from: 'api', to: 'laptop', flow: 'response', dashed: true }, { from: 'api', to: 'bob', flow: 'response', dashed: true }],
        chips: [
          { id: 'r', at: 'meta', text: 'current = v2', flow: 'control' },
          { id: 'a', at: 'laptop', text: 'report (v2)', flow: 'response' },
          { id: 'b', at: 'bob', text: 'report (v2)', flow: 'response' },
        ],
        animate: [{ chip: 'r', path: ['web', 'api', 'meta'] }, [{ chip: 'a', path: ['api', 'laptop'] }, { chip: 'b', path: ['api', 'bob'] }]],
        metrics: { VERSIONS: '4', 'KEPT FOR': 'by plan', CURRENT: 'v2 again' },
      },
    },
    {
      title: 'Older than the window',
      badge: 'model',
      body: [
        'Versions older than the plan’s window drop out of the history. On Basic, a version from 40 days ago is no longer offered.',
        'So version history is a safety net for recent mistakes, not a permanent archive of every draft.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'web', 'laptop', 'api'],
        links: [{ from: 'meta', to: 'history', dashed: true }],
        chips: [{ id: 'o', at: 'history', text: 'v0 · 40 days old', flow: 'danger', erased: true }],
        metrics: { VERSIONS: 'last 30 days', 'KEPT FOR': '30 days (Basic)', CURRENT: 'v2' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Every save keeps the previous block list as a version, for a time set by the plan.'],
      table: {
        head: ['', 'What happens'],
        rows: [
          ['Save', 'a new block list; the old one becomes a version'],
          ['Restore', 'an old list becomes current again'],
          ['After 30, 180 or 365 days', 'the version is no longer offered'],
        ],
      },
      keyIdea: 'Versions are cheap because blocks are shared.',
      scene: {
        show: all,
        links: [...save!, { from: 'meta', to: 'history', dashed: true }],
        metrics: { VERSIONS: 'many', 'KEPT FOR': '30 / 180 / 365 days', CURRENT: 'the latest' },
      },
    },
  ],
}
