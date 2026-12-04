import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const roll: ActorDef = { id: 'roll', kind: 'database', label: 'Camera roll', sub: 'photos on the phone', glyph: 'camera', small: true, ...at(-3, 6.6) }

const all = ['account', 'meta', 'blocks', 'phone', 'api', 'laptop', 'roll']
const up: Scene['links'] = [
  { from: 'roll', to: 'phone' },
  { from: 'phone', to: 'api', flow: 'media', dashed: true },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]

export const cameraUploads: Lesson = {
  id: '4.2',
  title: 'Camera Uploads',
  summary: 'Photos that copy themselves from the phone into Dropbox: where they go, and why they are just ordinary uploads.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['PHOTO', 'IN DROPBOX', 'STORAGE'],
  youWillLearn: [
    'Where camera uploads land',
    'Why an uploaded photo is just another file',
    'What happens when the account is full',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.phone(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.laptop(2.8, 3.6),
    roll,
  ],
  steps: [
    {
      title: 'Turning it on',
      badge: 'documented',
      body: [
        'Alice turns on camera uploads in the phone app. Her photos are then uploaded into her Dropbox, into a folder Dropbox says is named Camera Uploads; it says you can’t change that folder.',
        'Now the photo exists in two places: on the phone, and in her Dropbox.',
      ],
      scene: {
        show: all,
        dim: ['laptop', 'account', 'meta', 'blocks'],
        links: [{ from: 'roll', to: 'phone' }],
        chips: [{ id: 'p', at: 'roll', text: 'IMG_2041.jpg', flow: 'media' }],
        focus: [{ id: 'phone', note: 'Camera uploads: on' }],
        metrics: { PHOTO: 'on the phone', 'IN DROPBOX': '—', STORAGE: '—' },
      },
    },
    {
      title: 'Just another upload',
      badge: 'model',
      body: [
        'In this model, the app treats each new photo like any file Alice saves: it cuts it into blocks, sends the ones the servers lack, and commits a new entry in Camera Uploads.',
        'Nothing about it is special on the servers. It is a file in a folder.',
      ],
      scene: {
        show: all,
        dim: ['laptop', 'account'],
        links: up,
        chips: [
          { id: 'b', at: 'blocks', text: 'photo blocks', flow: 'media' },
          { id: 'm', at: 'meta', text: 'Camera Uploads/IMG_2041.jpg', flow: 'request' },
        ],
        animate: [[{ chip: 'b', path: ['roll', 'phone', 'api', 'blocks'] }, { chip: 'm', path: ['roll', 'phone', 'api', 'meta'] }]],
        metrics: { PHOTO: 'on the phone', 'IN DROPBOX': 'uploaded', STORAGE: 'uses some' },
      },
    },
    {
      title: 'On the laptop too',
      badge: 'model',
      body: [
        'Because Camera Uploads is an ordinary Dropbox folder, Alice’s laptop is told something changed and syncs the photo like any other file.',
        'One tap of the shutter, and a few seconds later the picture is on her computer.',
      ],
      scene: {
        show: all,
        dim: ['account', 'roll'],
        links: [...up!, { from: 'api', to: 'laptop', flow: 'response', dashed: true }],
        chips: [{ id: 'l', at: 'laptop', text: 'IMG_2041.jpg', flow: 'media' }],
        animate: [{ chip: 'l', path: ['blocks', 'api', 'laptop'] }],
        metrics: { PHOTO: 'phone + laptop', 'IN DROPBOX': 'yes', STORAGE: 'uses some' },
      },
    },
    {
      title: 'It uses your space',
      badge: 'documented',
      body: [
        'Photos and videos add up fast, and every upload counts against Alice’s storage like any other file. On Basic that is 2 GB.',
        'Dropbox says that when an account is full, file syncing stops and you can’t upload new files; syncing resumes once it is no longer full. Its help pages don’t mention camera uploads, but each photo is an upload too.',
      ],
      keyIdea: 'Automatic uploads still fill the same storage.',
      scene: {
        show: all,
        dim: ['laptop', 'blocks'],
        links: [{ from: 'roll', to: 'phone' }, { from: 'phone', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'account' }],
        chips: [{ id: 'q', at: 'phone', text: 'account full · upload stopped', flow: 'danger' }],
        animate: [{ chip: 'q', path: ['account', 'api', 'phone'] }],
        focus: [{ id: 'account', note: '2 GB used' }],
        metrics: { PHOTO: 'on the phone only', 'IN DROPBOX': 'not this one', STORAGE: 'full' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Camera uploads is automation on top of ordinary file sync.'],
      table: {
        head: ['Step', 'What happens'],
        rows: [
          ['New photo', 'copied to Camera Uploads'],
          ['On the servers', 'blocks + one metadata entry, like any file'],
          ['Other devices', 'sync it like any folder'],
          ['Account full', 'syncing and uploads stop'],
        ],
      },
      keyIdea: 'A photo upload is a file upload.',
      scene: {
        show: all,
        links: [...up!, { from: 'api', to: 'laptop', flow: 'response', dashed: true }, { from: 'api', to: 'account' }],
        metrics: { PHOTO: 'phone + Dropbox', 'IN DROPBOX': 'Camera Uploads', STORAGE: 'counts' },
      },
    },
  ],
}
