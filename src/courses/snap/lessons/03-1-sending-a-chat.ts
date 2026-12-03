import type { Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const store = { id: 'chats', kind: 'database' as const, label: 'Chat store', sub: 'until the timer ends', glyph: 'clock' as const, ...at(0, 0.2) }
const all = ['alice', 'snap', 'bob', 'chats']
const wire = [
  { from: 'alice', to: 'snap', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'bob', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'chats', dashed: true },
]

export const sendingAChat: Lesson = {
  id: '3.1',
  title: 'Sending a Chat',
  summary: 'Text, voice notes and stickers, and the four delete settings a conversation can choose from.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['SETTING', 'VIEWED BY', 'DELETED'],
  youWillLearn: [
    'How a chat travels compared with a snap',
    'The four delete settings and which one is the default',
    'Who can change the setting, and who finds out',
  ],
  actors: [store, cast.alice(-2.6, 3.4), cast.snap(0, 3), cast.bob(2.6, 3.4)],
  steps: [
    {
      title: 'Same road, smaller load',
      badge: 'model',
      body: [
        'A Chat is a text message, a voice note or a sticker. It goes through the same servers as a snap, with the same friend check and the same push to wake Bob.',
        'Text is tiny, so it travels in the message itself. A voice note is media, so it takes the side road to storage, like a photo.',
      ],
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'm', at: 'bob', text: 'Chat: back at 6?', flow: 'request' }],
        animate: [{ chip: 'm', path: ['alice', 'snap', 'bob'] }],
        bubbles: { bob: { text: 'Alice: back at 6?' } },
        metrics: { SETTING: '24 h after viewing', 'VIEWED BY': 'nobody yet', DELETED: '—' },
      },
    },
    {
      title: 'Bob views it',
      badge: 'documented',
      body: [
        'Bob opens the chat and reads the message. His app sends a receipt, and Alice’s icon changes to show it was viewed.',
        'From this moment the conversation’s delete setting decides when the message goes.',
      ],
      scene: {
        show: all,
        links: [...wire, { from: 'snap', to: 'alice', flow: 'response', dashed: true }],
        chips: [{ id: 'r', at: 'alice', text: 'viewed', flow: 'response' }],
        animate: [{ chip: 'r', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: 'Bob · Viewed' } },
        metrics: { SETTING: '24 h after viewing', 'VIEWED BY': 'everyone', DELETED: '—' },
      },
    },
    {
      title: 'The default: 24 hours after viewing',
      badge: 'documented',
      body: [
        'By default, a chat is deleted 24 hours after everyone in the conversation has viewed it, or 31 days after it was sent if not everyone views it.',
        'So Alice and Bob can scroll back through today’s messages, but tomorrow they are gone from the chat and from Snap’s servers.',
      ],
      keyIdea: 'By default a chat lives for a day after it is read.',
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'c', at: 'chats', text: 'back at 6? · 24 h', flow: 'request' }],
        focus: [{ id: 'chats', note: 'Timer started when everyone viewed' }],
        metrics: { SETTING: '24 h after viewing', 'VIEWED BY': 'everyone', DELETED: 'in 24 h' },
      },
    },
    {
      title: 'After viewing',
      badge: 'documented',
      body: [
        'The shortest setting deletes a chat once it has been viewed, the closest a chat gets to a snap.',
        'Messages vanish as soon as everyone has seen them, so there is little to scroll back through.',
      ],
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'c', at: 'chats', text: 'back at 6?', flow: 'danger', erased: true }],
        metrics: { SETTING: 'after viewing', 'VIEWED BY': 'everyone', DELETED: 'yes' },
      },
    },
    {
      title: '7 days, or never',
      badge: 'documented',
      body: [
        'Snap’s support page lists two longer settings: 7 days after viewing, and Never, which keeps the messages until someone deletes them. Never was added in 2024.',
        'Never turns the chat into an ordinary message history, kept on Snap’s servers. Deleting by default is a setting, not a law of nature.',
      ],
      table: {
        head: ['Setting', 'Deleted'],
        rows: [
          ['After viewing', 'once everyone has viewed'],
          ['24 hours after viewing', 'a day after everyone viewed (default)'],
          ['7 days after viewing', 'a week after everyone viewed'],
          ['Never', 'when someone deletes it'],
        ],
      },
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'c', at: 'chats', text: 'back at 6? · kept', flow: 'request' }],
        focus: [{ id: 'chats', note: 'Kept until deleted' }],
        metrics: { SETTING: 'never', 'VIEWED BY': 'everyone', DELETED: 'only by hand' },
      },
    },
    {
      title: 'Anyone can change it',
      badge: 'documented',
      body: [
        'The setting belongs to the conversation, not to one person. Anyone in the chat can change it, and a notice appears in the chat so everyone sees the new choice.',
        'Under the hood that notice is one more small control message, sent to every member.',
      ],
      keyIdea: 'One setting per chat, and changes are announced.',
      scene: {
        show: all,
        links: [
          { from: 'bob', to: 'snap', flow: 'control', dashed: true },
          { from: 'snap', to: 'alice', flow: 'control', dashed: true },
          { from: 'snap', to: 'chats', flow: 'control', dashed: true },
        ],
        chips: [
          { id: 'n', at: 'alice', text: 'setting: 7 days', flow: 'control' },
          { id: 's', at: 'chats', text: 'setting: 7 days', flow: 'control' },
        ],
        animate: [[{ chip: 'n', path: ['bob', 'snap', 'alice'] }, { chip: 's', path: ['bob', 'snap', 'chats'] }]],
        bubbles: { alice: { text: 'Bob set chats to delete 7 days after viewing' } },
        metrics: { SETTING: '7 days after viewing', 'VIEWED BY': '—', DELETED: '—' },
      },
    },
    {
      title: 'Recap: one chat, four timers',
      badge: 'model',
      body: [
        'A chat travels like a snap but lighter. When it is deleted depends on the conversation’s setting: after viewing, 24 hours (the default), 7 days, or never.',
        'The timers start only once everyone has viewed. The next lesson shows how to keep a single message, whatever the timer says.',
      ],
      keyIdea: 'Same message, four possible lifetimes.',
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'c', at: 'chats', text: 'after · 24 h · 7 d · never', flow: 'request' }],
        metrics: { SETTING: 'one of four', 'VIEWED BY': 'everyone', DELETED: 'per setting' },
      },
    },
  ],
}
