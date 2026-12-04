import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['deleted', 'meta', 'blocks', 'laptop', 'api', 'bob', 'phone', 'web']

export const deletingRestoring: Lesson = {
  id: '6.2',
  title: 'Deleting and Restoring',
  summary: 'What a delete does on each device and on the servers, how long a deleted file can be brought back, and when it really goes.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['FILE', 'ON DEVICES', 'RECOVERABLE'],
  youWillLearn: [
    'Why deleting on one device deletes it everywhere',
    'How long deleted files can be recovered on each plan',
    'When a deleted file can no longer be recovered',
  ],
  actors: [
    cast.deleted(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.bob(2.8, 3.6),
    cast.web(-2.4, 6.8),
    cast.phone(0.4, 6.8),
  ],
  steps: [
    {
      title: 'Delete on the laptop',
      badge: 'model',
      body: [
        'Alice drags an old budget file from her Dropbox folder to the bin. The desktop app notices, just as it notices a save, and tells the servers.',
        'In this model the servers don’t erase anything yet. The metadata marks the file as deleted and moves it out of the folder listing.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'phone', 'web'],
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }, { from: 'meta', to: 'deleted', dashed: true }],
        chips: [{ id: 'd', at: 'deleted', text: 'budget.xlsx · deleted', flow: 'danger' }],
        animate: [{ chip: 'd', path: ['laptop', 'api', 'meta', 'deleted'] }],
        metrics: { FILE: 'deleted', 'ON DEVICES': 'removed from the laptop', RECOVERABLE: 'yes' },
      },
    },
    {
      title: 'Every device follows',
      badge: 'model',
      body: [
        'A delete syncs like any other change. Bob shares the folder, so his laptop is told something changed, asks what, and removes its own copy. Alice’s phone stops listing it.',
        'That is the flip side of sync: a mistake on one device spreads to all of them.',
      ],
      keyIdea: 'A delete is a change, and changes sync.',
      scene: {
        show: all,
        dim: ['web'],
        links: [{ from: 'api', to: 'bob', flow: 'danger', dashed: true }, { from: 'api', to: 'phone', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [
          { id: 'b', at: 'bob', text: 'budget.xlsx removed', flow: 'danger' },
          { id: 'p', at: 'phone', text: 'no longer listed', flow: 'danger' },
        ],
        animate: [[{ chip: 'b', path: ['api', 'bob'] }, { chip: 'p', path: ['api', 'phone'] }]],
        metrics: { FILE: 'deleted', 'ON DEVICES': 'removed everywhere', RECOVERABLE: 'yes' },
      },
    },
    {
      title: 'The recovery period',
      badge: 'documented',
      body: [
        'Dropbox says the recovery period depends on the plan: 30 days on Basic, Plus and Family; 180 days on Professional, Essentials, Standard and Business; 365 days on Advanced, Business Plus, Enterprise and Education.',
        'It adds that some add-ons may give longer recovery periods.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'phone', 'laptop', 'web'],
        links: [{ from: 'meta', to: 'deleted', dashed: true }],
        focus: [{ id: 'deleted', note: '30, 180 or 365 days' }],
        metrics: { FILE: 'deleted', 'ON DEVICES': 'none', RECOVERABLE: 'for 30 / 180 / 365 days' },
      },
    },
    {
      title: 'Restoring',
      badge: 'documented',
      body: [
        'A week later Alice needs the budget after all. Within the recovery period, Dropbox lets her recover deleted files and folders, for example from dropbox.com.',
        'In this model the metadata lists the file in its folder again, still pointing at the same blocks, and every device syncs it back.',
      ],
      scene: {
        show: all,
        dim: ['phone'],
        links: [{ from: 'web', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'meta' }, { from: 'deleted', to: 'meta', dashed: true }, { from: 'api', to: 'laptop', flow: 'response', dashed: true }, { from: 'api', to: 'bob', flow: 'response', dashed: true }],
        chips: [
          { id: 'r', at: 'meta', text: 'budget.xlsx restored', flow: 'control' },
          { id: 'a', at: 'laptop', text: 'budget.xlsx', flow: 'response' },
          { id: 'b', at: 'bob', text: 'budget.xlsx', flow: 'response' },
        ],
        animate: [{ chip: 'r', path: ['web', 'api', 'meta'] }, [{ chip: 'a', path: ['api', 'laptop'] }, { chip: 'b', path: ['api', 'bob'] }]],
        metrics: { FILE: 'restored', 'ON DEVICES': 'back everywhere', RECOVERABLE: '—' },
      },
    },
    {
      title: 'After the window',
      badge: 'documented',
      body: [
        'Dropbox says that if the recovery period has expired and the file has been permanently deleted, it can’t be recovered.',
        'It also says some files may be permanently deleted earlier, if they’re subject to a data disposition policy, a rule a company can set for its team’s files.',
      ],
      keyIdea: 'Deleted means “recoverable for a while”, then gone.',
      scene: {
        show: all,
        dim: ['bob', 'phone', 'web', 'laptop'],
        links: [{ from: 'meta', to: 'deleted', flow: 'danger', dashed: true }],
        chips: [{ id: 'x', at: 'deleted', text: 'budget.xlsx · expired', flow: 'danger', erased: true }],
        metrics: { FILE: 'permanently deleted', 'ON DEVICES': 'none', RECOVERABLE: 'no' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Deleting is two steps: first the file stops being listed everywhere, then, after the recovery period, it is permanently deleted.'],
      table: {
        head: ['Plan', 'Recovery period'],
        rows: [
          ['Basic, Plus, Family', '30 days'],
          ['Professional, Essentials, Standard, Business', '180 days'],
          ['Advanced, Business Plus, Enterprise, Education', '365 days'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }, { from: 'meta', to: 'deleted', dashed: true }],
        metrics: { FILE: 'deleted', 'ON DEVICES': 'removed everywhere', RECOVERABLE: 'within the period' },
      },
    },
  ],
}
