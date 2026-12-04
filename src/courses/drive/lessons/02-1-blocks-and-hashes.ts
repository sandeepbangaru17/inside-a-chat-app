import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['meta', 'blocks', 'laptop', 'api', 'keys', 'local']
const up: Scene['links'] = [
  { from: 'local', to: 'laptop' },
  { from: 'laptop', to: 'api', flow: 'request', dashed: true },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]

export const blocksAndHashes: Lesson = {
  id: '2.1',
  title: 'Blocks and Hashes',
  summary: 'Why a file is cut into pieces before it leaves the laptop, and how each piece gets a name from its own contents.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['FILE', 'BLOCKS', 'NAMED BY'],
  youWillLearn: [
    'Why big files are split into blocks',
    'What a hash is, and why it makes a good name',
    'How the servers store blocks',
  ],
  actors: [
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.keys(2.8, 3.6),
    cast.local(-3, 6.6),
  ],
  steps: [
    {
      title: 'One big file',
      badge: 'model',
      body: [
        'Alice drops a 10 MB presentation into her Dropbox folder. Sending it as one 10 MB lump has problems: if the connection drops at 9 MB, everything starts again, and if she later changes one slide, the whole file would have to travel again.',
        'Cutting it into pieces solves both.',
      ],
      scene: {
        show: all,
        dim: ['meta', 'blocks', 'keys'],
        links: [{ from: 'local', to: 'laptop' }],
        chips: [{ id: 'f', at: 'laptop', text: 'slides.pptx · 10 MB', flow: 'request' }],
        animate: [{ chip: 'f', path: ['local', 'laptop'] }],
        metrics: { FILE: '10 MB', BLOCKS: '—', 'NAMED BY': '—' },
      },
    },
    {
      title: 'Cut into 4 MB blocks',
      badge: 'reported',
      body: [
        'In 2014 Dropbox’s engineers wrote that every file is partitioned into 4 MB blocks, the final block potentially smaller. A 2020 post still describes chunks of up to 4 MiB.',
        'So Alice’s 10 MB file becomes three blocks: 4 MB, 4 MB and 2 MB.',
      ],
      scene: {
        show: all,
        dim: ['meta', 'blocks', 'keys', 'api'],
        links: [{ from: 'local', to: 'laptop' }],
        chips: [
          { id: 'a', at: 'laptop', text: 'block 1 · 4 MB', flow: 'media' },
          { id: 'b', at: 'local', text: 'block 2 · 4 MB · block 3 · 2 MB', flow: 'media' },
        ],
        focus: [{ id: 'laptop', note: 'Split on the laptop' }],
        metrics: { FILE: '10 MB', BLOCKS: '3', 'NAMED BY': '—' },
      },
    },
    {
      title: 'A name made from the contents',
      badge: 'reported',
      body: [
        'Each block then gets a hash: a short fingerprint computed from its bytes. In 2014 Dropbox’s engineers described using SHA-256, and a 2015 post says each block is addressed by the hash of its contents.',
        'The same bytes always give the same hash; change a single byte and the hash is completely different.',
      ],
      keyIdea: 'A block’s name is a fingerprint of what’s in it.',
      scene: {
        show: all,
        dim: ['meta', 'blocks', 'keys', 'api'],
        links: [{ from: 'local', to: 'laptop' }],
        chips: [{ id: 'h', at: 'laptop', text: 'a3f… · 9c2… · 51e…', flow: 'media' }],
        metrics: { FILE: '10 MB', BLOCKS: '3', 'NAMED BY': 'hash of contents' },
      },
    },
    {
      title: 'The file becomes a list',
      badge: 'model',
      body: [
        'Now the file can be described without its bytes: “slides.pptx is the blocks a3f…, 9c2… and 51e…, in that order.”',
        'That ordered list of hashes goes into the file’s metadata. The blocks themselves go to block storage. To rebuild the file, a device fetches the blocks on the list and joins them.',
      ],
      scene: {
        show: all,
        dim: ['keys'],
        links: up,
        chips: [
          { id: 'm', at: 'meta', text: 'slides = [a3f…, 9c2…, 51e…]', flow: 'request' },
          { id: 'b', at: 'blocks', text: '3 blocks', flow: 'media' },
        ],
        animate: [[{ chip: 'm', path: ['laptop', 'api', 'meta'] }, { chip: 'b', path: ['laptop', 'api', 'blocks'] }]],
        metrics: { FILE: 'a list of 3 hashes', BLOCKS: '3', 'NAMED BY': 'hash of contents' },
      },
    },
    {
      title: 'Stored encrypted, fetched by hash',
      badge: 'documented',
      body: [
        'Dropbox’s security whitepaper says each block is encrypted using a strong cipher, and that block storage acts as a content-addressable storage system: each encrypted block is retrieved by its hash.',
        'It also says files are encrypted at rest with 256-bit AES. Dropbox manages the keys; lesson 8.1 covers what that means.',
      ],
      scene: {
        show: all,
        dim: ['local', 'meta'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'blocks' }, { from: 'keys', to: 'blocks', dashed: true }],
        chips: [{ id: 'e', at: 'blocks', text: '9c2… (encrypted)', flow: 'media', encrypted: true }],
        animate: [{ chip: 'e', path: ['laptop', 'api', 'blocks'] }],
        focus: [{ id: 'keys', note: 'Held by Dropbox' }],
        metrics: { FILE: 'a list of 3 hashes', BLOCKS: '3, encrypted', 'NAMED BY': 'hash of contents' },
      },
    },
    {
      title: 'Why hashes help',
      badge: 'model',
      body: [
        'Naming by contents pays off three ways. The servers can tell whether they already hold a block just by its name. A block can be checked on arrival: hash it again and compare. And if Alice changes one slide, only the blocks whose hashes changed are new.',
        'The next two lessons use each of these.',
      ],
      keyIdea: 'Same contents, same name; new contents, new name.',
      scene: {
        show: all,
        dim: ['keys', 'local'],
        links: up,
        focus: [{ id: 'blocks', note: 'Do we have 9c2… already?' }],
        metrics: { FILE: 'a list of 3 hashes', BLOCKS: '3', 'NAMED BY': 'hash of contents' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Before anything is uploaded, the laptop turns the file into blocks and a list.'],
      table: {
        head: ['Piece', 'What it is', 'Where it goes'],
        rows: [
          ['Block', 'up to 4 MB of the file', 'block storage, encrypted'],
          ['Hash', 'a fingerprint of one block', 'the block’s name'],
          ['Block list', 'the hashes, in order', 'the file’s metadata'],
        ],
      },
      keyIdea: 'A file is a list of fingerprints, plus the pieces they name.',
      scene: {
        show: all,
        links: [...up!, { from: 'keys', to: 'blocks', dashed: true }],
        metrics: { FILE: 'a list of hashes', BLOCKS: 'stored by hash', 'NAMED BY': 'hash of contents' },
      },
    },
  ],
}
