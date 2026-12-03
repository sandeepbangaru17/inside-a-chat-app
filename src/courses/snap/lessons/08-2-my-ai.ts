import type { Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const store = { id: 'aistore', kind: 'database' as const, label: 'My AI history', sub: 'until you delete it', glyph: 'clock' as const, ...at(2.4, 0.6) }
const all = ['alice', 'snap', 'ai', 'aistore', 'bob']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', flow: 'request', dashed: true },
  { from: 'snap', to: 'ai', flow: 'request', dashed: true },
  { from: 'ai', to: 'aistore' },
]

export const myAI: Lesson = {
  id: '8.2',
  title: 'My AI',
  summary: 'A chatbot in your chat list, with very different rules from your chats with friends.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['CHATTING WITH', 'KEPT', 'USED FOR'],
  youWillLearn: [
    'How a chat with My AI differs from one with a friend',
    'How long My AI conversations are kept',
    'What Snap uses them for',
  ],
  actors: [cast.alice(-3, 3.2), cast.snap(-0.6, 2.6), cast.ai(1.8, 4.6), store, cast.bob(-1.6, 6.8, { label: "Bob's phone" })],
  steps: [
    {
      title: 'A chatbot in your chat list',
      badge: 'documented',
      body: [
        'My AI is Snap’s chatbot. It sits in the chat list like a friend, and Alice can ask it questions, get recommendations or just chat.',
        'Her messages go to Snap’s servers, where an AI model writes a reply.',
      ],
      scene: {
        show: all,
        dim: ['bob'],
        links: base,
        chips: [
          { id: 'q', at: 'ai', text: 'ideas for a birthday?', flow: 'request' },
          { id: 'a', at: 'alice', text: 'reply', flow: 'response' },
        ],
        animate: [{ chip: 'q', path: ['alice', 'snap', 'ai'] }, { chip: 'a', path: ['ai', 'snap', 'alice'] }],
        metrics: { 'CHATTING WITH': 'My AI', KEPT: '—', 'USED FOR': 'a reply' },
      },
    },
    {
      title: 'Not deleted by default',
      badge: 'documented',
      body: [
        'Chats with friends are deleted by default once viewed. Chats with My AI aren’t: Snap says everything shared with My AI is stored until you delete it.',
        'Same screen, opposite rule.',
      ],
      keyIdea: 'Looks like a chat, kept like a record.',
      scene: {
        show: all,
        links: [...base!, { from: 'snap', to: 'bob', dashed: true }],
        chips: [
          { id: 'k', at: 'aistore', text: 'every message', flow: 'request' },
          { id: 'f', at: 'bob', text: 'chat · deleted after viewing', flow: 'danger', erased: true },
        ],
        focus: [{ id: 'aistore', note: 'Kept until deleted' }],
        metrics: { 'CHATTING WITH': 'My AI vs Bob', KEPT: 'until deleted vs by default', 'USED FOR': '—' },
      },
    },
    {
      title: 'Used to improve Snap’s products',
      badge: 'documented',
      body: [
        'Snap says messages with My AI may be used to improve its products and to personalise your experience, including ads.',
        'When writing a reply, My AI only uses content from the previous 24 hours, but the stored history goes back further.',
      ],
      scene: {
        show: all,
        dim: ['bob'],
        links: base,
        chips: [{ id: 'k', at: 'aistore', text: 'history', flow: 'request' }],
        focus: [{ id: 'ai', note: 'Replies use the last 24 h' }],
        metrics: { 'CHATTING WITH': 'My AI', KEPT: 'until deleted', 'USED FOR': 'products, incl. ads' },
      },
    },
    {
      title: 'Deleting it',
      badge: 'documented',
      body: [
        'Because nothing disappears on its own, deleting is Alice’s job: Settings has a Delete My AI Data option. Snap says removing it from its servers can take up to 30 days.',
        'Snap’s own advice: don’t share confidential or sensitive information with My AI.',
      ],
      scene: {
        show: all,
        dim: ['bob'],
        links: base,
        chips: [{ id: 'k', at: 'aistore', text: 'history', flow: 'danger', erased: true }],
        bubbles: { alice: { text: 'Clear My AI data' } },
        metrics: { 'CHATTING WITH': 'My AI', KEPT: 'until now', 'USED FOR': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'My AI looks like any other chat, but its rules are the opposite: stored until you delete it, and used to improve Snap’s products and personalise ads.',
        'Check what kind of conversation you are in before deciding what to share.',
      ],
      keyIdea: 'Not every chat in the app disappears.',
      scene: {
        show: all,
        links: [...base!, { from: 'snap', to: 'bob', dashed: true }],
        metrics: { 'CHATTING WITH': 'My AI', KEPT: 'until you delete it', 'USED FOR': 'products, incl. ads' },
      },
    },
  ],
}
