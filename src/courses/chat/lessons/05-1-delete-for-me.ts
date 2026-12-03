import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc, stage, stageLinks as L } from './cast'

const TEXT = 'Ugh, my boss again'
const links: Scene['links'] = [...L.dbs, L.alice, L.bob]
const base = ['alice', 'alice_db', 'edge', 'bob', 'bob_db']
const bobCopy = { id: 'b', at: 'bob_db', text: `7E1 · ${TEXT}`, flow: 'request' as const }

export const deleteForMe: Lesson = {
  id: '5.1',
  title: 'Delete for Me',
  summary: 'A purely local action: your copy goes, everyone else’s stays.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['ALICE’S PHONE', 'BOB’S PHONE', 'SERVER'],
  youWillLearn: [
    'Why “Delete for me” sends nothing to anyone',
    'Where else the message can still exist',
    'How it reaches your own linked devices',
  ],
  actors: [
    cast.backup(-2.4, 0.4, { sub: 'Alice’s Google Drive / iCloud' }),
    stage.alice,
    stage.aliceDb,
    stage.edge,
    stage.bob,
    stage.bobDb,
    { id: 'alice_web', kind: 'laptop', label: "Alice's laptop", sub: 'linked device', ...at(0.2, 6.6) },
  ],
  steps: [
    {
      title: 'A message Alice regrets',
      badge: 'model',
      body: [
        'Alice sent Bob a message yesterday and now wants it out of her chat history. Both phones have a copy; the server doesn’t, because it was delivered.',
        'She long-presses it and picks Delete for me.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: TEXT, ticks: 'read' } },
        chips: [{ id: 'a', at: 'alice_db', text: `7E1 · ${TEXT}`, flow: 'request' }, bobCopy],
        metrics: { 'ALICE’S PHONE': 'has it', 'BOB’S PHONE': 'has it', SERVER: 'nothing (delivered)' },
      },
    },
    {
      title: 'Removed from Alice’s phone',
      badge: 'documented',
      body: [
        'The message is deleted from the database on Alice’s phone, and the bubble disappears from her chat.',
      ],
      scene: {
        show: base,
        links,
        chips: [{ id: 'a', at: 'alice_db', text: `7E1 · ${TEXT}`, flow: 'danger', erased: true }, bobCopy],
        metrics: { 'ALICE’S PHONE': 'deleted', 'BOB’S PHONE': 'has it', SERVER: 'nothing' },
      },
    },
    {
      title: 'Nothing is sent',
      badge: 'documented',
      body: [
        'Delete for me doesn’t send anything to Bob or to the server. There is nothing on the server to delete, and Bob’s phone is never asked.',
      ],
      keyIdea: 'Local action, local effect.',
      scene: {
        show: base,
        links: L.dbs,
        focus: [{ id: 'edge', note: 'Nothing to delete here' }],
        chips: [bobCopy],
        metrics: { 'ALICE’S PHONE': 'deleted', 'BOB’S PHONE': 'has it', SERVER: 'nothing' },
      },
    },
    {
      title: 'Bob still has it',
      badge: 'documented',
      body: [
        'Bob’s copy is completely untouched. He can still read, quote, screenshot or forward it.',
        'If Alice wanted it gone from Bob’s phone too, she needed Delete for everyone, and that is only possible within a time limit (next lesson).',
      ],
      scene: {
        show: base,
        links: L.dbs,
        focus: [{ id: 'bob_db', note: 'Unchanged' }],
        bubbles: { bob: { text: TEXT } },
        chips: [bobCopy],
        metrics: { 'ALICE’S PHONE': 'deleted', 'BOB’S PHONE': 'has it', SERVER: 'nothing' },
      },
    },
    {
      title: 'Alice’s other devices follow',
      badge: 'model',
      body: [
        'Alice also uses a linked laptop. Her phone tells her own devices about the deletion with an encrypted sync message, so the message disappears there too.',
        'This sync goes only to Alice’s devices, never to Bob.',
      ],
      scene: {
        show: [...base, 'alice_web'],
        links: [...L.dbs, L.alice, { from: 'edge', to: 'alice_web', flow: 'control', dashed: true }],
        chips: [enc('s', 'alice_web', { text: 'sync: del 7E1', flow: 'control' }), bobCopy],
        animate: [{ chip: 's', path: ['alice', 'edge', 'alice_web'] }],
        metrics: { 'ALICE’S PHONE': 'deleted', 'BOB’S PHONE': 'has it', SERVER: 'relays the sync' },
      },
    },
    {
      title: 'Photos may stay in the gallery',
      badge: 'model',
      body: [
        'If the message was a photo or video saved to the phone’s gallery, deleting the chat message may not delete the file. Depending on the phone, there is an option to delete the media too.',
      ],
      scene: {
        show: base,
        links: L.dbs,
        chips: [{ id: 'g', at: 'alice', text: 'gallery: IMG_2041', flow: 'media' }, bobCopy],
        focus: [{ id: 'alice', note: 'Gallery copy is separate' }],
        metrics: { 'ALICE’S PHONE': 'chat: deleted · file: maybe', 'BOB’S PHONE': 'has it', SERVER: 'nothing' },
      },
    },
    {
      title: 'Last night’s backup still has it',
      badge: 'model',
      body: [
        'If Alice backs up her chats every night, yesterday’s backup still contains the message. It stays there until the next backup replaces the old one.',
      ],
      keyIdea: 'Backups are a snapshot of the past.',
      scene: {
        show: [...base, 'backup'],
        links: [...L.dbs, { from: 'alice', to: 'backup' }],
        chips: [{ id: 'k', at: 'backup', text: `7E1 · ${TEXT}`, flow: 'request' }, bobCopy],
        focus: [{ id: 'backup', note: 'Until the next backup runs' }],
        metrics: { 'ALICE’S PHONE': 'deleted', 'BOB’S PHONE': 'has it', SERVER: 'nothing' },
      },
    },
    {
      title: 'Undo, and recap',
      badge: 'documented',
      body: [
        'Right after deleting, the app briefly offers Undo in case Alice meant Delete for everyone. Once that passes, she can’t upgrade a Delete for me.',
        'Delete for me removes Alice’s copy (and syncs to her devices). Bob’s copy, screenshots and older backups are unaffected.',
      ],
      keyIdea: 'Delete for me = tidy your own phone.',
      scene: {
        show: [...base, 'backup', 'alice_web'],
        links: [...L.dbs, { from: 'alice', to: 'backup' }, L.alice, { from: 'edge', to: 'alice_web' }],
        bubbles: { alice: { text: 'Deleted · Undo', muted: true } },
        chips: [bobCopy, { id: 'k', at: 'backup', text: '7E1 (old backup)', flow: 'request' }],
        metrics: { 'ALICE’S PHONE': 'deleted', 'BOB’S PHONE': 'has it', SERVER: 'nothing' },
      },
    },
  ],
}
