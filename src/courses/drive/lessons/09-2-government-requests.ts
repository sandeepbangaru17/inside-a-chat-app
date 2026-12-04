import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const gov: ActorDef = { id: 'gov', kind: 'server', label: 'Government request', sub: 'legal process', glyph: 'shield', ...at(-2.8, 3.6) }
const judge: ActorDef = { id: 'judge', kind: 'server', label: 'A judge', sub: 'signs off on content requests', glyph: 'user', ...at(-2.4, 0.2) }
const report: ActorDef = { id: 'report', kind: 'database', label: 'Transparency report', sub: 'latest: 2025 H2', glyph: 'file', ...at(-2.4, 6.8) }
const all = ['judge', 'meta', 'blocks', 'gov', 'api', 'keys', 'report', 'fkey']
const fkey: ActorDef = { id: 'fkey', kind: 'keys', label: 'Folder key', sub: 'members’ devices only', ...at(2.6, 6.6) }

export const governmentRequests: Lesson = {
  id: '9.2',
  title: 'Government Requests',
  summary: 'What Dropbox says about requests from governments for user data, and what it is able to hand over.',
  minutes: 4,
  level: 'Intermediate',
  metrics: ['REQUEST', 'CONTENT', 'PUBLISHED'],
  youWillLearn: [
    'The principles Dropbox says it follows',
    'Why holding the keys decides what can be produced',
    'Where Dropbox reports request numbers',
  ],
  actors: [judge, cast.meta(0, -0.2), cast.blocks(2.4, 0.2), gov, cast.api(-0.2, 3.2), cast.keys(2.8, 3.6), report, fkey],
  steps: [
    {
      title: 'A request arrives',
      badge: 'model',
      body: [
        'An investigator wants files from Alice’s account. The request goes to Dropbox, the company, not to her laptop. Dropbox has to decide whether the request is valid and what, if anything, to hand over.',
      ],
      scene: {
        show: all,
        dim: ['judge', 'report', 'fkey', 'keys'],
        links: [{ from: 'gov', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'r', at: 'api', text: 'request: Alice’s files', flow: 'control' }],
        animate: [{ chip: 'r', path: ['gov', 'api'] }],
        metrics: { REQUEST: 'received', CONTENT: '—', PUBLISHED: '—' },
      },
    },
    {
      title: 'A judge for content',
      badge: 'documented',
      body: [
        'Dropbox’s published principles say a judicial body should evaluate and sign off on requests for content before they are issued.',
        'In other words, Dropbox’s position is that the contents of files shouldn’t be handed over on an investigator’s say-so alone.',
      ],
      keyIdea: 'Content requests should pass a judge first.',
      scene: {
        show: all,
        dim: ['report', 'fkey', 'keys'],
        links: [{ from: 'gov', to: 'judge', flow: 'control', dashed: true }, { from: 'judge', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'j', at: 'api', text: 'signed by a judge', flow: 'control' }],
        animate: [{ chip: 'j', path: ['gov', 'judge', 'api'] }],
        metrics: { REQUEST: 'judicial sign-off', CONTENT: '—', PUBLISHED: '—' },
      },
    },
    {
      title: 'No backdoors',
      badge: 'documented',
      body: [
        'The same principles say governments should never install backdoors into online services or compromise infrastructure to obtain user data.',
        'Requests go through legal process, not through a hidden way into the system.',
      ],
      scene: {
        show: all,
        dim: ['report', 'fkey', 'judge'],
        links: [{ from: 'gov', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'keys' }],
        focus: [{ id: 'api', note: 'No hidden way in' }],
        metrics: { REQUEST: 'legal process only', CONTENT: '—', PUBLISHED: '—' },
      },
    },
    {
      title: 'What can be produced',
      badge: 'model',
      body: [
        'Because Dropbox manages the keys for ordinary folders, its systems can decrypt those files, so in principle they can be produced when a request is valid.',
        'For an end-to-end encrypted team folder, Dropbox doesn’t have the key to the contents, but the metadata, such as file names, is in plain text.',
      ],
      scene: {
        show: all,
        dim: ['judge', 'report'],
        links: [{ from: 'api', to: 'keys' }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'meta' }, { from: 'api', to: 'gov', flow: 'response', dashed: true }],
        chips: [
          { id: 'f', at: 'gov', text: 'ordinary files', flow: 'response' },
          { id: 'e', at: 'fkey', text: 'E2EE contents', flow: 'media', encrypted: true },
        ],
        animate: [{ chip: 'f', path: ['blocks', 'api', 'gov'] }],
        metrics: { REQUEST: 'valid', CONTENT: 'readable unless E2EE', PUBLISHED: '—' },
      },
    },
    {
      title: 'Recap: counted in public',
      badge: 'documented',
      body: [
        'Dropbox publishes transparency reports; the latest it lists covers the second half of 2025 (July to December). They count the requests it receives.',
        'The principles set the bar; the keys decide what is possible.',
      ],
      table: {
        head: ['Dropbox says', ''],
        rows: [
          ['Content requests', 'a judge should sign off first'],
          ['Backdoors', 'governments should never install them'],
          ['Reporting', 'transparency reports (latest: 2025 H2)'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'gov', to: 'judge', flow: 'control', dashed: true }, { from: 'judge', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'report', dashed: true }, { from: 'api', to: 'keys' }],
        chips: [{ id: 'n', at: 'report', text: 'July–Dec 2025', flow: 'control' }],
        animate: [{ chip: 'n', path: ['api', 'report'] }],
        metrics: { REQUEST: 'judicial sign-off', CONTENT: 'readable unless E2EE', PUBLISHED: 'latest: 2025 H2' },
      },
    },
  ],
}
