import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const offline: ActorDef = { id: 'offline', kind: 'database', label: 'Offline files', sub: 'kept on the phone', glyph: 'file', small: true, ...at(2.8, 6.6) }

const all = ['meta', 'blocks', 'laptop', 'api', 'phone', 'offline']
const read: Scene['links'] = [
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
  { from: 'api', to: 'phone', flow: 'response', dashed: true },
]

export const mobileApp: Lesson = {
  id: '4.1',
  title: 'The Mobile App',
  summary: 'Why the phone shows every file but keeps almost none of them, and what “available offline” changes.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['ON THE PHONE', 'NEEDS A CONNECTION', 'SPACE USED'],
  youWillLearn: [
    'Why the phone app doesn’t keep a copy of every file',
    'What happens when Alice opens a file on her phone',
    'What making a file or folder available offline does',
  ],
  actors: [
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    offline,
  ],
  steps: [
    {
      title: 'A list, not a copy',
      badge: 'documented',
      body: [
        'Alice opens the Dropbox app on her phone and sees every folder she has. Dropbox says files in the mobile app aren’t stored on the phone, so they aren’t available offline by default.',
        'What the phone gets is the list: names, folders, sizes, dates. That is metadata, and it is small.',
      ],
      scene: {
        show: all,
        dim: ['blocks', 'offline', 'laptop'],
        links: [{ from: 'api', to: 'meta' }, { from: 'api', to: 'phone', flow: 'response', dashed: true }],
        chips: [{ id: 'l', at: 'phone', text: '412 files · list only', flow: 'response' }],
        animate: [{ chip: 'l', path: ['meta', 'api', 'phone'] }],
        metrics: { 'ON THE PHONE': 'the list', 'NEEDS A CONNECTION': 'to open files', 'SPACE USED': 'tiny' },
      },
    },
    {
      title: 'Opening a file',
      badge: 'model',
      body: [
        'She taps the report. In this model, the app asks the servers for it, they look up its blocks, and the phone downloads them and shows the file.',
        'On the train with no signal, the same tap fails: a file that isn’t offline has to come from the servers.',
      ],
      scene: {
        show: all,
        dim: ['offline', 'laptop'],
        links: read,
        chips: [{ id: 'f', at: 'phone', text: 'report.docx', flow: 'media' }],
        animate: [{ chip: 'f', path: ['blocks', 'api', 'phone'] }],
        metrics: { 'ON THE PHONE': 'what she opens', 'NEEDS A CONNECTION': 'yes', 'SPACE USED': 'small' },
      },
    },
    {
      title: 'Available offline',
      badge: 'documented',
      body: [
        'Before the trip, Alice marks the report as available offline. The app downloads it and keeps it on the phone.',
        'Dropbox says offline files take up storage space on the device. That is the trade: space on the phone in exchange for opening it anywhere.',
      ],
      keyIdea: 'Offline means “keep a synced copy here”.',
      scene: {
        show: all,
        dim: ['laptop'],
        links: [...read!, { from: 'phone', to: 'offline' }],
        chips: [{ id: 'o', at: 'offline', text: 'report.docx · offline', flow: 'media' }],
        animate: [{ chip: 'o', path: ['blocks', 'api', 'phone', 'offline'] }],
        metrics: { 'ON THE PHONE': 'list + one file', 'NEEDS A CONNECTION': 'not for this file', 'SPACE USED': 'the file’s size' },
      },
    },
    {
      title: 'Whole folders',
      badge: 'documented',
      body: [
        'Marking one file at a time is slow, so Alice tries a whole folder. Dropbox says making an entire folder available offline is only available on the Plus, Family, Professional, Standard, Advanced and Enterprise plans.',
        'On Basic, she can still pick files one by one.',
      ],
      scene: {
        show: all,
        dim: ['laptop'],
        links: [...read!, { from: 'phone', to: 'offline' }],
        chips: [{ id: 'd', at: 'offline', text: 'Trip folder · offline', flow: 'media' }],
        animate: [{ chip: 'd', path: ['blocks', 'api', 'phone', 'offline'] }],
        focus: [{ id: 'offline', note: 'Folders: some paid plans' }],
        metrics: { 'ON THE PHONE': 'list + a folder', 'NEEDS A CONNECTION': 'not for that folder', 'SPACE USED': 'the folder’s size' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['The laptop syncs a folder; the phone mostly keeps a list and fetches files when asked.'],
      table: {
        head: ['On the phone', 'Stored there', 'Opens without signal'],
        rows: [
          ['A normal file', 'no, only in the list', 'no'],
          ['A file made available offline', 'yes', 'yes'],
          ['A folder made available offline', 'yes (some paid plans)', 'yes'],
        ],
      },
      keyIdea: 'Phones keep the list; offline files are the exception.',
      scene: {
        show: all,
        links: [...read!, { from: 'phone', to: 'offline' }, { from: 'laptop', to: 'api', dashed: true }],
        metrics: { 'ON THE PHONE': 'list + chosen files', 'NEEDS A CONNECTION': 'for the rest', 'SPACE USED': 'only what’s offline' },
      },
    },
  ],
}
