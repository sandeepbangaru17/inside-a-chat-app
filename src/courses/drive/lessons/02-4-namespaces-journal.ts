import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const journal: ActorDef = { id: 'journal', kind: 'queue', label: 'Server File Journal', sub: 'one row per version', ...at(2.4, 0.2) }

const all = ['meta', 'journal', 'laptop', 'api', 'phone', 'bob']

export const namespacesJournal: Lesson = {
  id: '2.4',
  title: 'Namespaces and the Journal',
  summary: 'How the servers organise everyone’s files into folder trees, and keep a running log that lets any device catch up.',
  minutes: 6,
  level: 'Advanced',
  metrics: ['NAMESPACE', 'LATEST JID', 'PHONE IS AT'],
  youWillLearn: [
    'What a namespace is',
    'Why the journal only ever grows',
    'How a device that was offline catches up',
  ],
  actors: [
    cast.meta(-0.4, -0.2),
    journal,
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.bob(0.2, 6.8),
  ],
  steps: [
    {
      title: 'A namespace is a folder tree',
      badge: 'reported',
      body: [
        'In 2014 Dropbox’s engineers described a namespace as the root directory of a folder tree, and said each user owns a root namespace.',
        'Alice’s whole Dropbox, every folder and file under it, sits in her root namespace. Bob has his own.',
      ],
      scene: {
        show: all,
        dim: ['journal', 'phone'],
        links: [{ from: 'api', to: 'meta' }],
        chips: [
          { id: 'a', at: 'meta', text: 'ns 101: Alice’s Dropbox', flow: 'request' },
          { id: 'b', at: 'bob', text: 'ns 202: Bob’s Dropbox', flow: 'request' },
        ],
        metrics: { NAMESPACE: 'one per user', 'LATEST JID': '—', 'PHONE IS AT': '—' },
      },
    },
    {
      title: 'Shared folders, in this model',
      badge: 'model',
      body: [
        'When Alice shares a folder with Bob, this course models it as a namespace of its own that appears inside both of their trees.',
        'The files are stored once. Alice and Bob each see the folder where they chose to put it, and a change made by either lands in the same place.',
      ],
      scene: {
        show: all,
        dim: ['journal', 'phone'],
        links: [{ from: 'api', to: 'meta' }, { from: 'api', to: 'laptop', dashed: true }, { from: 'api', to: 'bob', dashed: true }],
        chips: [{ id: 's', at: 'meta', text: 'ns 303: “Trip” (Alice + Bob)', flow: 'control' }],
        focus: [{ id: 'meta', note: 'Mounted in both trees' }],
        metrics: { NAMESPACE: 'shared: ns 303', 'LATEST JID': '—', 'PHONE IS AT': '—' },
      },
    },
    {
      title: 'The journal only grows',
      badge: 'reported',
      body: [
        'The 2014 post calls the core metadata table the Server File Journal: an append-only record where each row represents a particular version of a file.',
        'Saving doesn’t overwrite the old row. It adds a new one. The newest row for a path is the current file; older rows are its history.',
      ],
      keyIdea: 'Every save adds a row; nothing is edited in place.',
      scene: {
        show: all,
        dim: ['phone', 'bob'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'journal' }],
        chips: [{ id: 'r', at: 'journal', text: 'ns 101 · slides.pptx · v2', flow: 'request' }],
        animate: [{ chip: 'r', path: ['laptop', 'api', 'journal'] }],
        metrics: { NAMESPACE: 'ns 101', 'LATEST JID': '—', 'PHONE IS AT': '—' },
      },
    },
    {
      title: 'Journal IDs',
      badge: 'reported',
      body: [
        'Each row in a namespace gets a journal ID, or JID. The 2014 post says JIDs are monotonically increasing within a namespace: every new row gets a bigger number than the last.',
        'So “JID 41” is a precise point in the history of Alice’s Dropbox.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'bob', 'meta'],
        links: [{ from: 'api', to: 'journal' }],
        chips: [{ id: 'j', at: 'journal', text: 'JID 40 · 41 · 42', flow: 'request' }],
        metrics: { NAMESPACE: 'ns 101', 'LATEST JID': '42', 'PHONE IS AT': '—' },
      },
    },
    {
      title: 'Catching up',
      badge: 'model',
      body: [
        'Alice’s phone was offline. In this model it remembers the last JID it saw, 39, and asks: “what happened in namespace 101 after 39?”',
        'The servers return rows 40 to 42, and the phone is current. A device offline for a month asks the same question; it just gets more rows.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'meta'],
        links: [{ from: 'phone', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'journal', flow: 'read', dashed: true }],
        chips: [
          { id: 'q', at: 'api', text: 'after JID 39?', flow: 'request' },
          { id: 'r', at: 'phone', text: 'rows 40–42', flow: 'response' },
        ],
        animate: [{ chip: 'q', path: ['phone', 'api'] }, { chip: 'r', path: ['journal', 'api', 'phone'] }],
        metrics: { NAMESPACE: 'ns 101', 'LATEST JID': '42', 'PHONE IS AT': '39 → 42' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: ['The terms from Dropbox’s 2014 description of its sync metadata.'],
      table: {
        head: ['Term', 'Meaning'],
        rows: [
          ['Namespace', 'the root of a folder tree; each user owns one'],
          ['Server File Journal', 'append-only; one row per file version'],
          ['JID', 'row number, always increasing within a namespace'],
          ['Catching up', 'ask for rows after the last JID seen (model)'],
        ],
      },
      keyIdea: 'A growing log plus “where was I?” is enough to sync any device.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'phone', to: 'api', dashed: true }, { from: 'api', to: 'journal' }, { from: 'api', to: 'meta' }],
        metrics: { NAMESPACE: 'per user, per shared folder', 'LATEST JID': '42', 'PHONE IS AT': '42' },
      },
    },
  ],
}
