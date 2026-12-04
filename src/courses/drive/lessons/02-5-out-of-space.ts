import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['account', 'meta', 'blocks', 'laptop', 'api', 'phone', 'local']

export const outOfSpace: Lesson = {
  id: '2.5',
  title: 'When You’re Out of Space',
  summary: 'What happens when an account goes over its storage limit: syncing stops, and on the free plan, more can happen.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['USED', 'LIMIT', 'SYNCING'],
  youWillLearn: [
    'What stops when an account is full',
    'What Dropbox may do to Basic accounts that stay over',
    'How syncing resumes',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.local(-3, 6.6),
  ],
  steps: [
    {
      title: 'A limit per account',
      badge: 'documented',
      body: [
        'Dropbox says a Dropbox Basic account includes 2 GB of storage space. Alice’s account record holds her plan and its limit, and the servers check it when she adds files.',
        'Today she has used 1.9 GB.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'meta', 'blocks'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'account', flow: 'read', dashed: true }],
        focus: [{ id: 'account', note: '1.9 of 2 GB' }],
        metrics: { USED: '1.9 GB', LIMIT: '2 GB', SYNCING: 'yes' },
      },
    },
    {
      title: 'Full: syncing stops',
      badge: 'documented',
      body: [
        'Alice adds a 300 MB video. Dropbox says that when an account is full, file syncing stops and you can’t upload new files. The desktop app shows “Your account is full and has stopped syncing”.',
        'The video stays on her laptop. It just doesn’t reach the servers or her other devices.',
      ],
      scene: {
        show: all,
        dim: ['meta', 'blocks'],
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'account', flow: 'read', dashed: true }],
        chips: [{ id: 'x', at: 'laptop', text: 'account full · not synced', flow: 'danger' }],
        animate: [{ chip: 'x', path: ['local', 'laptop'] }],
        bubbles: { phone: { text: 'No new video here', muted: true } },
        metrics: { USED: '2.2 GB on the laptop', LIMIT: '2 GB', SYNCING: 'stopped' },
      },
    },
    {
      title: 'Basic accounts that stay over',
      badge: 'documented',
      body: [
        'For Basic accounts over the limit, Dropbox says you may not be able to sync, upload, share, move or preview files.',
        'It also says that if the account remains over the limit, Dropbox may delete files you own to bring it below, and that you’ll receive email notifications about your options before any files are deleted.',
      ],
      keyIdea: 'Over the limit is a state to fix, not just a warning.',
      scene: {
        show: all,
        dim: ['local'],
        links: [{ from: 'api', to: 'account' }, { from: 'api', to: 'blocks', flow: 'danger', dashed: true }],
        chips: [{ id: 'e', at: 'laptop', text: 'email: your options', flow: 'control' }],
        animate: [{ chip: 'e', path: ['api', 'laptop'] }],
        focus: [{ id: 'blocks', note: 'Files at risk' }],
        metrics: { USED: 'over', LIMIT: '2 GB', SYNCING: 'stopped' },
      },
    },
    {
      title: 'Back under the limit',
      badge: 'documented',
      body: [
        'Alice frees up space, or moves to a plan with more. Dropbox says syncing resumes once the account is no longer full.',
        'The laptop then does what it would have done: commit, “need blocks”, upload, commit again. The video reaches the servers and her phone.',
      ],
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'meta' }, { from: 'api', to: 'phone', dashed: true }],
        chips: [{ id: 'v', at: 'blocks', text: 'video blocks', flow: 'media' }],
        animate: [{ chip: 'v', path: ['laptop', 'api', 'blocks'] }],
        metrics: { USED: 'under the limit', LIMIT: '—', SYNCING: 'resumed' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['What Dropbox says happens when an account is full.'],
      table: {
        head: ['', 'What happens'],
        rows: [
          ['Account full', 'syncing stops; no new uploads'],
          ['Basic, still over', 'may not sync, upload, share, move or preview'],
          ['Basic, stays over', 'files may be deleted, after email notices'],
          ['Back under', 'syncing resumes'],
        ],
      },
      keyIdea: 'The quota is checked on the servers, so a full account stops every device.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'meta' }],
        metrics: { USED: '—', LIMIT: '2 GB on Basic', SYNCING: 'only under the limit' },
      },
    },
  ],
}
