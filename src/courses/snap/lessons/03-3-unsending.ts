import type { Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const store = { id: 'chats', kind: 'database' as const, label: 'Chat store', sub: 'until the timer ends', glyph: 'clock' as const, ...at(0, 0.2) }
const all = ['alice', 'snap', 'bob', 'chats', 'outside']
const wire = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
  { from: 'snap', to: 'chats', dashed: true },
]
const del = [
  { from: 'alice', to: 'snap', flow: 'danger' as const, dashed: true },
  { from: 'snap', to: 'bob', flow: 'danger' as const, dashed: true },
  { from: 'snap', to: 'chats', flow: 'danger' as const, dashed: true },
]

export const unsending: Lesson = {
  id: '3.3',
  title: 'Unsending a Chat',
  summary: 'Deleting a message you sent: what it removes, what it announces, and what it can’t reach.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['ON ALICE’S PHONE', 'ON BOB’S PHONE', 'ON THE SERVER'],
  youWillLearn: [
    'How a delete request reaches the other phone',
    'What the other person sees afterwards',
    'Which copies deleting can’t remove',
  ],
  actors: [store, cast.alice(-2.6, 3.4), cast.snap(0, 3), cast.bob(2.6, 3.4), cast.outside(2.6, 6.8)],
  steps: [
    {
      title: 'Alice changes her mind',
      badge: 'documented',
      body: [
        'Alice sent Bob a message she regrets. She presses and holds it and chooses Delete.',
        'Snap lets you delete any message you sent, even one Bob has already viewed or saved.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: wire,
        chips: [{ id: 'm', at: 'chats', text: 'Chat #60', flow: 'request' }],
        bubbles: { alice: { text: 'Delete this chat?' }, bob: { text: 'Alice: (message #60)' } },
        metrics: { 'ON ALICE’S PHONE': 'yes', 'ON BOB’S PHONE': 'yes', 'ON THE SERVER': 'yes' },
      },
    },
    {
      title: 'A delete request travels',
      badge: 'model',
      body: [
        'Deleting is itself a message. Alice’s phone sends a small request, “delete #60”, through the servers.',
        'The server removes its own copy and forwards the request to Bob’s phone, like any other message. If Bob is offline, it waits for him.',
      ],
      keyIdea: 'To delete everywhere, you send a message everywhere.',
      scene: {
        show: all,
        dim: ['outside'],
        links: del,
        chips: [
          { id: 'd', at: 'bob', text: 'delete #60', flow: 'danger' },
          { id: 'm', at: 'chats', text: 'Chat #60', flow: 'danger', erased: true },
        ],
        animate: [{ chip: 'd', path: ['alice', 'snap', 'bob'] }],
        metrics: { 'ON ALICE’S PHONE': 'removed', 'ON BOB’S PHONE': 'arriving…', 'ON THE SERVER': 'removed' },
      },
    },
    {
      title: 'Bob sees that something was deleted',
      badge: 'documented',
      body: [
        'Bob’s app removes the message. It doesn’t vanish silently: Snap says your friends can see that a message was deleted.',
        'Snap also warns that deletion may not reach a phone with a poor connection or an old version of the app.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: del,
        bubbles: { alice: { text: 'You deleted a chat', muted: true }, bob: { text: 'Alice deleted a chat', muted: true } },
        metrics: { 'ON ALICE’S PHONE': 'removed', 'ON BOB’S PHONE': 'removed', 'ON THE SERVER': 'removed' },
      },
    },
    {
      title: 'What it can’t take back',
      badge: 'model',
      body: [
        'If Bob already read the message, he remembers it. If he took a screenshot, that picture is in his gallery, outside the app.',
        'The delete request reaches the copies inside Snap. It can’t reach a screenshot, a photo of the screen, or someone’s memory.',
      ],
      keyIdea: 'Unsend removes the message, not the fact it was seen.',
      scene: {
        show: all,
        links: [...wire, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 's', at: 'outside', text: 'screenshot of #60', flow: 'danger' }],
        focus: [{ id: 'outside', note: 'The delete request can’t reach this' }],
        metrics: { 'ON ALICE’S PHONE': 'removed', 'ON BOB’S PHONE': 'removed (but screenshotted)', 'ON THE SERVER': 'removed' },
      },
    },
    {
      title: 'Snaps can be unsent too',
      badge: 'documented',
      body: [
        'The same works for snaps. Alice can delete a snap she sent once it shows as Delivered or Opened, including one Bob saved in the chat.',
        'A snap Bob hasn’t opened yet then never reaches his screen. One he already opened is removed from the chat.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: del,
        chips: [{ id: 'd', at: 'bob', text: 'delete snap', flow: 'danger' }],
        animate: [{ chip: 'd', path: ['alice', 'snap', 'bob'] }],
        bubbles: { bob: { text: 'Alice deleted a Snap', muted: true } },
        metrics: { 'ON ALICE’S PHONE': 'removed', 'ON BOB’S PHONE': 'removed', 'ON THE SERVER': 'removed' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Unsending sends a delete request through the servers to every phone in the chat. The message goes, and everyone sees that it was deleted.',
        'It works on copies inside the app only. The chat course compares this with another app’s Delete for everyone in its lesson 5.2.',
      ],
      keyIdea: 'Deletion is a message too.',
      scene: {
        show: all,
        links: [...del, { from: 'bob', to: 'outside', dashed: true }],
        bubbles: { bob: { text: 'Alice deleted a chat', muted: true } },
        metrics: { 'ON ALICE’S PHONE': 'removed', 'ON BOB’S PHONE': 'removed', 'ON THE SERVER': 'removed' },
      },
    },
  ],
}
