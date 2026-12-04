import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const pop: ActorDef = { id: 'pop', kind: 'cloud', label: 'Edge PoPs', sub: '31 locations · no user data cached', ...at(2.6, 6.8) }
const all = ['account', 'meta', 'blocks', 'laptop', 'api', 'preview', 'local', 'pop', 'history']

export const dataMap: Lesson = {
  id: '7.1',
  title: 'The Data Map',
  summary: 'Every kind of data in a cloud drive, where Dropbox says it is kept, and for how long. The whole course on one map.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['DATA', 'WHERE', 'HOW LONG'],
  youWillLearn: [
    'Where file metadata, file blocks and previews are stored',
    'What the edge locations near you do and don’t keep',
    'How long each kind of data lasts',
  ],
  actors: [
    cast.account(-2.6, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.6, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.preview(2.8, 3.4),
    cast.local(-2.6, 6.8),
    cast.history(0.2, 6.8),
    pop,
  ],
  steps: [
    {
      title: 'Your account',
      badge: 'model',
      body: [
        'Start with Alice herself: her email, her plan, the devices she has linked. In this model that is the account record, kept for as long as the account exists.',
        'Everything else on the map hangs off it.',
      ],
      scene: {
        show: all,
        dim: ['meta', 'blocks', 'preview', 'local', 'pop', 'history'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'account' }],
        chips: [{ id: 'a', at: 'account', text: 'email · plan · devices', flow: 'request' }],
        animate: [{ chip: 'a', path: ['laptop', 'api', 'account'] }],
        metrics: { DATA: 'account', WHERE: 'accounts', 'HOW LONG': 'while the account exists' },
      },
    },
    {
      title: 'File metadata',
      badge: 'documented',
      body: [
        'Names, folders, sizes, versions and block lists. Dropbox’s security whitepaper says file metadata is stored in the United States, on Dropbox’s own servers, in a transactional key-value store with multi-version concurrency control.',
        '“Multi-version” fits: the store is built to keep more than one version of a record.',
      ],
      scene: {
        show: all,
        dim: ['account', 'blocks', 'preview', 'local', 'pop', 'history'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'm', at: 'meta', text: 'report · v3 · [a3f…, 9c2…]', flow: 'request' }],
        animate: [{ chip: 'm', path: ['laptop', 'api', 'meta'] }],
        focus: [{ id: 'meta', note: 'In the US' }],
        metrics: { DATA: 'metadata', WHERE: 'US, Dropbox servers', 'HOW LONG': 'while the file exists' },
      },
    },
    {
      title: 'File contents',
      badge: 'documented',
      body: [
        'The whitepaper says file blocks are encrypted and stored in one of two systems: Amazon Web Services or Magic Pocket, Dropbox’s own storage system. Each block is fetched by its hash.',
        'Most customers’ blocks are in the US. Dropbox lists extra storage regions in Australia, the EU, Japan and the UK.',
      ],
      scene: {
        show: all,
        dim: ['account', 'meta', 'preview', 'local', 'pop', 'history'],
        links: [{ from: 'laptop', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'b', at: 'blocks', text: 'encrypted blocks', flow: 'media' }],
        animate: [{ chip: 'b', path: ['laptop', 'api', 'blocks'] }],
        focus: [{ id: 'blocks', note: 'Magic Pocket or AWS' }],
        metrics: { DATA: 'blocks', WHERE: 'Magic Pocket or AWS', 'HOW LONG': 'while any version uses them' },
      },
    },
    {
      title: 'Previews',
      badge: 'documented',
      body: [
        'Thumbnails and document previews are made by preview servers, which the whitepaper says read file blocks from block storage to generate them.',
        'It also says previews (and Paper docs) are currently stored in the United States for all customers, even where the files themselves are stored elsewhere.',
      ],
      scene: {
        show: all,
        dim: ['account', 'meta', 'local', 'pop', 'history', 'laptop'],
        links: [{ from: 'blocks', to: 'preview', flow: 'media' }, { from: 'preview', to: 'api', dashed: true }],
        chips: [{ id: 'p', at: 'preview', text: 'thumbnail', flow: 'media' }],
        animate: [{ chip: 'p', path: ['blocks', 'preview'] }],
        metrics: { DATA: 'previews', WHERE: 'US', 'HOW LONG': 'model: while the file exists' },
      },
    },
    {
      title: 'Edges near you',
      badge: 'documented',
      body: [
        'Dropbox runs points of presence in 31 locations around the world, so a connection starts close to the user.',
        'The whitepaper says no user data is cached at these locations. They speed up the connection; the files stay in the storage systems.',
      ],
      scene: {
        show: all,
        dim: ['account', 'meta', 'blocks', 'preview', 'local', 'history'],
        links: [{ from: 'laptop', to: 'pop', dashed: true }, { from: 'pop', to: 'api' }],
        focus: [{ id: 'pop', note: 'Nothing cached here' }],
        metrics: { DATA: 'none', WHERE: '31 edge locations', 'HOW LONG': '—' },
      },
    },
    {
      title: 'Copies on devices, and history',
      badge: 'documented',
      body: [
        'Every linked computer keeps the files it syncs, apart from online-only ones, for as long as they’re in Dropbox and the device stays linked.',
        'On the servers, earlier versions and deleted files are kept for the plan’s window: 30, 180 or 365 days, Dropbox says.',
      ],
      scene: {
        show: all,
        dim: ['account', 'pop', 'preview'],
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'meta', to: 'history', dashed: true }],
        chips: [
          { id: 'l', at: 'local', text: 'synced files', flow: 'response' },
          { id: 'h', at: 'history', text: 'versions · deleted', flow: 'control' },
        ],
        metrics: { DATA: 'device copies, history', WHERE: 'laptops; servers', 'HOW LONG': 'synced; 30/180/365 days' },
      },
    },
    {
      title: 'Recap: the data map',
      badge: 'documented',
      body: ['Where each kind of data lives, as Dropbox describes it, and how long it stays.'],
      table: {
        head: ['Data', 'Where', 'How long'],
        rows: [
          ['File metadata', 'US, Dropbox’s servers', 'while the file exists'],
          ['File blocks', 'Magic Pocket or AWS; some regions abroad', 'while a version uses them'],
          ['Previews', 'US', 'model: while the file exists'],
          ['Versions, deleted files', 'servers', '30, 180 or 365 days by plan'],
          ['Synced copies', 'each linked computer', 'until removed by sync'],
          ['Edge PoPs', '31 locations', 'no user data cached'],
        ],
      },
      keyIdea: 'Metadata in the US; blocks where the plan says.',
      scene: {
        show: all,
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'account' }, { from: 'blocks', to: 'preview' }, { from: 'meta', to: 'history', dashed: true }],
        metrics: { DATA: 'everything', WHERE: 'see the table', 'HOW LONG': 'see the table' },
      },
    },
  ],
}
