import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const west: ActorDef = { id: 'west', kind: 'blob', label: 'Zone: western US', sub: 'Magic Pocket', ...at(-2.6, 0.2) }
const central: ActorDef = { id: 'central', kind: 'blob', label: 'Zone: central US', sub: 'Magic Pocket', ...at(0, -0.2) }
const east: ActorDef = { id: 'east', kind: 'blob', label: 'Zone: eastern US', sub: 'Magic Pocket', ...at(2.6, 0.2) }
const aws: ActorDef = { id: 'aws', kind: 'cloud', label: 'Amazon Web Services', sub: 'some regions', ...at(2.8, 3.6) }
const cold: ActorDef = { id: 'cold', kind: 'vault', label: 'Cold storage', sub: 'rarely read blocks', ...at(-2.4, 6.8) }
const all = ['west', 'central', 'east', 'laptop', 'api', 'aws', 'cold']

export const magicPocket: Lesson = {
  id: '7.2',
  title: 'Magic Pocket',
  summary: 'Dropbox moved its users’ files off a public cloud into storage it built itself. What its engineers have said about Magic Pocket, and what Dropbox promises today.',
  minutes: 6,
  level: 'Advanced',
  metrics: ['WHERE', 'COPIES', 'DURABILITY'],
  youWillLearn: [
    'Why Dropbox built its own block storage',
    'How erasure coding protects data with less space than full copies',
    'What durability Dropbox states for stored files',
  ],
  actors: [west, central, east, cast.laptop(-3, 3.6), cast.api(-0.2, 3.2), aws, cold],
  steps: [
    {
      title: 'Leaving the public cloud',
      badge: 'reported',
      body: [
        'Dropbox started out storing file contents on Amazon’s cloud. In 2016 its engineers wrote that on 27 February 2015, “for the first time in the history of Dropbox”, they began storing and serving user files exclusively in-house.',
        'The system they built is called Magic Pocket. It stores file contents, the blocks; metadata lives elsewhere.',
      ],
      scene: {
        show: all,
        dim: ['cold'],
        links: [{ from: 'laptop', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'central' }, { from: 'api', to: 'aws', dashed: true }],
        chips: [{ id: 'b', at: 'central', text: 'blocks', flow: 'media' }],
        animate: [{ chip: 'b', path: ['laptop', 'api', 'central'] }],
        focus: [{ id: 'central', note: 'In-house since 2015' }],
        metrics: { WHERE: 'Magic Pocket', COPIES: '—', DURABILITY: '—' },
      },
    },
    {
      title: 'The size of the move',
      badge: 'reported',
      body: [
        'The 2016 post said Dropbox was then storing and serving over 90% of its users’ data on its own infrastructure, having passed 500 million signups and 500 petabytes of user data.',
        'Moving hundreds of petabytes while people kept using their files is the hard part of a migration like this.',
      ],
      scene: {
        show: all,
        dim: ['cold', 'laptop'],
        links: [{ from: 'aws', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'central' }],
        chips: [{ id: 'm', at: 'central', text: '500 PB moving in-house', flow: 'media' }],
        animate: [{ chip: 'm', path: ['aws', 'api', 'central'] }],
        metrics: { WHERE: 'over 90% in-house (2016)', COPIES: '—', DURABILITY: '—' },
      },
    },
    {
      title: 'Erasure coding',
      badge: 'reported',
      body: [
        'Keeping three full copies of every block would triple the storage. Magic Pocket’s engineers wrote in 2016 that data is erasure-coded instead: split into fragments plus extra parity fragments, so lost pieces can be rebuilt from the rest.',
        'A 2019 post described a cold tier for rarely read data with a 2+1 scheme: two data fragments and one parity fragment.',
      ],
      keyIdea: 'Parity lets you rebuild lost pieces without full copies.',
      scene: {
        show: all,
        dim: ['laptop', 'aws'],
        links: [{ from: 'central', to: 'cold', dashed: true }, { from: 'api', to: 'central' }],
        chips: [{ id: 'c', at: 'cold', text: '2 data + 1 parity', flow: 'media' }],
        animate: [{ chip: 'c', path: ['central', 'api', 'cold'] }],
        metrics: { WHERE: 'Magic Pocket', COPIES: 'fragments + parity', DURABILITY: '—' },
      },
    },
    {
      title: 'More than one place',
      badge: 'reported',
      body: [
        'The 2016 post described Magic Pocket as a multi-zone system, with server clusters in the western, central and eastern United States.',
        'Today the whitepaper says file blocks are stored in at least two separate geographic regions and replicated within each region. For customers whose files are stored in its EU, Australian, Japanese or UK infrastructure, blocks are replicated within that region only.',
      ],
      scene: {
        show: all,
        dim: ['laptop', 'aws', 'cold'],
        links: [{ from: 'api', to: 'central' }, { from: 'central', to: 'west', dashed: true }, { from: 'central', to: 'east', dashed: true }],
        chips: [
          { id: 'w', at: 'west', text: 'fragments', flow: 'media' },
          { id: 'e', at: 'east', text: 'fragments', flow: 'media' },
        ],
        animate: [[{ chip: 'w', path: ['central', 'west'] }, { chip: 'e', path: ['central', 'east'] }]],
        metrics: { WHERE: 'two regions or more', COPIES: 'spread across zones', DURABILITY: '—' },
      },
    },
    {
      title: 'What Dropbox promises',
      badge: 'documented',
      body: [
        'The whitepaper says blocks are kept in Magic Pocket or Amazon Web Services, and that both are designed to provide annual data durability of at least 99.999999999%: “eleven nines”.',
        'Durability is about not losing data. It is a design goal for the storage, not a promise that a file you deleted comes back.',
      ],
      scene: {
        show: all,
        dim: ['laptop', 'cold'],
        links: [{ from: 'api', to: 'central' }, { from: 'api', to: 'aws' }],
        focus: [
          { id: 'central', note: '≥ 99.999999999%' },
          { id: 'aws', note: '≥ 99.999999999%' },
        ],
        metrics: { WHERE: 'Magic Pocket or AWS', COPIES: '—', DURABILITY: '11 nines (design)' },
      },
    },
    {
      title: 'The hardware',
      badge: 'reported',
      body: [
        'In 2025 Dropbox’s engineers said they had grown to tens of thousands of servers with millions of drives, and that over 99% of their storage fleet uses shingled magnetic recording (SMR).',
        'SMR packs data more densely by overlapping tracks. It suits data that is written once and rarely rewritten, like blocks that never change.',
      ],
      scene: {
        show: all,
        dim: ['laptop', 'aws', 'api'],
        focus: [{ id: 'east', note: 'Millions of drives' }],
        metrics: { WHERE: 'Magic Pocket', COPIES: '—', DURABILITY: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: ['Magic Pocket holds blocks, not metadata, and protects them with erasure coding across places.'],
      table: {
        head: ['', 'What Dropbox has said'],
        rows: [
          ['2015', 'files stored and served in-house for the first time'],
          ['2016', 'over 90% of data in-house; multi-zone; erasure-coded'],
          ['2019', 'a cold tier with 2+1 fragments'],
          ['2025', 'over 99% SMR drives; millions of drives'],
          ['Today', 'Magic Pocket or AWS; ≥ 2 regions; eleven nines'],
        ],
      },
      keyIdea: 'Blocks never change, so they are ideal for dense, write-once storage.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'central' }, { from: 'central', to: 'west', dashed: true }, { from: 'central', to: 'east', dashed: true }, { from: 'api', to: 'aws', dashed: true }, { from: 'central', to: 'cold', dashed: true }],
        metrics: { WHERE: 'Magic Pocket or AWS', COPIES: 'fragments + parity', DURABILITY: '11 nines (design)' },
      },
    },
  ],
}
