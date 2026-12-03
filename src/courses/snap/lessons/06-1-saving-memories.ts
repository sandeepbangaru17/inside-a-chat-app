import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const roll: ActorDef = { id: 'roll', kind: 'outside', label: 'Camera Roll', sub: 'the phone’s own gallery', ...at(-3, 6.6) }
const all = ['alice', 'snap', 'memories', 'story', 'roll', 'carol']
const save: Scene['links'] = [
  { from: 'alice', to: 'snap', flow: 'media', dashed: true },
  { from: 'snap', to: 'memories', flow: 'media', dashed: true },
]

export const savingMemories: Lesson = {
  id: '6.1',
  title: 'Saving to Memories',
  summary: 'Snap’s cloud backup: what goes in, how long it stays, and which copies deleting can reach.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['IN MEMORIES', 'KEPT', 'OUTSIDE SNAP'],
  youWillLearn: [
    'What saving to Memories does',
    'What comes back on a new phone',
    'Why exported copies outlive a delete',
  ],
  actors: [
    cast.alice(-3, 3.2),
    cast.snap(-0.4, 2.6),
    cast.story(2.2, 0.4),
    cast.memories(2.4, 4.8),
    roll,
    cast.carol(0.6, 7.2, { label: "Alice's new phone", tone: 'primary' }),
  ],
  steps: [
    {
      title: 'Save, and it goes to the cloud',
      badge: 'documented',
      body: [
        'Alice takes a snap she wants to keep and saves it to Memories. Her phone uploads it to Snap’s servers, into her Memories: a private cloud backup.',
        'A snap sent to a friend is meant to disappear. A snap in Memories is meant to stay.',
      ],
      keyIdea: 'Memories is the “keep” side of the app.',
      scene: {
        show: all,
        dim: ['story', 'roll', 'carol'],
        links: save,
        chips: [{ id: 'm', at: 'memories', text: 'beach.jpg', flow: 'media' }],
        animate: [{ chip: 'm', path: ['alice', 'snap', 'memories'] }],
        metrics: { 'IN MEMORIES': '1 snap', KEPT: 'as long as she needs', 'OUTSIDE SNAP': '—' },
      },
    },
    {
      title: 'Stories can be saved too',
      badge: 'documented',
      body: [
        'Alice can save her own Story to Memories, or turn on auto-save so every Story she posts is kept there.',
        'The Story in the Story store still expires as usual. The copy in Memories is separate and stays.',
      ],
      scene: {
        show: all,
        dim: ['roll', 'carol'],
        links: [...save!, { from: 'snap', to: 'story' }],
        chips: [
          { id: 's', at: 'story', text: 'Story · expires', flow: 'danger' },
          { id: 'm', at: 'memories', text: 'Story copy', flow: 'media' },
        ],
        animate: [{ chip: 'm', path: ['story', 'snap', 'memories'] }],
        metrics: { 'IN MEMORIES': '+ a Story', KEPT: 'as long as she needs', 'OUTSIDE SNAP': '—' },
      },
    },
    {
      title: 'Kept as long as you need it',
      badge: 'documented',
      body: [
        'Snap’s privacy policy says it keeps what you store in Memories as long as you need it. There is no timer.',
        'That makes Memories very different from the rest of the app: it is a photo library that happens to live in Snap’s cloud.',
      ],
      keyIdea: 'No timer: Memories stays until you act.',
      scene: {
        show: all,
        dim: ['story', 'roll', 'carol'],
        links: save,
        chips: [{ id: 'm', at: 'memories', text: '2,400 snaps · 6 years', flow: 'media' }],
        focus: [{ id: 'memories', note: 'No expiry' }],
        metrics: { 'IN MEMORIES': '2,400 snaps', KEPT: 'until deleted', 'OUTSIDE SNAP': '—' },
      },
    },
    {
      title: 'A new phone',
      badge: 'documented',
      body: [
        'Alice gets a new phone and logs in. Memories that were fully backed up download from Snap’s cloud.',
        'Snap warns that Memories that weren’t backed up before switching can’t be recovered, so it is worth checking the backup has finished first.',
      ],
      scene: {
        show: all,
        dim: ['story', 'roll', 'alice'],
        links: [{ from: 'snap', to: 'memories' }, { from: 'snap', to: 'carol', flow: 'media', dashed: true }],
        chips: [{ id: 'm', at: 'carol', text: 'Memories', flow: 'media' }],
        animate: [{ chip: 'm', path: ['memories', 'snap', 'carol'] }],
        metrics: { 'IN MEMORIES': '2,400 snaps', KEPT: 'until deleted', 'OUTSIDE SNAP': '—' },
      },
    },
    {
      title: 'Exporting makes a copy outside',
      badge: 'documented',
      body: [
        'Alice exports a photo from Memories to her phone’s Camera Roll to share it in another app.',
        'Now there are two copies: one in Memories, one in the phone’s gallery. Snap doesn’t back up the Camera Roll, and nothing in the app manages that copy.',
      ],
      scene: {
        show: all,
        dim: ['story', 'carol'],
        links: [...save!, { from: 'alice', to: 'roll', flow: 'danger', dashed: true }],
        chips: [
          { id: 'm', at: 'memories', text: 'beach.jpg', flow: 'media' },
          { id: 'r', at: 'roll', text: 'beach.jpg (export)', flow: 'danger' },
        ],
        animate: [{ chip: 'r', path: ['memories', 'snap', 'alice', 'roll'] }],
        metrics: { 'IN MEMORIES': 'beach.jpg', KEPT: 'until deleted', 'OUTSIDE SNAP': '1 export' },
      },
    },
    {
      title: 'Deleting from Memories',
      badge: 'documented',
      body: [
        'Alice deletes the photo from Memories. Snap says its servers are designed to erase it as soon as possible.',
        'The export in her Camera Roll stays: deleting in the app reaches only the app’s copies.',
      ],
      keyIdea: 'Delete reaches the cloud copy, not the copies you made.',
      scene: {
        show: all,
        dim: ['story', 'carol'],
        links: [...save!, { from: 'alice', to: 'roll', dashed: true }],
        chips: [
          { id: 'm', at: 'memories', text: 'beach.jpg', flow: 'danger', erased: true },
          { id: 'r', at: 'roll', text: 'beach.jpg (export)', flow: 'danger' },
        ],
        metrics: { 'IN MEMORIES': 'deleted', KEPT: '—', 'OUTSIDE SNAP': 'still 1 export' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Memories is a private cloud backup with no timer. It follows you to a new phone if it was backed up, and deleting from it erases Snap’s copy.',
        'Every export is a separate copy, outside the app, that only you can delete.',
      ],
      keyIdea: 'Saving is a choice to keep; exporting is a choice to copy.',
      scene: {
        show: all,
        links: [...save!, { from: 'snap', to: 'story' }, { from: 'alice', to: 'roll', dashed: true }, { from: 'snap', to: 'carol', dashed: true }],
        metrics: { 'IN MEMORIES': 'what you saved', KEPT: 'until deleted', 'OUTSIDE SNAP': 'your exports' },
      },
    },
  ],
}
