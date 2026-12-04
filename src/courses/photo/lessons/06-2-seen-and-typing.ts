import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'direct', 'bob', 'graph']
const live: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'control', dashed: true },
  { from: 'ig', to: 'bob', flow: 'control', dashed: true },
  { from: 'ig', to: 'direct' },
]

export const seenAndTyping: Lesson = {
  id: '6.2',
  title: 'Seen and Typing',
  summary: '“Typing…”, “Seen” and “Active now”: tiny live signals, and the settings that turn them off.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['SIGNAL', 'STORED', 'CAN TURN OFF'],
  youWillLearn: [
    'Which signals are fleeting and which are recorded',
    'How read receipts can be turned off',
    'Who sees your activity status',
  ],
  actors: [
    cast.direct(-2.2, 0.2),
    cast.graph(1.6, 0),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.bob(2.8, 3.4),
  ],
  steps: [
    {
      title: '“Typing…”',
      badge: 'model',
      body: [
        'Alice starts typing. Her app sends a tiny signal, “Alice is typing in this chat”, over the open connection, and Bob’s app shows the dots.',
        'There’s no reason to store it: if Bob’s app is closed, the signal is simply dropped. A few seconds later it’s meaningless anyway.',
      ],
      keyIdea: 'Some signals are worth sending but not keeping.',
      scene: {
        show: all,
        dim: ['graph', 'direct'],
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'bob', flow: 'control', dashed: true }],
        chips: [{ id: 't', at: 'bob', text: 'typing…', flow: 'control' }],
        animate: [{ chip: 't', path: ['alice', 'ig', 'bob'] }],
        metrics: { SIGNAL: 'typing', STORED: 'no', 'CAN TURN OFF': '—' },
      },
    },
    {
      title: '“Seen”',
      badge: 'model',
      body: [
        'Bob opens the chat. His app tells the servers how far he has read, and Direct records it with the chat, so Alice sees “Seen” on any of her devices, even later.',
        'Unlike typing, this one is stored: it’s a fact about the conversation.',
      ],
      scene: {
        show: all,
        dim: ['graph'],
        links: [{ from: 'bob', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'direct' }, { from: 'ig', to: 'alice', flow: 'control', dashed: true }],
        chips: [{ id: 's', at: 'alice', text: 'Seen', flow: 'control' }],
        animate: [{ chip: 's', path: ['bob', 'ig', 'direct', 'ig', 'alice'] }],
        focus: [{ id: 'direct', note: 'Read up to here' }],
        metrics: { SIGNAL: 'seen', STORED: 'with the chat', 'CAN TURN OFF': 'see next step' },
      },
    },
    {
      title: 'Turning read receipts off',
      badge: 'documented',
      body: [
        'Instagram lets Bob turn read receipts off for all his chats, or for one chat.',
        'Then Alice doesn’t see “Seen” when Bob reads her messages in the chats where he turned it off.',
      ],
      scene: {
        show: all,
        dim: ['graph'],
        links: [{ from: 'bob', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'direct' }],
        chips: [{ id: 'o', at: 'direct', text: 'receipts off · chat with Alice', flow: 'control' }],
        animate: [{ chip: 'o', path: ['bob', 'ig', 'direct'] }],
        bubbles: { alice: { text: 'No “Seen”', muted: true } },
        metrics: { SIGNAL: 'seen', STORED: 'not shared', 'CAN TURN OFF': 'all chats or one' },
      },
    },
    {
      title: 'Activity status',
      badge: 'documented',
      body: [
        '“Active now” is a different signal: whether someone is using the app. Instagram says your activity status is shared with people you follow and anyone you message.',
        'You can turn it off, but it works both ways: then you can’t see other people’s activity status either.',
      ],
      keyIdea: 'Hide yours, lose theirs.',
      scene: {
        show: all,
        dim: ['direct'],
        links: [...live!, { from: 'ig', to: 'graph', flow: 'control', dashed: true }],
        chips: [{ id: 'a', at: 'bob', text: 'Alice · Active now', flow: 'control' }],
        animate: [{ chip: 'a', path: ['alice', 'ig', 'bob'] }],
        focus: [{ id: 'graph', note: 'Who may see it' }],
        metrics: { SIGNAL: 'activity status', STORED: '—', 'CAN TURN OFF': 'yes, both ways' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Three live signals, three different rules.'],
      table: {
        head: ['Signal', 'Kept?', 'Turn it off'],
        rows: [
          ['Typing', 'not kept, in this model', '—'],
          ['Seen', 'with the chat, in this model', 'for all chats or one'],
          ['Active now', 'shared with follows and chats', 'yes, and you lose others’'],
        ],
      },
      scene: {
        show: all,
        links: [...live!, { from: 'ig', to: 'graph', flow: 'control', dashed: true }],
        metrics: { SIGNAL: 'typing · seen · active', STORED: 'only “seen”', 'CAN TURN OFF': 'seen and active' },
      },
    },
  ],
}
