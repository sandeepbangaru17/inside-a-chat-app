import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['search', 'meta', 'blocks', 'web', 'api', 'preview', 'phone']

export const previewsSearch: Lesson = {
  id: '4.3',
  title: 'Previews and Search',
  summary: 'Seeing a file without downloading it, and finding one by name: two services that have to read your files to work.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['REQUEST', 'READS', 'STORED IN'],
  youWillLearn: [
    'How a preview is made from stored blocks',
    'Where Dropbox says previews are kept',
    'Why search and previews need access to file contents',
  ],
  actors: [
    cast.search(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.web(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.preview(2.8, 3.6),
    cast.phone(-2.4, 6.8),
  ],
  steps: [
    {
      title: 'Seeing without downloading',
      badge: 'model',
      body: [
        'Alice opens a 40-page PDF on dropbox.com. She doesn’t download it: the pages simply appear in the browser.',
        'Something on the servers has to turn the stored file into images or a viewer the browser can show. That is a preview.',
      ],
      scene: {
        show: all,
        dim: ['search', 'phone', 'preview', 'blocks'],
        links: [{ from: 'web', to: 'api', flow: 'request', dashed: true }],
        chips: [{ id: 'r', at: 'api', text: 'show contract.pdf', flow: 'request' }],
        animate: [{ chip: 'r', path: ['web', 'api'] }],
        metrics: { REQUEST: 'a preview', READS: '—', 'STORED IN': '—' },
      },
    },
    {
      title: 'Previews read the blocks',
      badge: 'documented',
      body: [
        'Dropbox’s security whitepaper says preview servers retrieve file blocks from the block storage servers to generate previews.',
        'So to show a preview, the service fetches the same encrypted blocks the sync clients use, puts the file back together, and renders it.',
      ],
      keyIdea: 'A preview is made from the file’s contents.',
      scene: {
        show: all,
        dim: ['search', 'phone'],
        links: [{ from: 'web', to: 'api', dashed: true }, { from: 'api', to: 'preview' }, { from: 'preview', to: 'blocks', flow: 'read' }],
        chips: [{ id: 'b', at: 'preview', text: 'contract.pdf blocks', flow: 'read' }],
        animate: [{ chip: 'b', path: ['blocks', 'preview'] }],
        metrics: { REQUEST: 'a preview', READS: 'the file’s blocks', 'STORED IN': '—' },
      },
    },
    {
      title: 'Thumbnails',
      badge: 'model',
      body: [
        'Lists on the phone show small pictures of photos and documents. In this model, each thumbnail is made once by the preview service and kept, so scrolling a folder doesn’t rebuild them every time.',
        'The phone downloads tiny images, not the files.',
      ],
      scene: {
        show: all,
        dim: ['search', 'web'],
        links: [{ from: 'api', to: 'preview' }, { from: 'api', to: 'phone', flow: 'response', dashed: true }],
        chips: [{ id: 't', at: 'phone', text: '24 thumbnails', flow: 'media' }],
        animate: [{ chip: 't', path: ['preview', 'api', 'phone'] }],
        metrics: { REQUEST: 'thumbnails', READS: 'cached previews', 'STORED IN': '—' },
      },
    },
    {
      title: 'Where previews are kept',
      badge: 'documented',
      body: [
        'Dropbox lets some customers keep file blocks in other regions. Its whitepaper says previews are currently stored in the United States for all customers, as is file metadata.',
        'So a preview is a second, derived copy of what a file shows, and it may sit in a different country from the file’s blocks.',
      ],
      scene: {
        show: all,
        dim: ['search', 'phone', 'web'],
        links: [{ from: 'api', to: 'preview' }, { from: 'preview', to: 'blocks', flow: 'read' }],
        focus: [{ id: 'preview', note: 'Stored in the US' }],
        metrics: { REQUEST: '—', READS: '—', 'STORED IN': 'the US' },
      },
    },
    {
      title: 'Search',
      badge: 'model',
      body: [
        'Alice types “contract” into the search box. Checking every file at that moment would be far too slow, so in this model the servers keep a search index: a list from words to the files that contain them, built ahead of time.',
        'Like previews, building it means reading file names, and often contents.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'preview'],
        links: [{ from: 'web', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'search' }, { from: 'search', to: 'meta', flow: 'read' }],
        chips: [{ id: 's', at: 'web', text: '3 results', flow: 'response' }],
        animate: [{ chip: 's', path: ['search', 'api', 'web'] }],
        metrics: { REQUEST: 'search “contract”', READS: 'the index', 'STORED IN': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Previews and search are why the servers don’t just store your files blindly: to show a page or find a word, they read what is inside. Lesson 8.1 looks at who holds the keys that make that possible.',
      ],
      table: {
        head: ['Service', 'Reads', 'Keeps'],
        rows: [
          ['Previews', 'the file’s blocks', 'previews, stored in the US'],
          ['Thumbnails', 'previews', 'small images (model)'],
          ['Search', 'names, often contents', 'an index (model)'],
        ],
      },
      keyIdea: 'Convenience features read your files.',
      scene: {
        show: all,
        links: [
          { from: 'web', to: 'api', dashed: true },
          { from: 'api', to: 'preview' },
          { from: 'preview', to: 'blocks', flow: 'read' },
          { from: 'api', to: 'search' },
          { from: 'api', to: 'phone', dashed: true },
        ],
        metrics: { REQUEST: '—', READS: 'contents', 'STORED IN': 'derived copies' },
      },
    },
  ],
}
