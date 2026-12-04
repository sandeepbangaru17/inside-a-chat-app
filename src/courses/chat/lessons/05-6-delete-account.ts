import type { Chip, Lesson, Scene } from '../../../engine/types'
import { cast, stage, stageLinks as L } from './cast'

const links: Scene['links'] = [...L.dbs, L.alice, L.bob, { from: 'edge', to: 'meta_db' }]
const base = ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'meta_db']
const aliceMsgs: Chip[] = [{ id: 'a1', at: 'alice_db', text: 'all chats · 1.4k msgs', flow: 'request' }]
const bobMsgs: Chip = { id: 'b1', at: 'bob_db', text: 'chat: Alice · 214 msgs', flow: 'request' }
const account: Chip[] = [
  { id: 'n', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
  { id: 'p', at: 'meta_db', text: 'profile · photo', flow: 'request' },
  { id: 'g', at: 'meta_db', text: 'groups: 6', flow: 'request' },
]
const gone = (c: Chip): Chip => ({ ...c, erased: true })

export const deleteAccount: Lesson = {
  id: '5.6',
  title: 'Clear, Delete Chat & Account',
  summary: 'Clearing and deleting chats are local; deleting your account removes it from the service, but not from other people’s phones.',
  minutes: 7,
  level: 'Beginner',
  metrics: ['YOUR PHONE', 'BOB’S PHONE', 'SERVER'],
  youWillLearn: [
    'The difference between clearing and deleting a chat',
    'What deleting your account removes, and what it can’t',
    'How every delete option compares',
  ],
  actors: [cast.backup(-1.5, 0.4, { sub: 'Alice’s Google Drive / iCloud' }), cast.meta(1.5, 0.4), stage.alice, stage.aliceDb, stage.edge, stage.bob, stage.bobDb],
  steps: [
    {
      title: 'Clear chat',
      badge: 'model',
      body: [
        'Clearing a chat removes all its messages from Alice’s phone. The conversation itself stays in her chat list, empty.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links: L.dbs,
        bubbles: { alice: { text: 'Chat with Bob · no messages', muted: true } },
        chips: [{ ...gone(aliceMsgs[0]), text: 'messages with Bob' }, bobMsgs],
        metrics: { 'YOUR PHONE': 'messages removed', 'BOB’S PHONE': 'unchanged', SERVER: 'nothing to do' },
      },
    },
    {
      title: 'Delete chat',
      badge: 'documented',
      body: [
        'Deleting a chat removes the conversation and its messages from Alice’s chat list.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links: L.dbs,
        chips: [gone({ id: 'c', at: 'alice_db', text: 'chat: Bob', flow: 'request' }), bobMsgs],
        metrics: { 'YOUR PHONE': 'chat removed', 'BOB’S PHONE': 'unchanged', SERVER: 'nothing to do' },
      },
    },
    {
      title: 'Neither touches Bob',
      badge: 'model',
      body: [
        'Both are “for me” actions. Nothing is sent, and Bob’s copy of the whole conversation is unchanged.',
      ],
      keyIdea: 'Clearing your phone doesn’t clear anyone else’s.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links: L.dbs,
        focus: [{ id: 'bob_db', note: 'Still has every message' }],
        bubbles: { bob: { text: 'Alice: see you then!' } },
        chips: [bobMsgs],
        metrics: { 'YOUR PHONE': 'chat removed', 'BOB’S PHONE': 'unchanged', SERVER: 'nothing to do' },
      },
    },
    {
      title: 'Delete account',
      badge: 'documented',
      body: [
        'Deleting the account, from inside the app with the phone number confirmed, removes the account information and profile photo from the service and removes Alice from all her groups. It can’t be undone.',
      ],
      keyIdea: 'Deleting the account removes it from the service.',
      scene: {
        show: base,
        links,
        chips: [...account.map(gone), { id: 'req', at: 'meta_db', text: 'delete account', flow: 'danger' }, ...aliceMsgs],
        animate: [{ chip: 'req', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { 'YOUR PHONE': 'history still here', 'BOB’S PHONE': 'unchanged', SERVER: 'account removed' },
      },
    },
    {
      title: 'Message history on the phone is erased',
      badge: 'documented',
      body: [
        'Alice’s message history on that phone is deleted too. Without a backup she can’t get it back.',
      ],
      scene: {
        show: base,
        links: [...L.dbs, { from: 'edge', to: 'meta_db' }],
        chips: aliceMsgs.map(gone),
        metrics: { 'YOUR PHONE': 'history erased', 'BOB’S PHONE': 'unchanged', SERVER: 'account removed' },
      },
    },
    {
      title: 'Other people keep their copies',
      badge: 'documented',
      body: [
        'Messages Alice sent are still on her contacts’ phones. Deleting her account doesn’t reach into Bob’s database, and the service never held those delivered messages anyway.',
      ],
      keyIdea: 'Your account is yours to delete; other people’s phones aren’t.',
      scene: {
        show: base,
        links: [...L.dbs, L.bob],
        focus: [{ id: 'bob_db', note: 'Alice’s old messages stay' }],
        bubbles: { bob: { text: 'Alice: see you then!' } },
        chips: [bobMsgs],
        metrics: { 'YOUR PHONE': 'erased', 'BOB’S PHONE': 'keeps his copies', SERVER: 'account removed' },
      },
    },
    {
      title: 'Backups and retention',
      badge: 'documented',
      body: [
        'Alice’s chat backup lives in her own cloud account. The Help Center says deleting the account deletes her Google Account backup; on iPhone she should check iCloud herself.',
        'On the service’s side, deletion can take up to 90 days, and some records (such as logs) may be kept longer where required by law or for safety.',
      ],
      scene: {
        show: [...base, 'backup'],
        links: [...L.dbs, { from: 'alice', to: 'backup' }, { from: 'edge', to: 'meta_db' }],
        focus: [{ id: 'backup', note: 'Delete it in your cloud account' }],
        chips: [{ id: 'k', at: 'backup', text: 'last backup', flow: 'request' }, bobMsgs],
        metrics: { 'YOUR PHONE': 'erased', 'BOB’S PHONE': 'keeps his copies', SERVER: 'removed within ~90 days' },
      },
    },
    {
      title: 'Recap: every way to delete',
      badge: 'documented',
      body: ['Here is the whole module in one table. Your own backup keeps whatever it held until the next backup, or until you delete it.'],
      table: {
        head: ['Action', 'Your phone', 'Recipients', 'Server'],
        rows: [
          ['Delete for me', 'removed', 'unchanged', 'nothing'],
          ['Delete for everyone', 'shows “deleted”', 'shows “deleted”*', 'relays revoke'],
          ['Edit (15 min)', 'replaced', 'replaced', 'relays edit'],
          ['Disappearing', 'auto-removed', 'auto-removed', 'nothing'],
          ['View once', '—', 'gone after view', 'blob expires'],
          ['Clear / delete chat', 'removed', 'unchanged', 'nothing'],
          ['Delete account', 'all erased', 'unchanged', 'account removed'],
        ],
      },
      keyIdea: 'Every delete is local unless it sends a message. *If it’s applied.',
      scene: {
        show: base,
        links,
        chips: [bobMsgs],
        metrics: { 'YOUR PHONE': 'you decide', 'BOB’S PHONE': 'he decides', SERVER: 'relays & forgets' },
      },
    },
  ],
}
