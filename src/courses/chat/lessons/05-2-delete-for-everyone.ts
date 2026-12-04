import type { Chip, Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage, stageLinks as L } from './cast'

const TEXT = 'The surprise party is Friday!'
const links: Scene['links'] = [...L.dbs, L.alice, L.bob]
const base = ['alice', 'alice_db', 'edge', 'bob', 'bob_db']
const aCopy: Chip = { id: 'a', at: 'alice_db', text: '7F3 · surprise party…', flow: 'request' }
const bCopy: Chip = { id: 'b', at: 'bob_db', text: '7F3 · surprise party…', flow: 'request' }
const revoke = (at: string, extra: Partial<Chip> = {}): Chip => enc('rv', at, { text: 'revoke 7F3', flow: 'control', ...extra })
const deleted = { text: 'This message was deleted', muted: true }

export const deleteForEveryone: Lesson = {
  id: '5.2',
  title: 'Delete for Everyone',
  summary: 'Recalling a sent message is just another message: a revoke that each phone applies to itself.',
  minutes: 10,
  level: 'Intermediate',
  metrics: ['TIME LEFT', 'REVOKES SENT', 'REVOKES APPLIED'],
  youWillLearn: [
    'Why deleting is a new message, not a server erase',
    'What happens if the recipient is offline or on an old app',
    'Where copies can survive a delete',
  ],
  actors: [
    cast.queue(-1.3, 0.4),
    cast.backup(1.5, 0.4, { sub: 'Bob’s Google Drive / iCloud' }),
    stage.alice,
    stage.aliceDb,
    stage.edge,
    stage.bob,
    stage.bobDb,
    cast.carol(0.1, 6.7),
  ],
  steps: [
    {
      title: 'A mistake',
      badge: 'model',
      body: [
        'Alice meant to message the party group but sent “The surprise party is Friday!” to Bob, the guest of honour. It’s already on his phone: two blue ticks.',
        'The server no longer has a copy. It was deleted on delivery.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        chips: [aCopy, bCopy],
        metrics: { 'TIME LEFT': '2 days', 'REVOKES SENT': '0', 'REVOKES APPLIED': '0' },
      },
    },
    {
      title: 'There’s a time limit',
      badge: 'documented',
      body: [
        'Delete for everyone is only offered for two days after sending. After that, only Delete for me remains.',
        'The limit has changed over the years: it started at seven minutes in 2017. Always check the current Help Center.',
      ],
      keyIdea: 'Delete for everyone has a deadline.',
      scene: {
        show: base,
        links,
        focus: [{ id: 'alice', note: 'Sent 5 min ago: still allowed' }],
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        chips: [aCopy, bCopy],
        metrics: { 'TIME LEFT': '2 days', 'REVOKES SENT': '0', 'REVOKES APPLIED': '0' },
      },
    },
    {
      title: 'Tap Delete for everyone',
      badge: 'documented',
      body: [
        'Alice long-presses the message and picks Delete for everyone.',
        'There is no copy on the server to erase. The only way to remove Bob’s copy is to ask Bob’s phone to do it.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: 'Delete for everyone?', muted: true }, bob: { text: TEXT } },
        chips: [aCopy, bCopy],
        metrics: { 'TIME LEFT': '2 days', 'REVOKES SENT': '0', 'REVOKES APPLIED': '0' },
      },
    },
    {
      title: 'A revoke is a message',
      badge: 'model',
      body: [
        'Alice’s phone creates a small control message, in effect “please delete message 7F3”, and encrypts it like any other message.',
        'The real format isn’t public, but the principle is: deletion travels the same road the original did.',
      ],
      keyIdea: 'Deleting for everyone = sending a revoke.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        chips: [aCopy, bCopy, { ...revoke('alice'), morphFrom: 'delete 7F3, please' }],
        metrics: { 'TIME LEFT': '2 days', 'REVOKES SENT': '0', 'REVOKES APPLIED': '0' },
      },
    },
    {
      title: 'The server routes it like any message',
      badge: 'model',
      body: [
        'The revoke goes up to the server and is routed to Bob. The server can’t read it and has no original to delete, because delivered messages aren’t kept.',
      ],
      scene: {
        show: base,
        links,
        focus: [{ id: 'edge', note: 'No original here to erase' }],
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: { text: TEXT } },
        chips: [aCopy, bCopy, revoke('edge')],
        animate: [{ chip: 'rv', path: ['alice', 'edge'] }],
        metrics: { 'TIME LEFT': '2 days', 'REVOKES SENT': '1', 'REVOKES APPLIED': '0' },
      },
    },
    {
      title: 'Bob’s phone applies it',
      badge: 'documented',
      body: [
        'Bob’s phone removes its copy of message 7F3, and the bubble is replaced with “This message was deleted”. In our model, it does this by decrypting the revoke and finding 7F3 in its own database.',
      ],
      keyIdea: 'The recipient’s phone does the deleting.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: TEXT, ticks: 'read' }, bob: deleted },
        chips: [aCopy, { ...bCopy, flow: 'danger', erased: true }, revoke('bob')],
        animate: [{ chip: 'rv', path: ['edge', 'bob'] }],
        metrics: { 'TIME LEFT': '—', 'REVOKES SENT': '1', 'REVOKES APPLIED': '1' },
      },
    },
    {
      title: 'Alice’s side',
      badge: 'documented',
      body: [
        'Alice’s own copy is removed too, and her chat shows “You deleted this message”. Her linked devices get the same update.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: 'You deleted this message', muted: true }, bob: deleted },
        chips: [{ ...aCopy, flow: 'danger', erased: true }],
        metrics: { 'TIME LEFT': '—', 'REVOKES SENT': '1', 'REVOKES APPLIED': '1' },
      },
    },
    {
      title: 'What if Bob was offline?',
      badge: 'model',
      body: [
        'Rewind: Bob’s phone was off the whole time. The original and the revoke both wait in the offline queue.',
        'When Bob reconnects, his phone receives the message and then the revoke straight after, so he most likely never sees the text, though a notification could briefly flash.',
      ],
      keyIdea: 'Offline recipients get the message and its revoke together.',
      scene: {
        show: [...base, 'offline_q'],
        dim: ['bob', 'bob_db'],
        links: [...L.dbs, L.alice, { from: 'edge', to: 'offline_q', flow: 'request', dashed: true }],
        bubbles: { alice: { text: 'You deleted this message', muted: true } },
        chips: [enc('m', 'offline_q'), revoke('offline_q')],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'offline_q'] }, { chip: 'rv', path: ['alice', 'edge', 'offline_q'] }],
        metrics: { 'TIME LEFT': '—', 'REVOKES SENT': '1', 'REVOKES APPLIED': 'pending' },
      },
    },
    {
      title: 'When the revoke doesn’t land',
      badge: 'documented',
      body: [
        'If Bob’s app is very out of date, or something else goes wrong, his phone may not apply the revoke. The message stays on his phone.',
        'Alice is not told that it failed. “Delete for everyone” is a request, not a guarantee.',
      ],
      keyIdea: 'You can’t force another phone to forget.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: 'You deleted this message', muted: true }, bob: { text: TEXT } },
        chips: [bCopy, revoke('bob', { flow: 'danger', erased: true })],
        animate: [{ chip: 'rv', path: ['alice', 'edge', 'bob'] }],
        focus: [{ id: 'bob', note: 'Old app: revoke ignored' }],
        metrics: { 'TIME LEFT': '—', 'REVOKES SENT': '1', 'REVOKES APPLIED': '0 (failed silently)' },
      },
    },
    {
      title: 'What it can’t undo',
      badge: 'model',
      body: [
        'Even when the revoke works, copies may survive elsewhere: a notification Bob already read, a screenshot, a forward he sent to Carol before the revoke, a reply quoting the text, or Bob’s last cloud backup.',
        'Each of those is a separate copy that the revoke doesn’t point at.',
      ],
      keyIdea: 'A revoke deletes one message, not every copy of its words.',
      scene: {
        show: [...base, 'backup', 'carol'],
        links: [...links!, { from: 'bob', to: 'backup' }, { from: 'edge', to: 'carol', flow: 'request', dashed: true }],
        bubbles: { bob: deleted, carol: { text: 'Forwarded · The surprise…', muted: true } },
        chips: [
          { id: 'k', at: 'backup', text: '7F3 (last night)', flow: 'request' },
          { id: 'c', at: 'carol', text: 'forwarded copy', flow: 'request' },
        ],
        metrics: { 'TIME LEFT': '—', 'REVOKES SENT': '1', 'REVOKES APPLIED': '1' },
      },
    },
    {
      title: 'Groups',
      badge: 'documented',
      body: [
        'In a group, the revoke is delivered to every member’s devices, and each one applies it.',
        'Group admins can also delete other people’s messages for everyone; members then see that it was deleted by an admin.',
      ],
      scene: {
        show: [...base, 'carol'],
        links: [...links!, { from: 'edge', to: 'carol', flow: 'control', dashed: true }],
        bubbles: { alice: { text: 'You deleted this message', muted: true }, bob: deleted, carol: deleted },
        chips: [revoke('bob'), enc('rv2', 'carol', { text: 'revoke 7F3', flow: 'control' })],
        animate: [{ chip: 'rv', path: ['alice', 'edge'] }, [{ chip: 'rv', path: ['edge', 'bob'] }, { chip: 'rv2', path: ['edge', 'carol'] }]],
        metrics: { 'TIME LEFT': '—', 'REVOKES SENT': '1 → 2 members', 'REVOKES APPLIED': '2' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Delete for everyone sends an encrypted revoke within two days of sending. Each recipient’s phone removes its own copy and shows a placeholder. Offline recipients get the revoke when they reconnect.',
        'It can fail silently, and it can’t reach screenshots, forwards, quotes or backups.',
      ],
      keyIdea: 'Delete for everyone is a polite request each phone carries out.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: 'You deleted this message', muted: true }, bob: deleted },
        metrics: { 'TIME LEFT': '—', 'REVOKES SENT': '1', 'REVOKES APPLIED': '1' },
      },
    },
  ],
}
