import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['account', 'meta', 'blocks', 'laptop', 'api', 'deleted', 'local', 'bob', 'outside']

export const leaving: Lesson = {
  id: '9.3',
  title: 'Leaving Dropbox',
  summary: 'Getting your files out, deleting the account, and what deleting can’t reach.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['FILES', 'ON THE SERVERS', 'ELSEWHERE'],
  youWillLearn: [
    'Why online-only files need care before you leave',
    'What the Privacy Policy says happens after deleting an account',
    'Which copies an account deletion can’t touch',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.deleted(2.8, 3.6, { label: 'Deletion', sub: 'starts after 30 days' }),
    cast.local(-3, 6.6),
    cast.bob(0.2, 6.8),
    cast.outside(2.6, 6.6),
  ],
  steps: [
    {
      title: 'Your copy first',
      badge: 'model',
      body: [
        'Before leaving, Alice wants everything on her own disk. Files kept available offline are already in her laptop’s Dropbox folder.',
        'Online-only files aren’t: they are placeholders, and Dropbox says their contents are stored in the cloud. She has to download them before the account goes.',
      ],
      scene: {
        show: all,
        dim: ['account', 'deleted', 'bob', 'outside'],
        links: [{ from: 'api', to: 'blocks' }, { from: 'api', to: 'laptop', flow: 'response', dashed: true }, { from: 'laptop', to: 'local' }],
        chips: [{ id: 'd', at: 'local', text: 'online-only files, downloaded', flow: 'response' }],
        animate: [{ chip: 'd', path: ['blocks', 'api', 'laptop', 'local'] }],
        metrics: { FILES: 'on her disk', 'ON THE SERVERS': 'everything', ELSEWHERE: '—' },
      },
    },
    {
      title: 'Deleting the account',
      badge: 'documented',
      body: [
        'Alice deletes her account. Dropbox’s Privacy Policy says that after an account is deleted, it will initiate deletion of the information after 30 days.',
        'Those 30 days are a waiting period before deletion starts, not the end of it.',
      ],
      keyIdea: 'Deleting an account starts a process.',
      scene: {
        show: all,
        dim: ['bob', 'outside', 'local'],
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'deleted', flow: 'danger', dashed: true }],
        chips: [{ id: 'x', at: 'deleted', text: 'account deleted · day 0', flow: 'danger' }],
        animate: [{ chip: 'x', path: ['laptop', 'api', 'deleted'] }],
        metrics: { FILES: 'on her disk', 'ON THE SERVERS': 'waiting 30 days', ELSEWHERE: '—' },
      },
    },
    {
      title: 'Servers and backups',
      badge: 'documented',
      body: [
        'Once deletion starts, the policy says there might be some latency in deleting the information from Dropbox’s servers and back-up storage.',
        'In this course’s model: the metadata goes, and then the blocks it pointed to, as the systems that hold them catch up.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'outside', 'local', 'laptop'],
        links: [{ from: 'deleted', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        chips: [
          { id: 'm', at: 'meta', text: 'Alice’s files', flow: 'danger', erased: true },
          { id: 'b', at: 'blocks', text: 'her blocks', flow: 'danger', erased: true },
        ],
        metrics: { FILES: 'on her disk', 'ON THE SERVERS': 'being deleted', ELSEWHERE: '—' },
      },
    },
    {
      title: 'Copies on her devices',
      badge: 'model',
      body: [
        'The files in her laptop’s Dropbox folder are ordinary files on her disk. Deleting the account stops them syncing; in this model it doesn’t reach into her laptop and remove them.',
        'They are now simply hers.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'outside', 'meta', 'blocks'],
        links: [{ from: 'laptop', to: 'local' }],
        focus: [{ id: 'local', note: 'Stays on her disk' }],
        metrics: { FILES: 'hers, not synced', 'ON THE SERVERS': 'being deleted', ELSEWHERE: '—' },
      },
    },
    {
      title: 'Copies she gave away',
      badge: 'model',
      body: [
        'Bob downloaded one of her files last year. Someone else saved a copy from a shared link. Those are files on other people’s devices, outside her account.',
        'No account deletion reaches them.',
      ],
      scene: {
        show: all,
        dim: ['meta', 'blocks', 'account'],
        links: [{ from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [
          { id: 'b', at: 'bob', text: 'downloaded copy', flow: 'danger' },
          { id: 'o', at: 'outside', text: 'saved from a link', flow: 'danger' },
        ],
        metrics: { FILES: 'hers', 'ON THE SERVERS': 'being deleted', ELSEWHERE: 'copies others made' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Leaving is three separate questions.'],
      table: {
        head: ['Copy', 'After deleting the account'],
        rows: [
          ['On Dropbox’s servers', 'deletion starts after 30 days, then takes time'],
          ['On Alice’s own devices', 'stays, no longer synced'],
          ['Downloads and copies by others', 'out of reach'],
        ],
      },
      keyIdea: 'Download first, delete second, and remember the copies you shared.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'local' }, { from: 'api', to: 'deleted', flow: 'danger', dashed: true }, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        metrics: { FILES: 'hers', 'ON THE SERVERS': 'deleted over time', ELSEWHERE: 'out of reach' },
      },
    },
  ],
}
