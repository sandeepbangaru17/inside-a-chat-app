import type { Lesson, Scene } from '../../../engine/types'
import { enc, stage, stageLinks as L } from './cast'

const OLD = 'Meet at 7?'
const NEW = 'Meet at 8?'
const links: Scene['links'] = [...L.dbs, L.alice, L.bob]
const base = ['alice', 'alice_db', 'edge', 'bob', 'bob_db']
const edit = (at: string) => enc('ed', at, { text: 'edit 7G1', flow: 'control' })

export const editing: Lesson = {
  id: '5.3',
  title: 'Editing a Message',
  summary: 'An edit is a small encrypted message that replaces the text of an earlier one.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['TIME LEFT', 'BOB SEES', 'LABEL'],
  youWillLearn: [
    'How long you can edit a message',
    'What actually travels when you edit',
    'What the recipient can and can’t see afterwards',
  ],
  actors: [stage.alice, stage.aliceDb, stage.edge, stage.bob, stage.bobDb],
  steps: [
    {
      title: 'A typo worth fixing',
      badge: 'documented',
      body: [
        'Alice wrote “Meet at 7?” but meant 8. She long-presses the message and picks Edit.',
        'Editing is available for 15 minutes after sending.',
      ],
      keyIdea: 'Edits have a 15-minute window.',
      scene: {
        show: base,
        links,
        focus: [{ id: 'alice', note: 'Sent 3 min ago: editable' }],
        bubbles: { alice: { text: OLD, ticks: 'read' }, bob: { text: OLD } },
        chips: [
          { id: 'a', at: 'alice_db', text: `7G1 · ${OLD}`, flow: 'request' },
          { id: 'b', at: 'bob_db', text: `7G1 · ${OLD}`, flow: 'request' },
        ],
        metrics: { 'TIME LEFT': '12 min', 'BOB SEES': OLD, LABEL: '—' },
      },
    },
    {
      title: 'The edit travels as a message',
      badge: 'model',
      body: [
        'Alice’s phone sends an encrypted control message that says, in effect, “message 7G1 now reads: Meet at 8?”.',
        'Like a revoke, it points at the original by ID. The server relays it without reading it.',
      ],
      keyIdea: 'Edit = a replacement message that points at the original.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: NEW, ticks: 'read' }, bob: { text: OLD } },
        chips: [
          { id: 'a', at: 'alice_db', text: `7G1 · ${NEW}`, flow: 'request' },
          { id: 'b', at: 'bob_db', text: `7G1 · ${OLD}`, flow: 'request' },
          { ...edit('edge'), morphFrom: `7G1 → ${NEW}` },
        ],
        animate: [{ chip: 'ed', path: ['alice', 'edge'] }],
        metrics: { 'TIME LEFT': '12 min', 'BOB SEES': OLD, LABEL: '—' },
      },
    },
    {
      title: 'Bob’s phone swaps the text',
      badge: 'documented',
      body: [
        'Bob’s phone applies the edit to its copy of 7G1. The bubble now reads “Meet at 8?” with a small “Edited” label.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: `${NEW} · Edited`, ticks: 'read' }, bob: { text: `${NEW} · Edited` } },
        chips: [
          { id: 'a', at: 'alice_db', text: `7G1 · ${NEW}`, flow: 'request' },
          { id: 'b', at: 'bob_db', text: `7G1 · ${NEW}`, flow: 'request', morphFrom: `7G1 · ${OLD}` },
          edit('bob'),
        ],
        animate: [{ chip: 'ed', path: ['edge', 'bob'] }],
        metrics: { 'TIME LEFT': '12 min', 'BOB SEES': NEW, LABEL: 'Edited' },
      },
    },
    {
      title: 'Notifications already shown',
      badge: 'model',
      body: [
        'If Bob’s phone had already shown a notification with “Meet at 7?”, Bob may have read the old text there. An edit changes the chat, not what someone already saw.',
      ],
      scene: {
        show: base,
        links,
        focus: [{ id: 'bob', note: 'Notification showed “Meet at 7?”' }],
        bubbles: { bob: { text: `${NEW} · Edited` } },
        metrics: { 'TIME LEFT': '12 min', 'BOB SEES': NEW, LABEL: 'Edited' },
      },
    },
    {
      title: 'Offline recipient',
      badge: 'model',
      body: [
        'If Bob’s phone was offline, the original and the edit wait on the server. When he reconnects, his phone receives both and applies the edit straight away.',
      ],
      scene: {
        show: base,
        dim: ['bob', 'bob_db'],
        links: [...L.dbs, L.alice],
        chips: [enc('m', 'edge', { text: '7G1' }), edit('edge')],
        animate: [{ chip: 'm', path: ['alice', 'edge'] }, { chip: 'ed', path: ['alice', 'edge'] }],
        metrics: { 'TIME LEFT': '12 min', 'BOB SEES': 'both, on reconnect', LABEL: 'Edited' },
      },
    },
    {
      title: 'What recipients see',
      badge: 'documented',
      body: [
        'Recipients see the new text with “edited” next to the timestamp. Editing doesn’t send them a new notification.',
        'After 15 minutes the Edit option disappears and the message is final, though Delete for everyone may still be available.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: `${NEW} · Edited`, ticks: 'read' }, bob: { text: `${NEW} · Edited` } },
        chips: [
          { id: 'a', at: 'alice_db', text: `7G1 · ${NEW}`, flow: 'request' },
          { id: 'b', at: 'bob_db', text: `7G1 · ${NEW}`, flow: 'request' },
        ],
        metrics: { 'TIME LEFT': '0 min', 'BOB SEES': NEW, LABEL: 'Edited' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Within 15 minutes, Alice can edit a text message; it updates for everyone in the chat, marked “edited”. In our model the edit travels as an encrypted replacement pointing at the original. Anything already seen can’t be unseen.',
      ],
      keyIdea: 'An edit replaces, it doesn’t erase what was already seen.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: `${NEW} · Edited`, ticks: 'read' }, bob: { text: `${NEW} · Edited` } },
        metrics: { 'TIME LEFT': '—', 'BOB SEES': NEW, LABEL: 'Edited' },
      },
    },
  ],
}
