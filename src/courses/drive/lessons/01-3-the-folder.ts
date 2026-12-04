import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['meta', 'blocks', 'laptop', 'api', 'phone', 'local', 'web']
const up: Scene['links'] = [
  { from: 'local', to: 'laptop' },
  { from: 'laptop', to: 'api', flow: 'request', dashed: true },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]

export const theFolder: Lesson = {
  id: '1.3',
  title: 'The Dropbox Folder',
  summary: 'The desktop app turns an ordinary folder into a synced one. What it watches, where the folder lives, and how phones and the web differ.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['ON THE LAPTOP', 'ON THE PHONE', 'SOURCE OF TRUTH'],
  youWillLearn: [
    'What the desktop app does in the background',
    'The difference between a synced file and an online-only one',
    'Why the phone app doesn’t keep every file',
  ],
  actors: [
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.local(-3, 6.6),
    cast.web(0.4, 6.8),
  ],
  steps: [
    {
      title: 'A folder like any other',
      badge: 'model',
      body: [
        'The desktop app sets up a Dropbox folder on Alice’s laptop. To her apps it is an ordinary folder: Word saves into it, Finder or Explorer lists it.',
        'The difference is that the Dropbox app is watching it. Anything that appears, changes or disappears there is copied to the servers, and from there to her other devices.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'web', 'meta', 'blocks'],
        links: [{ from: 'local', to: 'laptop' }],
        focus: [{ id: 'local', note: 'Watched by the app' }],
        chips: [{ id: 'f', at: 'local', text: 'report.docx', flow: 'request' }],
        metrics: { 'ON THE LAPTOP': 'the folder', 'ON THE PHONE': '—', 'SOURCE OF TRUTH': '—' },
      },
    },
    {
      title: 'Noticing a save',
      badge: 'model',
      body: [
        'Alice saves the report. The operating system tells the app that a file in the folder changed. The app reads it, cuts it into blocks, and sends the servers its new description and any blocks they don’t have.',
        'Module 02 follows that upload block by block.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'web'],
        links: up,
        chips: [
          { id: 'b', at: 'blocks', text: 'new blocks', flow: 'media' },
          { id: 'm', at: 'meta', text: 'report.docx, v2', flow: 'request' },
        ],
        animate: [[{ chip: 'b', path: ['local', 'laptop', 'api', 'blocks'] }, { chip: 'm', path: ['local', 'laptop', 'api', 'meta'] }]],
        metrics: { 'ON THE LAPTOP': 'the folder', 'ON THE PHONE': '—', 'SOURCE OF TRUTH': 'the servers' },
      },
    },
    {
      title: 'Synced or online-only',
      badge: 'documented',
      body: [
        'Not every file has to be on the laptop. Dropbox says an online-only file is stored in the cloud and won’t take up space on the computer, apart from a small amount for the placeholder.',
        'Files set as available offline take up space, and open without a connection. Lesson 3.5 covers both.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'web'],
        links: up,
        chips: [
          { id: 'o', at: 'local', text: 'video.mp4 · online-only', flow: 'read' },
          { id: 'r', at: 'laptop', text: 'report.docx · offline', flow: 'request' },
        ],
        metrics: { 'ON THE LAPTOP': 'some files, some placeholders', 'ON THE PHONE': '—', 'SOURCE OF TRUTH': 'the servers' },
      },
    },
    {
      title: 'Where the folder lives',
      badge: 'documented',
      body: [
        'Where the folder sits depends on the computer. On newer Macs, Dropbox runs on Apple’s File Provider system, and Dropbox says the folder is moved to ~/Library/CloudStorage.',
        'File Provider is an Apple system that Dropbox uses to fit into macOS. Dropbox says opening an online-only file downloads it to the computer.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'web', 'meta', 'blocks'],
        links: [{ from: 'local', to: 'laptop' }],
        focus: [{ id: 'local', note: '~/Library/CloudStorage on macOS' }],
        metrics: { 'ON THE LAPTOP': 'the folder', 'ON THE PHONE': '—', 'SOURCE OF TRUTH': 'the servers' },
      },
    },
    {
      title: 'Phones and the web',
      badge: 'documented',
      body: [
        'The phone app works differently. Dropbox says files in the mobile app aren’t stored on the phone, so they aren’t available offline by default: the app lists them and downloads one when Alice opens it.',
        'dropbox.com is the same idea in a browser. Both read straight from the servers.',
      ],
      scene: {
        show: all,
        dim: ['local'],
        links: [{ from: 'api', to: 'meta' }, { from: 'api', to: 'phone', flow: 'response', dashed: true }, { from: 'api', to: 'web', flow: 'response', dashed: true }],
        chips: [
          { id: 'l', at: 'phone', text: 'list of files', flow: 'response' },
          { id: 'w', at: 'web', text: 'list of files', flow: 'response' },
        ],
        animate: [[{ chip: 'l', path: ['meta', 'api', 'phone'] }, { chip: 'w', path: ['meta', 'api', 'web'] }]],
        metrics: { 'ON THE LAPTOP': 'the folder', 'ON THE PHONE': 'a list, files on demand', 'SOURCE OF TRUTH': 'the servers' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Three ways in, one set of files on the servers.'],
      table: {
        head: ['Where', 'What it keeps'],
        rows: [
          ['Desktop app', 'a synced folder; files offline or online-only'],
          ['Mobile app', 'a list; files download when opened'],
          ['dropbox.com', 'nothing; reads from the servers'],
        ],
      },
      keyIdea: 'The servers hold the truth; each device keeps as much as it’s set to.',
      scene: {
        show: all,
        links: [...up!, { from: 'api', to: 'phone', flow: 'response', dashed: true }, { from: 'api', to: 'web', flow: 'response', dashed: true }],
        metrics: { 'ON THE LAPTOP': 'the folder', 'ON THE PHONE': 'files on demand', 'SOURCE OF TRUTH': 'the servers' },
      },
    },
  ],
}
