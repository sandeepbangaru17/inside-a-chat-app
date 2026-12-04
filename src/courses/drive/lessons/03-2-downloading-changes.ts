import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['meta', 'blocks', 'laptop', 'api', 'work', 'bob', 'notify']

export const downloadingChanges: Lesson = {
  id: '3.2',
  title: 'Downloading Changes',
  summary: 'Alice’s work laptop learns her report changed. It fetches only the blocks it lacks, sometimes before the upload has even finished, and sometimes from a laptop in the same room.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['BLOCKS NEEDED', 'FROM', 'STARTED'],
  youWillLearn: [
    'How a device works out which blocks to fetch',
    'What streaming sync is',
    'What LAN sync sends, and what it doesn’t',
  ],
  actors: [
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.work(2.8, 3.6),
    cast.bob(-2.4, 6.8),
    cast.notify(2.6, 6.6),
  ],
  steps: [
    {
      title: 'The new block list',
      badge: 'model',
      body: [
        'Alice’s work laptop has been told something changed. It asks the servers, and gets back the new metadata: report.docx, version 2, made of blocks A, B′ and C.',
        'It already has version 1 on disk, made of A, B and C. So it knows exactly what is missing: one block, B′.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'blocks'],
        links: [{ from: 'work', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'work', flow: 'response', dashed: true }],
        chips: [{ id: 'm', at: 'work', text: 'v2 = [A, B′, C]', flow: 'response' }],
        animate: [{ chip: 'm', path: ['meta', 'api', 'work'] }],
        focus: [{ id: 'work', note: 'Has A, B, C already' }],
        metrics: { 'BLOCKS NEEDED': '1 of 3', FROM: '—', STARTED: '—' },
      },
    },
    {
      title: 'Fetching by hash',
      badge: 'documented',
      body: [
        'Dropbox’s security whitepaper says block storage works as a content-addressable system: each encrypted block is retrieved by its hash.',
        'So the laptop asks for B′ by name, and only B′. It says that only blocks modified between versions are synced, which is why a small edit to a big file is quick.',
      ],
      keyIdea: 'Download the difference, not the file.',
      scene: {
        show: all,
        dim: ['bob', 'notify'],
        links: [{ from: 'work', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'work', flow: 'response', dashed: true }],
        chips: [{ id: 'b', at: 'work', text: 'block B′', flow: 'media' }],
        animate: [{ chip: 'b', path: ['blocks', 'api', 'work'] }],
        metrics: { 'BLOCKS NEEDED': '1 of 3', FROM: 'block storage', STARTED: 'after the upload' },
      },
    },
    {
      title: 'Rebuilding the file',
      badge: 'model',
      body: [
        'With A, B′ and C on disk, the app puts the blocks together in order and swaps the new file in place of the old one.',
        'To Alice it just looks as if the report updated itself. Her apps see an ordinary file save.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'notify', 'blocks', 'meta'],
        links: [{ from: 'api', to: 'work', flow: 'response', dashed: true }],
        chips: [{ id: 'r', at: 'work', text: 'report.docx v2', flow: 'response' }],
        metrics: { 'BLOCKS NEEDED': '0', FROM: '—', STARTED: '—' },
      },
    },
    {
      title: 'Streaming sync',
      badge: 'documented',
      body: [
        'For a big file the wait could be long: upload everything, then download everything. Dropbox says streaming sync begins downloading blocks to a second device before all of them have finished uploading from the first.',
        'The work laptop starts fetching the first blocks while Alice’s laptop is still sending the last ones.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'notify'],
        links: [
          { from: 'laptop', to: 'api', flow: 'request', dashed: true },
          { from: 'api', to: 'blocks' },
          { from: 'api', to: 'work', flow: 'response', dashed: true },
        ],
        chips: [
          { id: 'u', at: 'blocks', text: 'block 9 of 10', flow: 'media' },
          { id: 'd', at: 'work', text: 'block 1 of 10', flow: 'media' },
        ],
        animate: [[{ chip: 'u', path: ['laptop', 'api', 'blocks'] }, { chip: 'd', path: ['blocks', 'api', 'work'] }]],
        metrics: { 'BLOCKS NEEDED': '10 of 10', FROM: 'block storage', STARTED: 'during the upload' },
      },
    },
    {
      title: 'LAN sync',
      badge: 'documented',
      body: [
        'Bob’s laptop is on the same office network as Alice’s. Dropbox says LAN sync uses the local network to sync files that are already on it, finding other computers with UDP port 17500.',
        'Its engineers wrote in 2015 that LAN sync sends only file data, not metadata: Bob still learns what changed from the servers. Dropbox says it isn’t supported on Macs using File Provider.',
      ],
      scene: {
        show: all,
        dim: ['work', 'notify'],
        links: [
          { from: 'bob', to: 'api', flow: 'request', dashed: true },
          { from: 'api', to: 'meta' },
          { from: 'laptop', to: 'bob', flow: 'media', dashed: true },
        ],
        chips: [
          { id: 'm', at: 'bob', text: 'v2 = [A, B′, C]', flow: 'response' },
          { id: 'b', at: 'bob', text: 'block B′ · local network', flow: 'media' },
        ],
        animate: [{ chip: 'm', path: ['meta', 'api', 'bob'] }, { chip: 'b', path: ['laptop', 'bob'] }],
        focus: [{ id: 'laptop', note: 'Same network' }],
        metrics: { 'BLOCKS NEEDED': '1 of 3', FROM: 'Alice’s laptop', STARTED: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Metadata says what changed; blocks are fetched by hash, from wherever is quickest.'],
      table: {
        head: ['Idea', 'What it saves'],
        rows: [
          ['Only modified blocks', 're-sending what a device already has'],
          ['Streaming sync', 'waiting for the whole upload'],
          ['LAN sync', 'internet bandwidth, for file data only'],
        ],
      },
      keyIdea: 'Know what’s missing, then fetch only that.',
      scene: {
        show: all,
        links: [
          { from: 'laptop', to: 'api', dashed: true },
          { from: 'api', to: 'meta' },
          { from: 'api', to: 'blocks' },
          { from: 'api', to: 'work', dashed: true },
          { from: 'laptop', to: 'bob', flow: 'media', dashed: true },
        ],
        metrics: { 'BLOCKS NEEDED': 'only the missing', FROM: 'servers or the LAN', STARTED: 'as soon as possible' },
      },
    },
  ],
}
