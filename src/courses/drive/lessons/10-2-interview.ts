import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['history', 'meta', 'blocks', 'laptop', 'api', 'phone', 'sharing', 'notify', 'bob']
const up: Scene['links'] = [
  { from: 'laptop', to: 'api', flow: 'request', dashed: true },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]

export const interview: Lesson = {
  id: '10.2',
  title: 'Design It in an Interview',
  summary: 'Put the whole course together: design a cloud drive from requirements to scale, the way a system design interview asks.',
  minutes: 10,
  level: 'Advanced',
  metrics: ['STAGE', 'KEY CHOICE', 'TRADE-OFF'],
  youWillLearn: [
    'How to scope a cloud-drive design',
    'The two-store design: metadata and blocks',
    'How sync, conflicts, sharing and versions fall out of it',
  ],
  actors: [
    cast.history(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.sharing(-2.4, 6.8),
    cast.notify(0.2, 6.8),
    cast.bob(2.6, 6.6),
  ],
  steps: [
    {
      title: 'Requirements',
      badge: 'model',
      body: ['Start by agreeing what to build. For a cloud drive, the one rule that beats all others: never lose a file someone meant to save.'],
      table: {
        head: ['Must do', 'Must be'],
        rows: [
          ['save a file from any device', 'durable: no lost data'],
          ['sync changes to every device', 'fast to sync small edits'],
          ['share folders and links', 'correct about who can see what'],
          ['keep versions, undo deletes', 'able to grow to hundreds of millions of users'],
        ],
      },
      scene: {
        show: all,
        dim: ['history', 'sharing', 'notify', 'bob', 'meta', 'blocks'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'phone', to: 'api', dashed: true }],
        metrics: { STAGE: 'requirements', 'KEY CHOICE': 'durability first', 'TRADE-OFF': '—' },
      },
    },
    {
      title: 'The API',
      badge: 'model',
      body: ['A small set of calls covers almost everything. Note that uploading contents and committing a file are separate.'],
      table: {
        head: ['Call', 'Does'],
        rows: [
          ['put_block(hash, bytes)', 'store one block'],
          ['commit(path, [hashes])', 'save a version; reply: blocks still needed'],
          ['list_changes(cursor)', 'what changed since I last looked'],
          ['get_block(hash)', 'fetch one block'],
          ['share(folder, person, role)', 'grant access'],
          ['restore(path, version)', 'bring back an old version'],
        ],
      },
      scene: {
        show: all,
        dim: ['history', 'sharing', 'notify', 'bob', 'phone'],
        links: up,
        metrics: { STAGE: 'API', 'KEY CHOICE': 'blocks separate from commits', 'TRADE-OFF': 'two round trips' },
      },
    },
    {
      title: 'Upload in blocks',
      badge: 'model',
      body: [
        'The client cuts each file into fixed-size blocks (Dropbox described 4 MB) and hashes each one. The hash becomes the block’s name.',
        'Small blocks mean a small edit only re-sends a little; too small, and there are too many objects to track.',
      ],
      scene: {
        show: all,
        dim: ['history', 'sharing', 'notify', 'bob', 'phone', 'meta'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'blocks' }],
        chips: [
          { id: 'a', at: 'blocks', text: 'block a3f…', flow: 'media' },
          { id: 'b', at: 'api', text: 'block 9c2…', flow: 'media' },
        ],
        animate: [{ chip: 'a', path: ['laptop', 'api', 'blocks'] }, { chip: 'b', path: ['laptop', 'api'] }],
        metrics: { STAGE: 'upload', 'KEY CHOICE': 'content-addressed blocks', 'TRADE-OFF': 'block size' },
      },
    },
    {
      title: 'Commit and “need blocks”',
      badge: 'model',
      body: [
        'The client commits the file as a list of hashes. The server checks which blocks it doesn’t have and replies with just those; the client uploads them and commits again.',
        'A rename or a re-save of unchanged content uploads nothing.',
      ],
      keyIdea: 'Describe first, send only what’s missing.',
      scene: {
        show: all,
        dim: ['history', 'sharing', 'notify', 'bob', 'phone'],
        links: up,
        chips: [
          { id: 'c', at: 'meta', text: 'report = [a3f, 9c2]', flow: 'request' },
          { id: 'n', at: 'laptop', text: 'need: 9c2', flow: 'response' },
        ],
        animate: [{ chip: 'c', path: ['laptop', 'api', 'meta'] }, { chip: 'n', path: ['meta', 'api', 'laptop'] }],
        metrics: { STAGE: 'commit', 'KEY CHOICE': 'server asks for missing blocks', 'TRADE-OFF': 'extra round trip' },
      },
    },
    {
      title: 'The metadata store',
      badge: 'model',
      body: [
        'Each folder tree (a namespace) gets an append-only journal: one row per file version, numbered in order. A device remembers the last number it saw.',
        'Shard the journals by namespace across many databases, so one user’s activity touches one shard. Dropbox has described MySQL-based stores for this.',
      ],
      scene: {
        show: all,
        dim: ['history', 'sharing', 'notify', 'bob', 'phone', 'blocks'],
        links: up,
        focus: [{ id: 'meta', note: 'Journal per namespace, sharded' }],
        metrics: { STAGE: 'metadata', 'KEY CHOICE': 'append-only journal', 'TRADE-OFF': 'cross-shard moves are hard' },
      },
    },
    {
      title: 'The block store',
      badge: 'model',
      body: [
        'Blocks are immutable and named by hash, so they are easy to cache, copy and verify. Store them erasure-coded across several zones for durability, encrypted at rest.',
        'Dropbox built its own, Magic Pocket, and also uses AWS in some regions.',
      ],
      scene: {
        show: all,
        dim: ['history', 'sharing', 'notify', 'bob', 'phone', 'meta'],
        links: up,
        focus: [{ id: 'blocks', note: 'Immutable, by hash, many zones' }],
        metrics: { STAGE: 'blocks', 'KEY CHOICE': 'erasure coding', 'TRADE-OFF': 'cost vs durability' },
      },
    },
    {
      title: 'Telling other devices',
      badge: 'model',
      body: [
        'Idle devices hold a long-poll connection to a notification server. When a namespace changes, the server closes the connections of devices that follow it.',
        'Each device then calls list_changes from its last journal number and fetches only the blocks it lacks.',
      ],
      scene: {
        show: all,
        dim: ['history', 'sharing', 'bob'],
        links: [{ from: 'api', to: 'notify' }, { from: 'notify', to: 'phone', flow: 'control', dashed: true }, { from: 'phone', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'n', at: 'phone', text: 'changed', flow: 'control' }],
        animate: [{ chip: 'n', path: ['api', 'notify', 'phone'] }],
        metrics: { STAGE: 'notify', 'KEY CHOICE': 'long polling', 'TRADE-OFF': 'many open connections' },
      },
    },
    {
      title: 'Conflicts',
      badge: 'model',
      body: [
        'Bob edits the same file offline. When he reconnects, his commit is based on an older version. Don’t pick a winner silently: keep both.',
        'Dropbox saves the loser as a “conflicted copy” with the editor’s name and date. A client tracking remote, local and synced state can tell exactly what changed where.',
      ],
      scene: {
        show: all,
        dim: ['history', 'sharing', 'phone', 'notify'],
        links: [{ from: 'bob', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'c', at: 'meta', text: 'report (Bob’s conflicted copy)', flow: 'danger' }],
        animate: [{ chip: 'c', path: ['bob', 'api', 'meta'] }],
        metrics: { STAGE: 'conflicts', 'KEY CHOICE': 'keep both copies', 'TRADE-OFF': 'users must merge' },
      },
    },
    {
      title: 'Sharing',
      badge: 'model',
      body: [
        'A shared folder is its own namespace, mounted into each member’s tree, with a list of who can view or edit. Sharing copies nothing; it adds a row.',
        'Links are a token that maps to a file and its settings. Check permissions on every request.',
      ],
      scene: {
        show: all,
        dim: ['history', 'phone', 'notify'],
        links: [{ from: 'laptop', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'sharing' }, { from: 'api', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 's', at: 'sharing', text: 'folder: Alice + Bob (edit)', flow: 'control' }],
        animate: [{ chip: 's', path: ['laptop', 'api', 'sharing'] }],
        metrics: { STAGE: 'sharing', 'KEY CHOICE': 'namespace + access list', 'TRADE-OFF': 'permission checks everywhere' },
      },
    },
    {
      title: 'Versions and deleting',
      badge: 'model',
      body: [
        'Every commit is a new journal row, so version history is free: an old version is just an old block list. Deleting adds a “deleted” row.',
        'After the plan’s retention window (Dropbox: 30, 180 or 365 days), drop old rows, and garbage-collect blocks nothing points to.',
      ],
      scene: {
        show: all,
        dim: ['sharing', 'phone', 'notify', 'bob'],
        links: [...up!, { from: 'meta', to: 'history', dashed: true }],
        chips: [{ id: 'v', at: 'history', text: 'v1, v2, v3 · deleted', flow: 'control' }],
        animate: [{ chip: 'v', path: ['laptop', 'api', 'meta', 'history'] }],
        metrics: { STAGE: 'versions', 'KEY CHOICE': 'history = old rows', 'TRADE-OFF': 'storage for old blocks' },
      },
    },
    {
      title: 'Scale',
      badge: 'model',
      body: [
        'Hundreds of millions of accounts and exabytes of blocks. Blocks scale by adding storage; metadata scales by sharding and caching, since it is read on every sync.',
        'Compress blocks on the wire, sync over the local network where possible, and stream blocks to other devices before the upload finishes.',
      ],
      scene: {
        show: all,
        links: [...up!, { from: 'api', to: 'notify' }, { from: 'api', to: 'phone', flow: 'response', dashed: true }, { from: 'api', to: 'bob', flow: 'response', dashed: true }],
        metrics: { STAGE: 'scale', 'KEY CHOICE': 'shard metadata, grow blocks', 'TRADE-OFF': 'operational complexity' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['The whole design in one table.'],
      table: {
        head: ['Part', 'Choice'],
        rows: [
          ['Contents', '4 MB blocks, named by hash, erasure-coded'],
          ['Metadata', 'append-only journal per namespace, sharded'],
          ['Sync', 'long poll, then list changes and fetch missing blocks'],
          ['Conflicts', 'keep both: a conflicted copy'],
          ['Sharing', 'shared namespaces and access lists'],
          ['Versions, deleting', 'old rows kept for a window, then cleaned up'],
        ],
      },
      keyIdea: 'Two stores: bytes by hash, and a journal that describes them.',
      scene: {
        show: all,
        links: [...up!, { from: 'api', to: 'notify' }, { from: 'api', to: 'sharing' }, { from: 'meta', to: 'history', dashed: true }],
        metrics: { STAGE: 'done', 'KEY CHOICE': 'metadata vs blocks', 'TRADE-OFF': '—' },
      },
    },
  ],
}
