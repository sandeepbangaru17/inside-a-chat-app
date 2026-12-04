import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const staff: ActorDef = { id: 'staff', kind: 'server', label: 'Dropbox staff', sub: 'rare, controlled access', glyph: 'user', ...at(-2.4, 0.2) }
const scanner: ActorDef = { id: 'scanner', kind: 'server', label: 'Scanners', sub: 'harmful content · malware', glyph: 'shield', ...at(2.4, 0.2) }
const all = ['staff', 'blocks', 'scanner', 'laptop', 'api', 'preview', 'search', 'bob']

export const whoCanSee: Lesson = {
  id: '8.2',
  title: 'Who Can See Your Files',
  summary: 'Because Dropbox holds the keys, its systems can read your files. What it says reads them, and when a person might.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['READ BY', 'WHY', 'PEOPLE'],
  youWillLearn: [
    'Which automated systems read your files, and why',
    'When Dropbox says its staff may need to look',
    'What scanning for harmful content and malware covers',
  ],
  actors: [
    staff,
    cast.blocks(0, -0.2),
    scanner,
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.preview(2.8, 3.6),
    cast.search(-2.4, 6.8),
    cast.bob(2.6, 6.6),
  ],
  steps: [
    {
      title: 'Features read your files',
      badge: 'documented',
      body: [
        'Dropbox’s Terms say that to provide its features, Dropbox “accesses, stores, and scans Your Stuff”.',
        'That covers ordinary things: making a thumbnail of a photo, showing a preview of a PDF, finding a word inside a document when Alice searches.',
      ],
      scene: {
        show: all,
        dim: ['staff', 'scanner', 'bob'],
        links: [{ from: 'api', to: 'blocks' }, { from: 'api', to: 'preview', flow: 'read' }, { from: 'api', to: 'search', flow: 'read' }],
        chips: [
          { id: 'p', at: 'preview', text: 'thumbnail', flow: 'read' },
          { id: 's', at: 'search', text: 'words indexed', flow: 'read' },
        ],
        animate: [[{ chip: 'p', path: ['blocks', 'api', 'preview'] }, { chip: 's', path: ['blocks', 'api', 'search'] }]],
        metrics: { 'READ BY': 'automated systems', WHY: 'to run features', PEOPLE: 'no' },
      },
    },
    {
      title: 'Staff, on rare occasions',
      badge: 'documented',
      body: [
        'Dropbox says that, like most major online services, its personnel will on rare occasions need to access users’ file content.',
        'Its whitepaper says it uses technical access controls and internal policies to prohibit employees from arbitrarily accessing user files.',
      ],
      keyIdea: 'Possible, rare, and controlled: not impossible.',
      scene: {
        show: all,
        dim: ['scanner', 'preview', 'search', 'bob', 'laptop'],
        links: [{ from: 'staff', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'blocks' }],
        focus: [{ id: 'staff', note: 'Access controls and policies' }],
        metrics: { 'READ BY': 'staff, rarely', WHY: 'when needed', PEOPLE: 'rarely' },
      },
    },
    {
      title: 'Scanning for harmful content',
      badge: 'documented',
      body: [
        'Dropbox says it has scanning capabilities that aim to prevent harmful content being stored or distributed, using its own technology and tools from partners such as Microsoft and Google.',
        'Its Privacy Policy says it uses automated technologies to detect abusive behaviour and content that may harm the service or other users.',
      ],
      scene: {
        show: all,
        dim: ['staff', 'preview', 'search', 'bob'],
        links: [{ from: 'laptop', to: 'api', flow: 'request' }, { from: 'api', to: 'blocks' }, { from: 'blocks', to: 'scanner', flow: 'read', dashed: true }],
        chips: [{ id: 'c', at: 'scanner', text: 'checked', flow: 'read' }],
        animate: [{ chip: 'c', path: ['laptop', 'api', 'blocks', 'scanner'] }],
        metrics: { 'READ BY': 'scanners', WHY: 'harmful content', PEOPLE: 'if something is found' },
      },
    },
    {
      title: 'Malware, when sharing',
      badge: 'documented',
      body: [
        'Alice shares a file with Bob. Dropbox says an automated system scans for malware at the point any content is shared outside the original user’s account, to stop it spreading.',
        'So sharing is one of the moments a file gets a closer look.',
      ],
      scene: {
        show: all,
        dim: ['staff', 'preview', 'search'],
        links: [{ from: 'api', to: 'scanner', flow: 'read', dashed: true }, { from: 'api', to: 'bob', flow: 'response', dashed: true }, { from: 'api', to: 'blocks' }],
        chips: [
          { id: 'm', at: 'scanner', text: 'malware check', flow: 'read' },
          { id: 'f', at: 'bob', text: 'shared file', flow: 'response' },
        ],
        animate: [{ chip: 'm', path: ['api', 'scanner'] }, { chip: 'f', path: ['api', 'bob'] }],
        metrics: { 'READ BY': 'malware scanner', WHY: 'sharing outside the account', PEOPLE: 'no' },
      },
    },
    {
      title: 'Checking the rules',
      badge: 'documented',
      body: [
        'The Terms also say Dropbox may review your conduct and content for compliance with its Terms and Acceptable Use Policy.',
        'In short: machines read files to run the service and catch abuse, and Dropbox says people look only in specific, controlled cases.',
      ],
      scene: {
        show: all,
        dim: ['preview', 'search', 'bob', 'laptop'],
        links: [{ from: 'scanner', to: 'staff', flow: 'control', dashed: true }, { from: 'staff', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'blocks' }],
        focus: [{ id: 'staff', note: 'Terms and Acceptable Use' }],
        metrics: { 'READ BY': 'scanners, then people', WHY: 'the rules', PEOPLE: 'in specific cases' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Who reads a file in an ordinary (not end-to-end encrypted) folder.'],
      table: {
        head: ['Who', 'When'],
        rows: [
          ['Feature systems', 'previews, search, sync'],
          ['Harmful-content scanners', 'when content is stored or shared'],
          ['Malware scanner', 'when shared outside the account'],
          ['Dropbox staff', 'on rare occasions, under access controls'],
        ],
      },
      keyIdea: 'Holding the keys means being able to read.',
      scene: {
        show: all,
        links: [{ from: 'api', to: 'blocks' }, { from: 'api', to: 'preview', flow: 'read' }, { from: 'api', to: 'search', flow: 'read' }, { from: 'blocks', to: 'scanner', flow: 'read', dashed: true }, { from: 'staff', to: 'api', flow: 'control', dashed: true }],
        metrics: { 'READ BY': 'mostly machines', WHY: 'service and safety', PEOPLE: 'rarely' },
      },
    },
  ],
}
