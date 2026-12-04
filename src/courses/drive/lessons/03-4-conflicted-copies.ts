import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['meta', 'blocks', 'laptop', 'api', 'bob', 'phone']

export const conflictedCopies: Lesson = {
  id: '3.4',
  title: 'Conflicted Copies',
  summary: 'Alice and Bob edit the same file at the same time. Neither edit is thrown away: Dropbox keeps both, and tells you by the file’s name.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['VERSIONS', 'FILES IN FOLDER', 'LOST EDITS'],
  youWillLearn: [
    'When a conflicted copy is created',
    'How it is named',
    'Why the app doesn’t merge the two edits for you',
  ],
  actors: [
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.bob(2.8, 3.6),
    cast.phone(-2.4, 6.8),
  ],
  steps: [
    {
      title: 'Two edits at once',
      badge: 'model',
      body: [
        'Alice and Bob share a folder. Both open plan.docx, version 1, on their laptops. Alice rewrites the introduction; Bob fixes the budget table.',
        'Each of them presses Save at almost the same moment. Both edits start from version 1.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'blocks'],
        links: [{ from: 'api', to: 'meta' }],
        bubbles: {
          laptop: { text: 'New introduction' },
          bob: { text: 'Fixed budget table' },
        },
        chips: [{ id: 'v', at: 'meta', text: 'plan.docx v1', flow: 'read' }],
        metrics: { VERSIONS: 'v1', 'FILES IN FOLDER': '1', 'LOST EDITS': '—' },
      },
    },
    {
      title: 'Bob’s save arrives first',
      badge: 'model',
      body: [
        'Bob’s laptop reaches the servers first. Its edit was based on version 1, which is still the latest, so it simply becomes version 2.',
        'Nothing unusual yet: this is an ordinary upload.',
      ],
      scene: {
        show: all,
        dim: ['phone'],
        links: [{ from: 'bob', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'b', at: 'meta', text: 'plan.docx v2 (Bob)', flow: 'request' }],
        animate: [{ chip: 'b', path: ['bob', 'api', 'meta'] }],
        metrics: { VERSIONS: 'v2', 'FILES IN FOLDER': '1', 'LOST EDITS': '0' },
      },
    },
    {
      title: 'Alice’s save is out of date',
      badge: 'model',
      body: [
        'Alice’s save arrives a moment later, also based on version 1. But the latest is now version 2.',
        'If her file simply replaced it, Bob’s budget fix would vanish without anyone noticing. Silently keeping only one of two edits is the thing a sync system must not do.',
      ],
      keyIdea: 'An edit based on an old version can’t just overwrite the new one.',
      scene: {
        show: all,
        dim: ['phone'],
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'a', at: 'api', text: 'based on v1, latest is v2', flow: 'danger' }],
        animate: [{ chip: 'a', path: ['laptop', 'api'] }],
        metrics: { VERSIONS: 'v2', 'FILES IN FOLDER': '1', 'LOST EDITS': 'would be 1' },
      },
    },
    {
      title: 'A conflicted copy',
      badge: 'documented',
      body: [
        'Dropbox says it creates a conflicted copy when several people edit the same file at the same time.',
        'Both versions are kept. The editor’s username, “conflicted copy” and the save date are added to the name of the extra file, so it sits next to the original and is easy to spot.',
      ],
      scene: {
        show: all,
        dim: ['phone'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        chips: [
          { id: 'o', at: 'meta', text: 'plan.docx (Bob’s v2)', flow: 'read' },
          { id: 'c', at: 'meta', text: 'plan (Alice’s conflicted copy, date).docx', flow: 'request' },
        ],
        animate: [{ chip: 'c', path: ['laptop', 'api', 'meta'] }],
        metrics: { VERSIONS: 'v2 + a copy', 'FILES IN FOLDER': '2', 'LOST EDITS': '0' },
      },
    },
    {
      title: 'Merging is up to people',
      badge: 'model',
      body: [
        'Both files now sync to everyone in the folder, including Alice’s phone. The app doesn’t try to combine the edits: it can’t know whether her new introduction and his table belong together.',
        'Someone opens both, copies one edit into the other, and deletes the extra file.',
      ],
      scene: {
        show: all,
        links: [
          { from: 'api', to: 'meta' },
          { from: 'api', to: 'laptop', flow: 'response', dashed: true },
          { from: 'api', to: 'bob', flow: 'response', dashed: true },
          { from: 'api', to: 'phone', flow: 'response', dashed: true },
        ],
        chips: [
          { id: 'p', at: 'phone', text: '2 files', flow: 'response' },
          { id: 'b', at: 'bob', text: '2 files', flow: 'response' },
        ],
        animate: [[{ chip: 'p', path: ['meta', 'api', 'phone'] }, { chip: 'b', path: ['meta', 'api', 'bob'] }]],
        metrics: { VERSIONS: 'v2 + a copy', 'FILES IN FOLDER': '2', 'LOST EDITS': '0' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['A conflicted copy is the app refusing to guess.'],
      table: {
        head: ['Question', 'Answer'],
        rows: [
          ['When?', 'people edit the same file at the same time'],
          ['What is kept?', 'both versions, as two files'],
          ['How is it named?', 'editor’s username + “conflicted copy” + date'],
          ['Who merges?', 'the people editing'],
        ],
      },
      keyIdea: 'Two files beat one lost edit.',
      scene: {
        show: all,
        links: [
          { from: 'laptop', to: 'api', dashed: true },
          { from: 'bob', to: 'api', dashed: true },
          { from: 'api', to: 'meta' },
          { from: 'api', to: 'phone', dashed: true },
        ],
        metrics: { VERSIONS: 'v2 + a copy', 'FILES IN FOLDER': '2', 'LOST EDITS': '0' },
      },
    },
  ],
}
