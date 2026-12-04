import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['meta', 'blocks', 'laptop', 'api', 'work', 'local']

export const selectiveSync: Lesson = {
  id: '3.5',
  title: 'Selective Sync and Online-only Files',
  summary: 'Alice’s Dropbox is bigger than her laptop’s disk. Two ways to keep files in her account without keeping them all on every computer.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['ON THIS DISK', 'IN THE CLOUD', 'OPENS OFFLINE'],
  youWillLearn: [
    'What selective sync removes, and what it doesn’t',
    'What an online-only file is',
    'Why each computer can be set differently',
  ],
  actors: [
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.work(2.8, 3.6),
    cast.local(-3, 6.6),
  ],
  steps: [
    {
      title: 'A full laptop',
      badge: 'model',
      body: [
        'Alice keeps years of photos and videos in Dropbox. Her small laptop can’t hold them all, but she still wants them in her account and on her bigger work laptop.',
        'Syncing everything everywhere would fill the disk. The desktop app gives her two ways out.',
      ],
      scene: {
        show: all,
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'f', at: 'local', text: 'disk almost full', flow: 'danger' }],
        metrics: { 'ON THIS DISK': 'everything', 'IN THE CLOUD': 'everything', 'OPENS OFFLINE': 'everything' },
      },
    },
    {
      title: 'Selective sync',
      badge: 'documented',
      body: [
        'Dropbox says selective sync lets Alice add or remove Dropbox folders from her hard drive to save space.',
        'It works on folders: she can’t pick individual files. She unticks Old videos, and the app removes that folder from this laptop’s disk. It stays in her account.',
      ],
      scene: {
        show: all,
        dim: ['work'],
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [
          { id: 'r', at: 'local', text: 'Old videos · removed here', flow: 'danger', erased: true },
          { id: 'k', at: 'meta', text: 'Old videos · still in account', flow: 'read' },
        ],
        metrics: { 'ON THIS DISK': 'chosen folders', 'IN THE CLOUD': 'everything', 'OPENS OFFLINE': 'chosen folders' },
      },
    },
    {
      title: 'Each computer its own choice',
      badge: 'documented',
      body: [
        'Dropbox says the selective sync choices are unique to each computer. Her work laptop has room, so it keeps Old videos.',
        'In system terms, the choice is a setting on each device, not a change to the files: the metadata on the servers is the same for both.',
      ],
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'work', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'w', at: 'work', text: 'Old videos · synced', flow: 'media' }],
        animate: [{ chip: 'w', path: ['blocks', 'api', 'work'] }],
        focus: [{ id: 'local', note: 'No Old videos here' }],
        metrics: { 'ON THIS DISK': 'differs per computer', 'IN THE CLOUD': 'everything', 'OPENS OFFLINE': 'differs per computer' },
      },
    },
    {
      title: 'Online-only files',
      badge: 'documented',
      body: [
        'The second way works file by file. Dropbox says an online-only file is stored in the cloud and won’t take up space on the computer.',
        'It still appears in the folder, as a placeholder that takes a small amount of space. Alice sees every file; only some of them are really on the disk.',
      ],
      keyIdea: 'Listed here, stored there.',
      scene: {
        show: all,
        dim: ['work'],
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [
          { id: 'p', at: 'local', text: 'trip.mp4 · placeholder', flow: 'read' },
          { id: 'c', at: 'blocks', text: 'trip.mp4 · all blocks', flow: 'media' },
        ],
        metrics: { 'ON THIS DISK': 'a placeholder', 'IN THE CLOUD': 'the file', 'OPENS OFFLINE': 'no' },
      },
    },
    {
      title: 'Opening one',
      badge: 'model',
      body: [
        'Alice double-clicks trip.mp4. The app fetches its blocks and the video opens; with no connection, it can’t.',
        'Files she marks as available offline do take up space, and Dropbox says so. On Macs using File Provider, macOS itself shows the placeholders and asks Dropbox for the file when it is opened.',
      ],
      scene: {
        show: all,
        dim: ['work'],
        links: [{ from: 'api', to: 'blocks' }, { from: 'api', to: 'laptop', flow: 'media', dashed: true }, { from: 'laptop', to: 'local' }],
        chips: [{ id: 'd', at: 'local', text: 'trip.mp4 · downloaded', flow: 'media' }],
        animate: [{ chip: 'd', path: ['blocks', 'api', 'laptop', 'local'] }],
        metrics: { 'ON THIS DISK': 'now the file', 'IN THE CLOUD': 'the file', 'OPENS OFFLINE': 'now yes' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Neither option deletes anything from the account. They only change what this computer keeps.'],
      table: {
        head: ['', 'Works on', 'On this disk'],
        rows: [
          ['Selective sync', 'folders, per computer', 'nothing'],
          ['Online-only', 'files', 'a small placeholder'],
          ['Available offline', 'files', 'the whole file'],
        ],
      },
      keyIdea: 'Your account holds everything; each computer holds a choice.',
      scene: {
        show: all,
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'work', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        metrics: { 'ON THIS DISK': 'a choice', 'IN THE CLOUD': 'everything', 'OPENS OFFLINE': 'what’s on the disk' },
      },
    },
  ],
}
