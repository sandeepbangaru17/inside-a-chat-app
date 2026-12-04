import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const panda: ActorDef = { id: 'panda', kind: 'server', label: 'Panda', sub: 'transactional key-value layer', ...at(-0.2, 0.4) }
const all = ['laptop', 'api', 'meta', 'panda', 'shardA', 'shardB']

export const metadataAtScale: Lesson = {
  id: '7.3',
  title: 'Metadata at Scale',
  summary: 'Hundreds of billions of files, each with a history. How Dropbox’s engineers have described keeping that metadata, from a single journal to a petabyte-scale store.',
  minutes: 6,
  level: 'Advanced',
  metrics: ['STORE', 'SPLIT ACROSS', 'WHERE'],
  youWillLearn: [
    'What the Server File Journal recorded',
    'Why metadata is split across many databases',
    'What Edgestore and Panda are',
  ],
  actors: [cast.laptop(-3, 3.6), cast.api(-0.6, 3.4), cast.meta(2.6, 3.6), panda, cast.shardA(-2.4, 6.8), cast.shardB(1.6, 6.8)],
  steps: [
    {
      title: 'The journal',
      badge: 'reported',
      body: [
        'In 2014 Dropbox’s engineers described the Server File Journal: an append-only record where each row is a particular version of a file.',
        'Rows are grouped by namespace, the root of a folder tree such as Alice’s own Dropbox or a shared folder, and numbered with a journal ID that only goes up. A device asks for “everything after number 41” to catch up.',
      ],
      scene: {
        show: all,
        dim: ['panda', 'shardA', 'shardB'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'j', at: 'meta', text: 'ns 7 · JID 42 · report v3', flow: 'request' }],
        animate: [{ chip: 'j', path: ['laptop', 'api', 'meta'] }],
        metrics: { STORE: 'Server File Journal (2014)', 'SPLIT ACROSS': '—', WHERE: '—' },
      },
    },
    {
      title: 'Too big for one database',
      badge: 'model',
      body: [
        'Every save adds a row, for hundreds of millions of people. No single database server can hold or serve all of that.',
        'So metadata is split, or sharded: some namespaces on one database, others on another. A request for Alice’s files only goes to the shards that hold her namespaces.',
      ],
      keyIdea: 'Split the data so each request touches only a little of it.',
      scene: {
        show: all,
        dim: ['meta', 'panda'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'shardA', flow: 'read' }, { from: 'api', to: 'shardB', dashed: true }],
        chips: [{ id: 'a', at: 'shardA', text: 'Alice’s namespaces', flow: 'read' }],
        animate: [{ chip: 'a', path: ['laptop', 'api', 'shardA'] }],
        metrics: { STORE: 'sharded databases', 'SPLIT ACROSS': 'many shards', WHERE: '—' },
      },
    },
    {
      title: 'Edgestore',
      badge: 'reported',
      body: [
        'In 2016 Dropbox’s engineers described Edgestore, the metadata store behind many of its services and products. It used MySQL, with the InnoDB storage engine, across many sharded databases.',
        'Edgestore gave Dropbox’s own services one way to read and write metadata, so they didn’t each need to know which shard held what.',
      ],
      scene: {
        show: all,
        dim: ['panda', 'laptop'],
        links: [{ from: 'api', to: 'meta' }, { from: 'meta', to: 'shardA', dashed: true }, { from: 'meta', to: 'shardB', dashed: true }],
        focus: [{ id: 'meta', note: 'Edgestore (2016)' }],
        metrics: { STORE: 'Edgestore on MySQL', 'SPLIT ACROSS': 'many shards', WHERE: '—' },
      },
    },
    {
      title: 'Panda',
      badge: 'reported',
      body: [
        'In 2022 they described Panda, a petabyte-scale transactional key-value store that sits between Edgestore and the sharded MySQL databases.',
        '“Transactional” means a group of changes, such as moving a folder with everything in it, happens completely or not at all.',
      ],
      scene: {
        show: all,
        dim: ['laptop'],
        links: [{ from: 'api', to: 'meta' }, { from: 'meta', to: 'panda' }, { from: 'panda', to: 'shardA' }, { from: 'panda', to: 'shardB' }],
        chips: [{ id: 't', at: 'panda', text: 'move folder: all or nothing', flow: 'control' }],
        animate: [{ chip: 't', path: ['api', 'meta', 'panda'] }],
        metrics: { STORE: 'Edgestore → Panda → MySQL', 'SPLIT ACROSS': 'many shards', WHERE: '—' },
      },
    },
    {
      title: 'How big, and where',
      badge: 'documented',
      body: [
        'In 2020 Dropbox’s engineers wrote that they kept “hundreds of billions of files, trillions of file revisions, and exabytes of customer data”.',
        'Today’s whitepaper says file metadata is kept in the United States, on Dropbox’s own servers, in a transactional key-value store with multi-version concurrency control.',
      ],
      scene: {
        show: all,
        dim: ['laptop'],
        links: [{ from: 'api', to: 'meta' }, { from: 'meta', to: 'panda' }, { from: 'panda', to: 'shardA' }, { from: 'panda', to: 'shardB' }],
        focus: [{ id: 'panda', note: 'US, Dropbox’s servers' }],
        metrics: { STORE: 'transactional key-value', 'SPLIT ACROSS': 'many shards', WHERE: 'United States' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: ['The metadata is the heart of the system: every sync, share, version and delete is a change to it.'],
      table: {
        head: ['Year', 'What Dropbox described'],
        rows: [
          ['2014', 'Server File Journal: one row per file version, by namespace'],
          ['2016', 'Edgestore, on sharded MySQL'],
          ['2022', 'Panda, a petabyte-scale transactional key-value store'],
          ['Today', 'metadata in the US, in a transactional key-value store'],
        ],
      },
      keyIdea: 'Blocks are big but simple; metadata is small but busy.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }, { from: 'meta', to: 'panda' }, { from: 'panda', to: 'shardA' }, { from: 'panda', to: 'shardB' }],
        metrics: { STORE: 'Edgestore → Panda → MySQL', 'SPLIT ACROSS': 'many shards', WHERE: 'United States' },
      },
    },
  ],
}
