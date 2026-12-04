import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['deleted', 'meta', 'laptop', 'api', 'bob', 'outside', 'work']

export const whatDeletingCantReach: Lesson = {
  id: '6.4',
  title: 'What Deleting Can’t Reach',
  summary: 'The copies a delete never touches: downloads, attachments, devices that are offline, and the time servers take to forget.',
  minutes: 4,
  level: 'Intermediate',
  metrics: ['IN DROPBOX', 'ELSEWHERE', 'REACHABLE'],
  youWillLearn: [
    'Which copies of a file live outside Dropbox’s reach',
    'Why an offline device keeps a file until it reconnects',
    'Why removal from servers and backups takes time',
  ],
  actors: [
    cast.deleted(-2.4, 0.2),
    cast.meta(0.4, -0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.bob(2.8, 3.6),
    cast.work(-2.4, 6.8),
    cast.outside(1.6, 6.8),
  ],
  steps: [
    {
      title: 'Copies outside the folder',
      badge: 'model',
      body: [
        'Before Alice deleted the budget, Bob dragged a copy onto his desktop, outside his Dropbox folder, and emailed it to a colleague.',
        'Those copies aren’t in Dropbox at all. The app syncs only its own folder, so the delete never reaches them.',
      ],
      keyIdea: 'Dropbox can only delete what is in Dropbox.',
      scene: {
        show: all,
        dim: ['work', 'deleted'],
        links: [{ from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 'o', at: 'outside', text: 'budget.xlsx (copy)', flow: 'danger' }],
        animate: [{ chip: 'o', path: ['bob', 'outside'] }],
        metrics: { 'IN DROPBOX': 'deleted', ELSEWHERE: 'desktop + email', REACHABLE: 'no' },
      },
    },
    {
      title: 'A device that is offline',
      badge: 'model',
      body: [
        'Alice’s work laptop has been switched off in a drawer for a week. It hasn’t heard about the delete, so its copy is still on its disk.',
        'In this model, when it next goes online it asks what changed and removes the file. Until then, it’s a copy that sync can’t reach.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }, { from: 'work', to: 'api', dashed: true }],
        focus: [{ id: 'work', note: 'Offline: still has it' }],
        metrics: { 'IN DROPBOX': 'deleted', ELSEWHERE: 'an offline laptop', REACHABLE: 'when it reconnects' },
      },
    },
    {
      title: 'Back online',
      badge: 'model',
      body: [
        'The work laptop wakes up, reconnects and syncs: the servers say the budget was deleted, and the app removes its copy.',
        'Sync can reach any device that is still linked and running the app. It can’t reach a device that never comes back online.',
      ],
      scene: {
        show: all,
        dim: ['outside', 'bob'],
        links: [{ from: 'api', to: 'work', flow: 'danger', dashed: true }],
        chips: [{ id: 'w', at: 'work', text: 'budget.xlsx removed', flow: 'danger', erased: true }],
        animate: [{ chip: 'w', path: ['api', 'work'] }],
        metrics: { 'IN DROPBOX': 'deleted', ELSEWHERE: 'none on linked devices', REACHABLE: 'yes, once online' },
      },
    },
    {
      title: 'Servers take time to forget',
      badge: 'documented',
      body: [
        'Even on the servers, gone isn’t instant. For a whole account, Dropbox’s privacy policy says it starts deleting information 30 days after the account is deleted, and that removing it from servers and backups can take longer.',
        'Lesson 9.3 covers leaving Dropbox completely.',
      ],
      scene: {
        show: all,
        dim: ['outside', 'bob', 'work', 'laptop'],
        links: [{ from: 'meta', to: 'deleted', dashed: true }, { from: 'api', to: 'meta' }],
        focus: [{ id: 'deleted', note: 'Deletion takes time' }],
        metrics: { 'IN DROPBOX': 'being deleted', ELSEWHERE: '—', REACHABLE: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['A delete reaches every copy Dropbox syncs, eventually. It never reaches copies that left Dropbox.'],
      table: {
        head: ['Copy', 'Does the delete reach it?'],
        rows: [
          ['Linked devices, online', 'yes, at the next sync'],
          ['A linked device that is offline', 'when it reconnects'],
          ['Downloads, attachments, copies elsewhere', 'no'],
          ['Dropbox’s servers', 'after the recovery period'],
        ],
      },
      keyIdea: 'Once a copy leaves Dropbox, Dropbox can’t delete it.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }, { from: 'meta', to: 'deleted', dashed: true }, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }, { from: 'work', to: 'api', dashed: true }],
        metrics: { 'IN DROPBOX': 'deleted', ELSEWHERE: 'out of reach', REACHABLE: 'only inside Dropbox' },
      },
    },
  ],
}
