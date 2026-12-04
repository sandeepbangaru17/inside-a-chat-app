import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['history', 'meta', 'blocks', 'laptop', 'api', 'bob', 'web']

export const rewind: Lesson = {
  id: '6.3',
  title: 'Rewind',
  summary: 'Undoing hundreds of changes at once: what Dropbox Rewind does, which plans have it, and why it can only reach back as far as version history.',
  minutes: 4,
  level: 'Intermediate',
  metrics: ['FILES CHANGED', 'REWIND TO', 'LIMIT'],
  youWillLearn: [
    'What Rewind does that restoring one file doesn’t',
    'Which plans include it',
    'Why it is limited by version history',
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
      title: 'Many changes at once',
      badge: 'model',
      body: [
        'One afternoon something goes wrong on Alice’s laptop: a script renames and overwrites 400 files in her Dropbox folder. The desktop app syncs every change, so the damage reaches Bob’s laptop too.',
        'Restoring 400 files one at a time would take all day.',
      ],
      scene: {
        show: all,
        dim: ['web', 'history'],
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'bob', flow: 'danger', dashed: true }],
        chips: [
          { id: 'c', at: 'meta', text: '400 files changed', flow: 'danger' },
          { id: 'b', at: 'bob', text: '400 files changed', flow: 'danger' },
        ],
        animate: [{ chip: 'c', path: ['laptop', 'api', 'meta'] }, { chip: 'b', path: ['api', 'bob'] }],
        metrics: { 'FILES CHANGED': '400', 'REWIND TO': '—', LIMIT: '—' },
      },
    },
    {
      title: 'What Rewind does',
      badge: 'documented',
      body: [
        'Dropbox describes Rewind as a tool that lets you undo many changes at once. Alice picks a folder (or her whole account) and a moment before the trouble started.',
        'Dropbox says Rewind is available on Dropbox Backup and on Plus, Family, Professional, Essentials, Standard, Advanced, Business, Business Plus and Enterprise. Not on Basic.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'laptop', 'blocks'],
        links: [{ from: 'web', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'r', at: 'meta', text: 'rewind: Tuesday 2 PM', flow: 'control' }],
        animate: [{ chip: 'r', path: ['web', 'api', 'meta'] }],
        metrics: { 'FILES CHANGED': '400', 'REWIND TO': 'Tuesday 2 PM', LIMIT: '—' },
      },
    },
    {
      title: 'Only as far as version history',
      badge: 'documented',
      body: [
        'Dropbox says Rewind can only undo changes made within the account’s version history. On a plan with 180 days of history, Alice can rewind up to 180 days; a change older than that can’t be undone.',
      ],
      keyIdea: 'Rewind uses version history; it can’t reach further back.',
      scene: {
        show: all,
        dim: ['bob', 'laptop', 'web', 'blocks'],
        links: [{ from: 'meta', to: 'history', dashed: true }],
        focus: [{ id: 'history', note: 'The limit for Rewind' }],
        metrics: { 'FILES CHANGED': '400', 'REWIND TO': 'Tuesday 2 PM', LIMIT: 'version history' },
      },
    },
    {
      title: 'How it works, in this model',
      badge: 'model',
      body: [
        'In this model, for each file the servers find which version was current at 2 PM on Tuesday and make it current again. Dropbox says Rewind undoes file edits, renames, additions and deletions, but not permanently deleted files.',
        'It is the single-file restore from lesson 6.1, done for every file at once. Then every device syncs the result.',
      ],
      scene: {
        show: all,
        links: [{ from: 'history', to: 'meta', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'laptop', flow: 'response', dashed: true }, { from: 'api', to: 'bob', flow: 'response', dashed: true }],
        chips: [
          { id: 'a', at: 'laptop', text: '400 files as of Tue 2 PM', flow: 'response' },
          { id: 'b', at: 'bob', text: '400 files as of Tue 2 PM', flow: 'response' },
        ],
        animate: [[{ chip: 'a', path: ['meta', 'api', 'laptop'] }, { chip: 'b', path: ['meta', 'api', 'bob'] }]],
        metrics: { 'FILES CHANGED': '0', 'REWIND TO': 'Tuesday 2 PM', LIMIT: 'version history' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Rewind turns back a folder or a whole account to a moment in time.'],
      table: {
        head: ['', 'Rewind'],
        rows: [
          ['What it does', 'undoes many changes at once'],
          ['Plans', 'Backup, Plus and up; not Basic'],
          ['How far back', 'within version history'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'web', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'meta' }, { from: 'history', to: 'meta', dashed: true }],
        metrics: { 'FILES CHANGED': '0', 'REWIND TO': 'a chosen moment', LIMIT: 'version history' },
      },
    },
  ],
}
