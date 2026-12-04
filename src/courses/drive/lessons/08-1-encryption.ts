import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const folderKey: ActorDef = { id: 'fkey', kind: 'keys', label: 'Folder key', sub: 'on members’ devices', ...at(0.2, 6.8) }
const all = ['keys', 'meta', 'blocks', 'laptop', 'api', 'preview', 'fkey', 'bob']

export const encryption: Lesson = {
  id: '8.1',
  title: 'Encryption',
  summary: 'How files are protected on the way to Dropbox and on its disks, who holds the keys, and what changes in an end-to-end encrypted team folder.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['IN TRANSIT', 'AT REST', 'KEYS HELD BY'],
  youWillLearn: [
    'How files are encrypted in transit and at rest',
    'Why Dropbox holding the keys matters',
    'What end-to-end encrypted team folders change, and what they don’t',
  ],
  actors: [
    cast.keys(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.preview(2.8, 3.6),
    folderKey,
    cast.bob(2.6, 6.6),
  ],
  steps: [
    {
      title: 'On the way: TLS',
      badge: 'documented',
      body: [
        'Alice’s laptop uploads a block. Dropbox says data travelling between its apps and servers uses TLS, a secure tunnel protected by 128-bit or higher AES encryption.',
        'It also says it uses TLS exclusively and has deprecated SSLv3 because of known weaknesses.',
      ],
      scene: {
        show: all,
        dim: ['keys', 'meta', 'preview', 'fkey', 'bob'],
        links: [{ from: 'laptop', to: 'api', flow: 'request' }],
        chips: [{ id: 't', at: 'api', text: 'block', flow: 'media', encrypted: true, morphFrom: 'block' }],
        animate: [{ chip: 't', path: ['laptop', 'api'] }],
        metrics: { 'IN TRANSIT': 'TLS (AES 128-bit+)', 'AT REST': '—', 'KEYS HELD BY': '—' },
      },
    },
    {
      title: 'Is it really Dropbox?',
      badge: 'documented',
      body: [
        'Encryption only helps if the laptop is talking to the right server. Dropbox says its servers are authenticated with public certificates held by the client, and the encrypted connection is set up before any file is sent.',
        'For its own desktop and mobile apps it says it uses certificate pinning and perfect forward secrecy, so a recorded session can’t be decrypted later with a stolen key.',
      ],
      scene: {
        show: all,
        dim: ['keys', 'meta', 'blocks', 'preview', 'fkey', 'bob'],
        links: [{ from: 'laptop', to: 'api', flow: 'control', dashed: true }],
        focus: [{ id: 'api', note: 'Certificate checked first' }],
        metrics: { 'IN TRANSIT': 'TLS, pinned', 'AT REST': '—', 'KEYS HELD BY': '—' },
      },
    },
    {
      title: 'On the disks: AES-256',
      badge: 'documented',
      body: [
        'On the servers, Dropbox says uploaded files are encrypted at rest with 256-bit AES, stored as discrete blocks in multiple data centres, each block encrypted with a strong cipher.',
        'A stolen disk from block storage holds only encrypted pieces of many files.',
      ],
      scene: {
        show: all,
        dim: ['meta', 'preview', 'fkey', 'bob'],
        links: [{ from: 'laptop', to: 'api', flow: 'request' }, { from: 'api', to: 'blocks' }, { from: 'keys', to: 'api', dashed: true }],
        chips: [{ id: 'b', at: 'blocks', text: 'block', flow: 'media', encrypted: true }],
        animate: [{ chip: 'b', path: ['api', 'blocks'] }],
        metrics: { 'IN TRANSIT': 'TLS', 'AT REST': 'AES-256', 'KEYS HELD BY': 'Dropbox' },
      },
    },
    {
      title: 'Who holds the keys',
      badge: 'documented',
      body: [
        'Dropbox says that, by design, it manages file encryption keys on behalf of users “to remove complexity, and enable advanced product features and strong cryptographic control.”',
        'It follows that Dropbox’s systems can decrypt what they store, which is what lets the servers do things like make a preview of a file.',
      ],
      keyIdea: 'Encrypted at rest, with keys the company holds.',
      scene: {
        show: all,
        dim: ['fkey', 'bob', 'laptop'],
        links: [{ from: 'keys', to: 'api', dashed: true }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'preview', flow: 'read' }],
        chips: [{ id: 'p', at: 'preview', text: 'thumbnail', flow: 'read' }],
        animate: [{ chip: 'p', path: ['blocks', 'api', 'preview'] }],
        focus: [{ id: 'keys', note: 'Managed by Dropbox' }],
        metrics: { 'IN TRANSIT': 'TLS', 'AT REST': 'AES-256', 'KEYS HELD BY': 'Dropbox' },
      },
    },
    {
      title: 'Not end-to-end by default',
      badge: 'documented',
      body: [
        'In end-to-end encryption, Dropbox says, the keys are generated on the user’s device and data is encrypted there before it is sent, protecting it even from Dropbox itself.',
        'Ordinary Dropbox folders don’t work that way: their keys are managed by Dropbox. End-to-end encryption is an option for some team folders, not the default.',
      ],
      scene: {
        show: all,
        dim: ['preview', 'meta', 'bob', 'fkey'],
        links: [{ from: 'keys', to: 'api', dashed: true }, { from: 'laptop', to: 'api', flow: 'request' }, { from: 'api', to: 'blocks' }],
        focus: [{ id: 'keys', note: 'Not on Alice’s laptop' }],
        metrics: { 'IN TRANSIT': 'TLS', 'AT REST': 'AES-256', 'KEYS HELD BY': 'Dropbox' },
      },
    },
    {
      title: 'End-to-end encrypted team folders',
      badge: 'documented',
      body: [
        'Dropbox’s Help Center says end-to-end encryption is available for team folders on Business Plus, Advanced and Enterprise (its features page lists Advanced). Only folder members have the key, not Dropbox, though admins can create recovery keys.',
        'It also says file content is always encrypted but metadata, such as file names, remains visible in plain text. Files on a member’s own device aren’t encrypted.',
      ],
      keyIdea: 'End-to-end hides the contents, not the file names.',
      scene: {
        show: all,
        dim: ['keys', 'preview'],
        links: [{ from: 'fkey', to: 'laptop', dashed: true }, { from: 'fkey', to: 'bob', dashed: true }, { from: 'laptop', to: 'api', flow: 'request' }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'meta' }],
        chips: [
          { id: 'e', at: 'blocks', text: 'contents', flow: 'media', encrypted: true },
          { id: 'n', at: 'meta', text: 'name: budget.xlsx', flow: 'request' },
        ],
        animate: [[{ chip: 'e', path: ['laptop', 'api', 'blocks'] }, { chip: 'n', path: ['laptop', 'api', 'meta'] }]],
        metrics: { 'IN TRANSIT': 'TLS', 'AT REST': 'encrypted before upload', 'KEYS HELD BY': 'folder members' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Three layers, and one question: who can decrypt?'],
      table: {
        head: ['', 'Ordinary folder', 'End-to-end team folder'],
        rows: [
          ['In transit', 'TLS', 'TLS'],
          ['At rest', 'AES-256 blocks', 'encrypted on the device before upload'],
          ['Keys', 'managed by Dropbox', 'folder members (admins may hold a recovery key)'],
          ['File names', 'readable by Dropbox', 'still readable (plain text)'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'keys', to: 'api', dashed: true }, { from: 'laptop', to: 'api', flow: 'request' }, { from: 'api', to: 'blocks' }, { from: 'api', to: 'meta' }, { from: 'fkey', to: 'bob', dashed: true }],
        metrics: { 'IN TRANSIT': 'TLS', 'AT REST': 'AES-256', 'KEYS HELD BY': 'depends on the folder' },
      },
    },
  ],
}
