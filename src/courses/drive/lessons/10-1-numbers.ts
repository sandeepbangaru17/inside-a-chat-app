import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['account', 'meta', 'blocks', 'laptop', 'api', 'phone', 'shardA', 'notify', 'shardB']

export const numbers: Lesson = {
  id: '10.1',
  title: 'Numbers that Matter',
  summary: 'How big the real system is, by Dropbox’s own figures, and napkin math for what that means for blocks and metadata.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['USERS', 'FILES', 'ESTIMATE'],
  youWillLearn: [
    'Dropbox’s latest published user numbers',
    'How many blocks a file, and a petabyte, turn into',
    'Why metadata needs its own large system',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.shardA(-2.4, 6.8),
    cast.notify(0.2, 6.8),
    cast.shardB(2.6, 6.6),
  ],
  steps: [
    {
      title: '700 million accounts',
      badge: 'documented',
      body: [
        'In its third-quarter 2026 results (5 November 2026), Dropbox described more than 700 million registered users across about 180 countries.',
        'Registered is not the same as active: it counts everyone who ever signed up.',
      ],
      scene: {
        show: all,
        dim: ['shardA', 'shardB', 'notify', 'blocks', 'meta'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'phone', to: 'api', dashed: true }, { from: 'api', to: 'account' }],
        focus: [{ id: 'account', note: '700 M+ registered' }],
        metrics: { USERS: '700 M+ registered', FILES: '—', ESTIMATE: '—' },
      },
    },
    {
      title: '18 million paying',
      badge: 'documented',
      body: [
        'The same results give 18.20 million paying users.',
        'That is roughly 1 in 40 registered accounts. Everyone else who still uses Dropbox is on the free Basic plan, with its 2 GB and three devices.',
      ],
      scene: {
        show: all,
        dim: ['shardA', 'shardB', 'notify', 'blocks', 'meta'],
        links: [{ from: 'api', to: 'account' }],
        focus: [{ id: 'account', note: '18.20 M paying' }],
        metrics: { USERS: '18.20 M paying', FILES: '—', ESTIMATE: '≈ 1 in 40' },
      },
    },
    {
      title: 'Hundreds of billions of files',
      badge: 'reported',
      body: [
        'When Dropbox’s engineers wrote about their new sync engine in 2020, they described the system as holding hundreds of billions of files, trillions of file revisions, and exabytes of customer data.',
        'An exabyte is a million terabytes.',
      ],
      scene: {
        show: all,
        dim: ['laptop', 'phone', 'notify', 'account'],
        links: [{ from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }, { from: 'meta', to: 'shardA', dashed: true }, { from: 'meta', to: 'shardB', dashed: true }],
        focus: [
          { id: 'meta', note: 'Trillions of revisions' },
          { id: 'blocks', note: 'Exabytes' },
        ],
        metrics: { USERS: '700 M+', FILES: 'hundreds of billions (2020)', ESTIMATE: '—' },
      },
    },
    {
      title: 'Napkin math: blocks',
      badge: 'model',
      body: [
        'With 4 MB blocks, a 1 GB video is about 250 blocks. A petabyte is about 250 million blocks, and an exabyte about 250 billion.',
        'So block storage holds hundreds of billions of objects or more, each found by its hash. Rough figures for scale, not Dropbox’s numbers.',
      ],
      scene: {
        show: all,
        dim: ['account', 'notify', 'shardA', 'shardB', 'phone', 'meta'],
        links: [{ from: 'laptop', to: 'api', flow: 'request' }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'v', at: 'blocks', text: '1 GB ≈ 250 blocks', flow: 'media' }],
        animate: [{ chip: 'v', path: ['laptop', 'api', 'blocks'] }],
        metrics: { USERS: '—', FILES: '—', ESTIMATE: '1 EB ≈ 250 B blocks' },
      },
    },
    {
      title: 'Napkin math: metadata',
      badge: 'model',
      body: [
        'Each file version needs a metadata row: name, folder, size, time, block list. Say 1 KB each. A trillion revisions is then about a petabyte of metadata.',
        'Small next to exabytes of contents, but it is read on every sync and every listing, so it must be fast. That’s why it is spread across many database shards.',
      ],
      keyIdea: 'Contents are big; metadata is busy.',
      scene: {
        show: all,
        dim: ['account', 'notify', 'blocks', 'laptop', 'phone'],
        links: [{ from: 'api', to: 'meta' }, { from: 'meta', to: 'shardA' }, { from: 'meta', to: 'shardB' }],
        chips: [
          { id: 'a', at: 'shardA', text: 'some users’ rows', flow: 'request' },
          { id: 'b', at: 'shardB', text: 'other users’ rows', flow: 'request' },
        ],
        animate: [[{ chip: 'a', path: ['meta', 'shardA'] }, { chip: 'b', path: ['meta', 'shardB'] }]],
        metrics: { USERS: '—', FILES: 'a trillion revisions', ESTIMATE: '≈ 1 PB of metadata' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['The published numbers, and what they imply.'],
      table: {
        head: ['Number', 'Source'],
        rows: [
          ['700 M+ registered users, ~180 countries', 'Q3 2026 results'],
          ['18.20 M paying users', 'Q3 2026 results'],
          ['Hundreds of billions of files, exabytes', 'engineering post, 2020'],
          ['~250 billion blocks per exabyte', 'napkin math'],
          ['~1 PB of metadata per trillion versions', 'napkin math'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'phone', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }, { from: 'meta', to: 'shardA' }, { from: 'meta', to: 'shardB' }],
        metrics: { USERS: '700 M+', FILES: 'hundreds of billions', ESTIMATE: 'exabytes' },
      },
    },
  ],
}
