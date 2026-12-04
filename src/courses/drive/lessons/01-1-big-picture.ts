import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['deleted', 'meta', 'blocks', 'laptop', 'api', 'phone', 'web', 'notify', 'bob']
const up: Scene['links'] = [
  { from: 'laptop', to: 'api', flow: 'request', dashed: true },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]
const down: Scene['links'] = [
  { from: 'api', to: 'notify' },
  { from: 'api', to: 'phone', flow: 'response', dashed: true },
  { from: 'api', to: 'web', flow: 'response', dashed: true },
]

export const bigPicture: Lesson = {
  id: '1.1',
  title: 'The Big Picture',
  summary: 'One file, every device: the two kinds of data a cloud drive keeps, and the idea the whole course is built on.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['DEVICES', 'STORED AS', 'BIG IDEA'],
  youWillLearn: [
    'What “sync” means',
    'The difference between a file’s contents and its metadata',
    'Why deleting is usually not instant',
  ],
  actors: [
    cast.deleted(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.web(-2.4, 6.8),
    cast.notify(0.2, 6.8),
    cast.bob(2.6, 6.6),
  ],
  steps: [
    {
      title: 'One file, every device',
      badge: 'model',
      body: [
        'Alice saves a report in the Dropbox folder on her laptop. A few seconds later the same report is on her phone and on dropbox.com, and if she changes it on the phone, the laptop gets the change.',
        'That is sync: one file, kept the same everywhere Alice signs in. This course follows that file through a system modelled on Dropbox.',
      ],
      scene: {
        show: all,
        dim: ['deleted', 'notify', 'bob'],
        links: [...up!, ...down!],
        chips: [
          { id: 'f', at: 'api', text: 'report.docx', flow: 'request' },
          { id: 'p', at: 'phone', text: 'report.docx', flow: 'response' },
          { id: 'w', at: 'web', text: 'report.docx', flow: 'response' },
        ],
        animate: [{ chip: 'f', path: ['laptop', 'api'] }, [{ chip: 'p', path: ['api', 'phone'] }, { chip: 'w', path: ['api', 'web'] }]],
        metrics: { DEVICES: '3', 'STORED AS': '—', 'BIG IDEA': 'sync' },
      },
    },
    {
      title: 'Two kinds of data',
      badge: 'model',
      body: [
        'The servers keep two different things. The file’s contents: the actual bytes of the report. And its metadata: its name, its folder, its size, when it changed, and which pieces of content make it up.',
        'They live in different systems. Most of what you do in the app (rename, move, share, delete) only changes the metadata.',
      ],
      keyIdea: 'Contents in one place, the description of the file in another.',
      scene: {
        show: all,
        dim: ['deleted', 'notify', 'bob', 'phone', 'web'],
        links: up,
        focus: [
          { id: 'meta', note: 'Name, folder, version, block list' },
          { id: 'blocks', note: 'The bytes' },
        ],
        metrics: { DEVICES: '—', 'STORED AS': 'metadata + contents', 'BIG IDEA': 'two kinds of data' },
      },
    },
    {
      title: 'Contents, in blocks',
      badge: 'reported',
      body: [
        'In 2014 Dropbox’s engineers described splitting every file into blocks of 4 MB, the last one smaller, and naming each block by a hash of its contents.',
        'Dropbox’s security whitepaper says blocks are encrypted and stored so that each one is fetched by its hash, and only blocks that changed are synced.',
      ],
      scene: {
        show: all,
        dim: ['deleted', 'notify', 'bob', 'phone', 'web'],
        links: up,
        chips: [
          { id: 'b1', at: 'blocks', text: 'block a3f…', flow: 'media' },
          { id: 'm', at: 'meta', text: 'report = [a3f…, 9c2…]', flow: 'request' },
        ],
        animate: [[{ chip: 'b1', path: ['laptop', 'api', 'blocks'] }, { chip: 'm', path: ['laptop', 'api', 'meta'] }]],
        metrics: { DEVICES: '1', 'STORED AS': '4 MB blocks + a list', 'BIG IDEA': 'blocks by hash' },
      },
    },
    {
      title: 'Telling the other devices',
      badge: 'documented',
      body: [
        'How does the phone know there is something new? Dropbox says each device keeps a connection open to a notification service and waits.',
        'When something changes, the service closes that connection: the device’s cue to ask the servers what changed, and fetch it.',
      ],
      scene: {
        show: all,
        dim: ['deleted', 'bob'],
        links: [{ from: 'api', to: 'notify' }, { from: 'notify', to: 'phone', flow: 'control', dashed: true }, { from: 'phone', to: 'api', flow: 'request', dashed: true }],
        chips: [{ id: 'n', at: 'phone', text: 'something changed', flow: 'control' }],
        animate: [{ chip: 'n', path: ['api', 'notify', 'phone'] }],
        metrics: { DEVICES: '3', 'STORED AS': '—', 'BIG IDEA': 'push a hint, pull the change' },
      },
    },
    {
      title: 'Sharing is metadata too',
      badge: 'model',
      body: [
        'Alice shares the folder with Bob. No file is copied on the servers: the metadata now says Bob can see that folder too, and his laptop syncs it like his own.',
        'The same blocks serve both of them.',
      ],
      scene: {
        show: all,
        dim: ['deleted', 'web', 'phone'],
        links: [...up!, { from: 'api', to: 'bob', flow: 'response', dashed: true }],
        chips: [
          { id: 's', at: 'meta', text: 'folder: Alice + Bob', flow: 'control' },
          { id: 'b', at: 'bob', text: 'report.docx', flow: 'response' },
        ],
        animate: [{ chip: 's', path: ['laptop', 'api', 'meta'] }, { chip: 'b', path: ['blocks', 'api', 'bob'] }],
        metrics: { DEVICES: '4', 'STORED AS': 'one set of blocks', 'BIG IDEA': 'share = change who can see' },
      },
    },
    {
      title: 'Deleting isn’t instant',
      badge: 'documented',
      body: [
        'Alice deletes the report. Dropbox says deleted files can be recovered for a period that depends on the plan: 30 days on Basic, Plus and Family, and up to 365 days on some team plans.',
        'So delete first changes the metadata: the file stops being listed, and is kept for a while. After the recovery period, Dropbox says it can’t be recovered.',
      ],
      keyIdea: 'Deleted first means “not listed”, then later “gone”.',
      scene: {
        show: all,
        dim: ['notify', 'web', 'phone', 'bob'],
        links: [...up!, { from: 'meta', to: 'deleted', flow: 'danger', dashed: true }],
        chips: [{ id: 'd', at: 'deleted', text: 'report · 30 days', flow: 'danger' }],
        animate: [{ chip: 'd', path: ['laptop', 'api', 'meta', 'deleted'] }],
        metrics: { DEVICES: '—', 'STORED AS': 'kept, not listed', 'BIG IDEA': 'delete is a process' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A file is cut into blocks stored by hash, and described by metadata that says which blocks make it up. Devices are told when something changes and fetch only what they lack.',
        'The rest of the course follows that path: uploading, sync and conflicts, phones, sharing, versions and deleting, then where the data lives, security, your data and scale.',
      ],
      table: {
        head: ['Part', 'What it holds'],
        rows: [
          ['File metadata', 'names, folders, versions, which blocks'],
          ['Block storage', 'the contents, in encrypted blocks'],
          ['Notification server', 'open connections that say “changed”'],
          ['Deleted files', 'what you deleted, for a while'],
        ],
      },
      keyIdea: 'Contents in blocks, everything else in metadata.',
      scene: {
        show: all,
        links: [...up!, ...down!],
        metrics: { DEVICES: 'every device', 'STORED AS': 'blocks + metadata', 'BIG IDEA': 'sync' },
      },
    },
  ],
}
