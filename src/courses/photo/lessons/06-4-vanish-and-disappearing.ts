import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'direct', 'bob', 'outside']
const chat: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'direct' },
  { from: 'ig', to: 'bob', flow: 'response', dashed: true },
]

export const vanishAndDisappearing: Lesson = {
  id: '6.4',
  title: 'Vanish Mode and Disappearing Messages',
  summary: 'Two ways to make messages go away on their own, what triggers each, and what they still can’t prevent.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['MODE', 'DISAPPEARS', 'SCREENSHOT'],
  youWillLearn: [
    'What makes vanish-mode messages disappear',
    'What Instagram does when someone screenshots a disappearing message',
    'What no app setting can stop',
  ],
  actors: [
    cast.direct(-0.4, -0.2),
    cast.alice(-3, 3.4),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.4),
    cast.outside(1.2, 6.8),
  ],
  steps: [
    {
      title: 'Two different features',
      badge: 'documented',
      body: [
        'Instagram has vanish mode, where messages disappear when someone leaves the chat, and disappearing messages, a separate option with its own timing.',
        'Both are ways of telling Direct: don’t keep this in the chat history.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: chat,
        focus: [{ id: 'direct', note: 'Don’t keep these' }],
        metrics: { MODE: 'vanish or disappearing', DISAPPEARS: 'depends', SCREENSHOT: '—' },
      },
    },
    {
      title: 'Turning on vanish mode',
      badge: 'documented',
      body: [
        'Alice turns on vanish mode in her chat with Bob. Instagram says vanish mode only works in a chat with another Instagram account, and may be unavailable in Japan and in European countries.',
        'The chat now carries a flag, and messages sent while it’s on are marked as vanishing.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: chat,
        chips: [{ id: 'v', at: 'direct', text: 'vanish mode: on', flow: 'control' }],
        animate: [{ chip: 'v', path: ['alice', 'ig', 'direct'] }],
        metrics: { MODE: 'vanish', DISAPPEARS: 'when someone leaves', SCREENSHOT: '—' },
      },
    },
    {
      title: 'Someone leaves the chat',
      badge: 'documented',
      body: [
        'Instagram says content sent in vanish mode disappears when someone leaves the chat or turns vanish mode off.',
        'So it lasts as long as both people stay in the conversation. In this model, once that ends, Direct drops the vanishing messages from the history.',
      ],
      keyIdea: 'Vanish mode lasts as long as the conversation.',
      scene: {
        show: all,
        dim: ['outside', 'alice'],
        links: [{ from: 'bob', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'direct' }],
        chips: [{ id: 'x', at: 'direct', text: 'vanishing messages', flow: 'danger', erased: true }],
        bubbles: { bob: { text: 'Left the chat', muted: true } },
        metrics: { MODE: 'vanish', DISAPPEARS: 'now', SCREENSHOT: '—' },
      },
    },
    {
      title: 'Screenshots are reported',
      badge: 'documented',
      body: [
        'Bob screenshots the chat during vanish mode. Instagram says Alice gets a notification if it detects a screenshot.',
        'Note the words “if we detect”: a notice tells Alice it happened, but the screenshot itself is already on Bob’s phone.',
      ],
      scene: {
        show: all,
        dim: ['direct'],
        links: [{ from: 'bob', to: 'outside', flow: 'danger', dashed: true }, { from: 'bob', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'alice', flow: 'control', dashed: true }],
        chips: [
          { id: 's', at: 'outside', text: 'screenshot', flow: 'danger' },
          { id: 'n', at: 'alice', text: 'Bob took a screenshot', flow: 'control' },
        ],
        animate: [{ chip: 's', path: ['bob', 'outside'] }, { chip: 'n', path: ['bob', 'ig', 'alice'] }],
        metrics: { MODE: 'vanish', DISAPPEARS: '—', SCREENSHOT: 'notified, if detected' },
      },
    },
    {
      title: 'Disappearing messages: notified, not blocked',
      badge: 'documented',
      body: [
        'For disappearing messages, Instagram says you get a notification if it detects a screenshot, and you can only forward or save disappearing messages you sent.',
        'Instagram also says someone can photograph a disappearing message with another camera or device before it disappears.',
      ],
      keyIdea: 'A notice tells you it happened; it can’t undo the copy.',
      scene: {
        show: all,
        dim: ['direct'],
        links: [...chat!, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 'b', at: 'bob', text: 'screenshot, Alice notified', flow: 'danger' }],
        focus: [{ id: 'outside', note: 'A second camera still works' }],
        metrics: { MODE: 'disappearing', DISAPPEARS: 'on its timer', SCREENSHOT: 'notified, if detected' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Both features keep messages out of the long-term chat history, in different ways.'],
      table: {
        head: ['', 'Vanish mode', 'Disappearing messages'],
        rows: [
          ['Disappears', 'when someone leaves or turns it off', 'on its own timing'],
          ['Screenshots', 'sender notified, if detected', 'sender notified, if detected'],
          ['Copy, save, forward', 'not allowed', 'only ones you sent'],
          ['Another camera', 'can’t be stopped', 'can’t be stopped'],
        ],
      },
      scene: {
        show: all,
        links: [...chat!, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        metrics: { MODE: 'vanish or disappearing', DISAPPEARS: 'by rule', SCREENSHOT: 'notified, if detected' },
      },
    },
  ],
}
