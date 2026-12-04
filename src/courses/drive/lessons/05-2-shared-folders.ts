import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['sharing', 'meta', 'blocks', 'laptop', 'api', 'bob', 'notify']
const core: Scene['links'] = [
  { from: 'api', to: 'sharing' },
  { from: 'api', to: 'meta' },
  { from: 'api', to: 'blocks' },
]

export const sharedFolders: Lesson = {
  id: '5.2',
  title: 'Shared Folders',
  summary: 'One folder that lives in two people’s Dropbox at once: how the servers record it, how edits reach both, and what happens when they collide.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['MEMBERS', 'COPIES ON THE SERVERS', 'ON EACH LAPTOP'],
  youWillLearn: [
    'How a shared folder differs from a shared link',
    'Why the servers keep one copy for everyone',
    'What happens when two people edit at once',
  ],
  actors: [
    cast.sharing(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.bob(2.8, 3.6),
    cast.notify(0.2, 6.8),
  ],
  steps: [
    {
      title: 'Inviting Bob',
      badge: 'model',
      body: [
        'Alice and Bob are planning a trip. She shares her Trip folder with him by inviting his Dropbox account.',
        'Unlike a link, this names a person. In this model the servers add a record: the Trip folder, its members, and what each may do.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'notify', 'blocks'],
        links: [{ from: 'laptop', to: 'api', flow: 'control', dashed: true }, ...core!],
        chips: [{ id: 's', at: 'sharing', text: 'Trip: Alice, Bob', flow: 'control' }],
        animate: [{ chip: 's', path: ['laptop', 'api', 'sharing'] }],
        metrics: { MEMBERS: '2', 'COPIES ON THE SERVERS': '1', 'ON EACH LAPTOP': 'Alice only' },
      },
    },
    {
      title: 'One folder, two places',
      badge: 'reported',
      body: [
        'Dropbox’s engineers described in 2014 how its file tree is built from namespaces: each one is like the root of a folder tree, and each user owns a root namespace.',
        'The same post says every shared folder is a namespace that can be mounted within one or many root namespaces. So the Trip folder sits inside both Alice’s and Bob’s trees: one set of files, listed in two places.',
      ],
      keyIdea: 'Shared means one folder in two trees, not two copies.',
      scene: {
        show: all,
        dim: ['notify'],
        links: core,
        focus: [{ id: 'meta', note: 'Trip: one namespace' }],
        metrics: { MEMBERS: '2', 'COPIES ON THE SERVERS': '1', 'ON EACH LAPTOP': 'Alice only' },
      },
    },
    {
      title: 'Bob’s laptop syncs it',
      badge: 'model',
      body: [
        'Bob accepts. His laptop now sees the Trip folder in his Dropbox and downloads it like any of his own folders.',
        'In this model the servers didn’t copy anything: Bob’s laptop fetches the same blocks Alice uploaded. Dropbox says files in a shared folder count against each member’s personal storage space.',
      ],
      scene: {
        show: all,
        dim: ['notify'],
        links: [...core!, { from: 'api', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'b', at: 'bob', text: 'Trip/itinerary.docx', flow: 'media' }],
        animate: [{ chip: 'b', path: ['blocks', 'api', 'bob'] }],
        metrics: { MEMBERS: '2', 'COPIES ON THE SERVERS': '1', 'ON EACH LAPTOP': 'both' },
      },
    },
    {
      title: 'Edits flow both ways',
      badge: 'model',
      body: [
        'Bob adds a hotel to the itinerary. His laptop uploads the changed blocks and commits a new version. The notification server tells Alice’s laptop that something changed, and it fetches the new version.',
        'It is the same sync as between Alice’s own devices, with a second person in it.',
      ],
      scene: {
        show: all,
        dim: ['sharing'],
        links: [{ from: 'bob', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'notify' }, { from: 'notify', to: 'laptop', flow: 'control', dashed: true }],
        chips: [
          { id: 'v', at: 'meta', text: 'itinerary v2 (Bob)', flow: 'request' },
          { id: 'n', at: 'laptop', text: 'something changed', flow: 'control' },
        ],
        animate: [{ chip: 'v', path: ['bob', 'api', 'meta'] }, { chip: 'n', path: ['api', 'notify', 'laptop'] }],
        metrics: { MEMBERS: '2', 'COPIES ON THE SERVERS': '1, version 2', 'ON EACH LAPTOP': 'both, updating' },
      },
    },
    {
      title: 'Who may do what',
      badge: 'documented',
      body: [
        'Alice could have made Bob a viewer. Dropbox says viewers can view, download, share and comment on files, but not add, edit or delete them; editors can add, edit, download, share or delete. In this model the role is a field on his membership, checked on every change he tries to commit.',
        'A refused change never reaches the shared folder.',
      ],
      scene: {
        show: all,
        dim: ['notify', 'blocks'],
        links: [{ from: 'bob', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'sharing' }],
        chips: [{ id: 'x', at: 'bob', text: 'view only: change refused', flow: 'danger' }],
        animate: [{ chip: 'x', path: ['sharing', 'api', 'bob'] }],
        focus: [{ id: 'sharing', note: 'Bob: can view' }],
        metrics: { MEMBERS: '2', 'COPIES ON THE SERVERS': '1', 'ON EACH LAPTOP': 'both' },
      },
    },
    {
      title: 'Both edit at once',
      badge: 'documented',
      body: [
        'What if Alice and Bob change the same file at the same moment? Dropbox says it creates a conflicted copy when multiple people edit the same file at the same time.',
        'Neither edit is thrown away: one becomes the file, the other a separate copy with the editor’s name, “conflicted copy” and the date. Lesson 3.4 follows it in detail.',
      ],
      scene: {
        show: all,
        dim: ['sharing', 'notify'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'bob', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [
          { id: 'a', at: 'meta', text: 'itinerary.docx', flow: 'request' },
          { id: 'c', at: 'meta', text: 'itinerary (Bob’s conflicted copy)', flow: 'danger' },
        ],
        animate: [[{ chip: 'a', path: ['laptop', 'api', 'meta'] }, { chip: 'c', path: ['bob', 'api', 'meta'] }]],
        metrics: { MEMBERS: '2', 'COPIES ON THE SERVERS': '2 files now', 'ON EACH LAPTOP': 'both' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['A shared folder is shared metadata: one set of files, attached to several people’s Dropbox.'],
      table: {
        head: ['', 'Shared link', 'Shared folder'],
        rows: [
          ['Shared with', 'whoever has the link', 'named accounts'],
          ['Others can edit', 'no', 'if allowed'],
          ['Syncs to their devices', 'no', 'yes'],
          ['Copies on the servers', 'one', 'one'],
        ],
      },
      keyIdea: 'Invite people to a folder; hand out a link to a file.',
      scene: {
        show: all,
        links: [...core!, { from: 'api', to: 'bob', dashed: true }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'notify' }],
        metrics: { MEMBERS: '2', 'COPIES ON THE SERVERS': '1', 'ON EACH LAPTOP': 'both' },
      },
    },
  ],
}
