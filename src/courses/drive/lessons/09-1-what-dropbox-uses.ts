import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const us: ActorDef = { id: 'us', kind: 'database', label: 'United States', sub: 'metadata · previews', glyph: 'pin', ...at(-2.4, 6.8) }
const region: ActorDef = { id: 'region', kind: 'blob', label: 'Other regions', sub: 'AU · EU · JP · UK', ...at(2.6, 6.6) }
const all = ['account', 'meta', 'blocks', 'laptop', 'api', 'preview', 'us', 'region']

export const whatDropboxUses: Lesson = {
  id: '9.1',
  title: 'What Dropbox Uses',
  summary: 'What the Privacy Policy says Dropbox collects, why, where it is stored, and the one question this course leaves open.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['DATA', 'USED FOR', 'STORED IN'],
  youWillLearn: [
    'What Dropbox’s Privacy Policy lists',
    'Where files and metadata are stored',
    'Why any feature that reads files needs the keys',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.preview(2.8, 3.6),
    us,
    region,
  ],
  steps: [
    {
      title: 'The policy',
      badge: 'documented',
      body: [
        'Dropbox’s Privacy Policy in force today took effect on 30 May 2025. The page also says it will change on 1 January 2027, so the details here are as of the current version.',
      ],
      scene: {
        show: all,
        dim: ['preview', 'us', 'region', 'blocks'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'meta' }],
        focus: [{ id: 'api', note: 'Effective 30 May 2025' }],
        metrics: { DATA: '—', 'USED FOR': '—', 'STORED IN': '—' },
      },
    },
    {
      title: 'What it collects',
      badge: 'documented',
      body: [
        'The policy lists: account information; “Your Stuff”, her files and information related to them; contacts; how Alice uses the service; information about her devices; cookies and similar technologies; recipient and viewer analytics; and marketing.',
      ],
      scene: {
        show: all,
        dim: ['us', 'region', 'preview'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        chips: [
          { id: 'a', at: 'account', text: 'account · devices · usage', flow: 'request' },
          { id: 'm', at: 'meta', text: 'file metadata', flow: 'request' },
          { id: 'b', at: 'blocks', text: 'file contents', flow: 'media' },
        ],
        animate: [[{ chip: 'a', path: ['laptop', 'api', 'account'] }, { chip: 'm', path: ['laptop', 'api', 'meta'] }, { chip: 'b', path: ['laptop', 'api', 'blocks'] }]],
        metrics: { DATA: 'account, files, usage, devices', 'USED FOR': '—', 'STORED IN': '—' },
      },
    },
    {
      title: 'Why: to run the service',
      badge: 'documented',
      body: [
        'The Terms say Dropbox accesses, stores and scans Your Stuff to provide its features. Previews, search and sync all need the servers to read files.',
        'The Privacy Policy adds safety: automated tools that look for abusive behaviour and content.',
      ],
      scene: {
        show: all,
        dim: ['us', 'region', 'account'],
        links: [{ from: 'api', to: 'blocks' }, { from: 'api', to: 'preview', flow: 'read' }],
        chips: [{ id: 'p', at: 'preview', text: 'preview', flow: 'read' }],
        animate: [{ chip: 'p', path: ['blocks', 'api', 'preview'] }],
        metrics: { DATA: 'files', 'USED FOR': 'features and safety', 'STORED IN': '—' },
      },
    },
    {
      title: 'Where it is stored',
      badge: 'documented',
      body: [
        'Dropbox says files are stored in data centres across the United States, with additional storage servers in Australia, the European Union, Japan and the United Kingdom for eligible team plans.',
        'Its whitepaper adds that file metadata is stored in the United States for everyone, and so are previews. A file’s contents can live in Europe while its name and folder live in the US.',
      ],
      keyIdea: 'Contents can move region; metadata stays in the US.',
      scene: {
        show: all,
        dim: ['account', 'laptop'],
        links: [{ from: 'meta', to: 'us', dashed: true }, { from: 'preview', to: 'us', dashed: true }, { from: 'blocks', to: 'region', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        focus: [
          { id: 'us', note: 'Metadata, previews' },
          { id: 'region', note: 'Contents, if chosen' },
        ],
        metrics: { DATA: 'contents vs metadata', 'USED FOR': '—', 'STORED IN': 'US, or a region' },
      },
    },
    {
      title: 'AI features: an open question',
      badge: 'model',
      body: [
        'Dropbox has AI features that work on your files. This course couldn’t load Dropbox’s current page on how they use your data, so it makes no claim about training either way.',
        'What follows from the earlier lessons is simpler: any feature that reads contents on the servers needs the servers to hold the key. End-to-end encrypted folders are the exception.',
      ],
      scene: {
        show: all,
        dim: ['us', 'region', 'account', 'meta'],
        links: [{ from: 'api', to: 'blocks' }, { from: 'api', to: 'preview', flow: 'read' }],
        focus: [{ id: 'api', note: 'Needs the key to read' }],
        metrics: { DATA: 'files', 'USED FOR': 'AI features (no training claim)', 'STORED IN': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['What Dropbox keeps, and why, by its own description.'],
      table: {
        head: ['Data', 'Why', 'Where'],
        rows: [
          ['Account and devices', 'to run the account', 'Dropbox’s servers'],
          ['File contents', 'sync, previews, search, safety', 'US, or AU · EU · JP · UK'],
          ['File metadata, previews', 'everything above', 'United States'],
          ['Usage, cookies', 'running the service', 'Dropbox’s servers'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'api', to: 'account' }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }, { from: 'meta', to: 'us', dashed: true }, { from: 'blocks', to: 'region', dashed: true }],
        metrics: { DATA: 'account, files, usage', 'USED FOR': 'service and safety', 'STORED IN': 'US + regions' },
      },
    },
  ],
}
