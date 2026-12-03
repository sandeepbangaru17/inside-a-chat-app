import type { Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const store = { id: 'chats', kind: 'database' as const, label: 'Chat store', sub: 'until the timer ends', glyph: 'clock' as const, ...at(0, 0.2) }
const all = ['alice', 'snap', 'bob', 'chats', 'media']
const wire = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
  { from: 'snap', to: 'chats', dashed: true },
]
const saveLinks = [
  { from: 'bob', to: 'snap', flow: 'control' as const, dashed: true },
  { from: 'snap', to: 'alice', flow: 'control' as const, dashed: true },
  { from: 'snap', to: 'chats', flow: 'control' as const, dashed: true },
]

export const saving: Lesson = {
  id: '3.2',
  title: 'Saving in Chat',
  summary: 'One tap takes a message out of the delete timer, and everyone in the chat can see it.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['MESSAGE', 'SAVED BY', 'DELETED'],
  youWillLearn: [
    'How saving a message overrides the delete setting',
    'Who can see that something was saved',
    'How to undo a save, and what the sender can still delete',
  ],
  actors: [store, cast.media(2.4, 0.4), cast.alice(-2.6, 3.4), cast.snap(0, 3), cast.bob(2.6, 3.4)],
  steps: [
    {
      title: 'Bob saves a message',
      badge: 'documented',
      body: [
        'Alice sent Bob the address for Saturday. He wants to keep it, so he taps the message in the chat to save it.',
        'His app sends a small control message: “Bob saved message #52”.',
      ],
      scene: {
        show: all,
        dim: ['media'],
        links: saveLinks,
        chips: [{ id: 's', at: 'chats', text: 'save #52', flow: 'control' }],
        animate: [{ chip: 's', path: ['bob', 'snap', 'chats'] }],
        bubbles: { bob: { text: '12 Elm St, 7pm · Saved' } },
        metrics: { MESSAGE: '12 Elm St, 7pm', 'SAVED BY': 'Bob', DELETED: '—' },
      },
    },
    {
      title: 'Everyone sees it',
      badge: 'documented',
      body: [
        'A save isn’t private. The message gets a grey background in the chat for everyone in it, so Alice can see that Bob kept it.',
        'The same control message that updates the server is forwarded to Alice’s phone.',
      ],
      keyIdea: 'A save is visible to the whole chat.',
      scene: {
        show: all,
        dim: ['media'],
        links: saveLinks,
        chips: [{ id: 'n', at: 'alice', text: 'Bob saved #52', flow: 'control' }],
        animate: [{ chip: 'n', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: '12 Elm St, 7pm · Saved' }, bob: { text: '12 Elm St, 7pm · Saved' } },
        metrics: { MESSAGE: '12 Elm St, 7pm', 'SAVED BY': 'Bob', DELETED: '—' },
      },
    },
    {
      title: 'The timer skips it',
      badge: 'documented',
      body: [
        'When the chat’s delete timer runs out, the other messages go. The saved one stays, on both phones and on Snap’s servers.',
        'Saving keeps a message for as long as it stays saved, whatever the chat’s setting.',
      ],
      keyIdea: 'Saved beats the timer.',
      scene: {
        show: all,
        dim: ['media'],
        links: wire,
        chips: [
          { id: 'x', at: 'chats', text: 'see you then', flow: 'danger', erased: true },
          { id: 'k', at: 'chats', text: '#52 · saved', flow: 'control' },
        ],
        focus: [{ id: 'chats', note: 'Kept while saved' }],
        metrics: { MESSAGE: '12 Elm St, 7pm', 'SAVED BY': 'Bob', DELETED: 'others, not #52' },
      },
    },
    {
      title: 'Unsaving',
      badge: 'documented',
      body: [
        'After Saturday, Bob doesn’t need the address any more. He taps it again, or presses and holds, to unsave it.',
        'Once nobody has it saved, the message is back under the chat’s normal delete setting.',
      ],
      scene: {
        show: all,
        dim: ['media'],
        links: saveLinks,
        chips: [{ id: 'u', at: 'chats', text: 'unsave #52', flow: 'control' }],
        animate: [{ chip: 'u', path: ['bob', 'snap', 'chats'] }],
        bubbles: { bob: { text: '12 Elm St, 7pm' } },
        metrics: { MESSAGE: '12 Elm St, 7pm', 'SAVED BY': 'nobody', DELETED: 'per setting' },
      },
    },
    {
      title: 'Snaps, and the sender’s last word',
      badge: 'documented',
      body: [
        'Snaps can be saved in a chat too. Then the photo or video is kept along with it, in Snap’s media storage, instead of being deleted after viewing.',
        'One rule protects the sender: you can always delete a message you sent, including a snap that someone saved in the chat. Lesson 3.3 shows how.',
      ],
      keyIdea: 'Saving is the recipient’s choice; deleting is the sender’s.',
      scene: {
        show: all,
        links: [...wire, { from: 'snap', to: 'media', flow: 'media', dashed: true }],
        chips: [{ id: 'p', at: 'media', text: 'snap · saved in chat', flow: 'media' }],
        focus: [{ id: 'media', note: 'Kept while saved' }],
        metrics: { MESSAGE: 'a snap', 'SAVED BY': 'Bob', DELETED: 'not while saved' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Saving sends a small control message that marks a message as kept, on the server and on every phone in the chat. Everyone can see it.',
        'Saved messages ignore the delete timer until they are unsaved, and the sender can still delete what they sent.',
      ],
      keyIdea: 'A save is a visible exception to the timer.',
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'k', at: 'chats', text: '#52 · saved', flow: 'control' }],
        bubbles: { alice: { text: '12 Elm St, 7pm · Saved' }, bob: { text: '12 Elm St, 7pm · Saved' } },
        metrics: { MESSAGE: 'any', 'SAVED BY': 'anyone in the chat', DELETED: 'when unsaved' },
      },
    },
  ],
}
