import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['links', 'meta', 'blocks', 'laptop', 'api', 'carol', 'outside']

export const requestsTransfer: Lesson = {
  id: '5.4',
  title: 'File Requests and Transfer',
  summary: 'Two more ways to move files: collecting them from other people, and sending someone a copy. The design ideas behind each.',
  minutes: 4,
  level: 'Intermediate',
  metrics: ['DIRECTION', 'WHAT MOVES', 'THE OTHER PERSON SEES'],
  youWillLearn: [
    'What an upload-only link is',
    'The difference between sending a copy and sharing a pointer',
    'How to choose between a link, a folder, a request and a transfer',
  ],
  actors: [
    cast.links(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.carol(2.8, 3.6),
    cast.outside(2.6, 6.6),
  ],
  steps: [
    {
      title: 'Two more ways to move files',
      badge: 'documented',
      body: [
        'Dropbox also offers file requests, to collect files from other people even if they don’t have a Dropbox account, and Transfer, to send files you don’t need to collaborate on. Dropbox says a transfer’s recipient doesn’t need an account either.',
        'Both are built from pieces you’ve already seen: links, metadata and blocks.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'links' }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        metrics: { DIRECTION: '—', 'WHAT MOVES': '—', 'THE OTHER PERSON SEES': '—' },
      },
    },
    {
      title: 'An upload-only door',
      badge: 'model',
      body: [
        'Alice needs everyone’s receipts. A request is a link that only works one way: it lets Carol put files into one of Alice’s folders. Dropbox says that folder is private by default.',
        'In this model it is a link record with one permission, “add files here”, and no permission to list or read.',
      ],
      keyIdea: 'A request lets people put in, not look in.',
      scene: {
        show: all,
        dim: ['outside', 'blocks'],
        links: [{ from: 'laptop', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'links' }, { from: 'api', to: 'carol', flow: 'control', dashed: true }],
        chips: [{ id: 'r', at: 'links', text: 'Receipts: upload only', flow: 'control' }],
        animate: [{ chip: 'r', path: ['laptop', 'api', 'links'] }],
        metrics: { DIRECTION: 'into Alice’s folder', 'WHAT MOVES': '—', 'THE OTHER PERSON SEES': 'an upload page' },
      },
    },
    {
      title: 'Where the uploads land',
      badge: 'documented',
      body: [
        'Carol uploads a receipt. It arrives as a new file in Alice’s Receipts folder, and syncs to her laptop like any other file.',
        'Dropbox says request uploads appear in a folder Alice chooses, take up space in her account, and land in a folder that is private by default. Once she closes the request, the link stops accepting uploads.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: [{ from: 'carol', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'meta' }, { from: 'api', to: 'laptop', flow: 'response', dashed: true }],
        chips: [
          { id: 'u', at: 'meta', text: 'Receipts/taxi.jpg', flow: 'media' },
          { id: 'l', at: 'laptop', text: 'taxi.jpg', flow: 'media' },
        ],
        animate: [{ chip: 'u', path: ['carol', 'api', 'meta'] }, { chip: 'l', path: ['blocks', 'api', 'laptop'] }],
        metrics: { DIRECTION: 'into Alice’s folder', 'WHAT MOVES': 'Carol’s file', 'THE OTHER PERSON SEES': 'only her own upload' },
      },
    },
    {
      title: 'Sending a copy',
      badge: 'model',
      body: [
        'Now Alice sends Carol the final photos. A shared link points to the live file: if Alice edits it, Carol sees the edit. A transfer, in this model, sends a fixed copy: what Carol gets is what Alice sent, and later edits don’t change it.',
        'Dropbox says transfers expire: after 7 days on Basic, Plus and Family, and by default after 30 days on other plans. Once Carol downloads it, that copy is outside Dropbox.',
      ],
      keyIdea: 'A link points to the file; a transfer hands over a copy.',
      scene: {
        show: all,
        dim: ['meta'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'carol', flow: 'response', dashed: true }, { from: 'carol', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 'c', at: 'outside', text: 'photos.zip, a copy', flow: 'media' }],
        animate: [{ chip: 'c', path: ['blocks', 'api', 'carol', 'outside'] }],
        metrics: { DIRECTION: 'from Alice', 'WHAT MOVES': 'a fixed copy', 'THE OTHER PERSON SEES': 'what Alice sent' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Four ways to move files, each a different promise about who sees what.'],
      table: {
        head: ['Tool', 'Direction', 'Other person gets'],
        rows: [
          ['Shared link', 'out', 'the live file, to view'],
          ['Shared folder', 'both ways', 'a synced folder'],
          ['File request', 'in', 'an upload page'],
          ['Transfer', 'out', 'a fixed copy (model)'],
        ],
      },
      keyIdea: 'Pick the tool by direction and by copy versus pointer.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'links' }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'carol', dashed: true }],
        metrics: { DIRECTION: 'in or out', 'WHAT MOVES': 'files or copies', 'THE OTHER PERSON SEES': 'depends on the tool' },
      },
    },
  ],
}
