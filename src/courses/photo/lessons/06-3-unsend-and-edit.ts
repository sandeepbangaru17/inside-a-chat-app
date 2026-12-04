import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'direct', 'push', 'bob', 'outside']
const base: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'control', dashed: true },
  { from: 'ig', to: 'direct' },
]

export const unsendAndEdit: Lesson = {
  id: '6.3',
  title: 'Unsend and Edit',
  summary: 'Changing a message after sending it: the limits Instagram sets, and the copies a change can’t reach.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['IN THE CHAT', 'BOB MAY HAVE SEEN', 'LIMIT'],
  youWillLearn: [
    'How long you can edit a message, and how often',
    'What unsend removes',
    'Why neither can undo what was already seen',
  ],
  actors: [
    cast.direct(-2.2, 0.2),
    cast.push(1.6, 0),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.bob(2.8, 3.4),
    cast.outside(0.6, 6.8),
  ],
  steps: [
    {
      title: 'Editing a message',
      badge: 'documented',
      body: [
        'Alice spots a typo. Instagram gives her up to 15 minutes after sending to edit a message, and each message can be edited up to five times.',
        'Direct replaces the text in the chat history and marks it: “Edited” appears above the message.',
      ],
      scene: {
        show: all,
        dim: ['push', 'outside'],
        links: [...base!, { from: 'ig', to: 'bob', flow: 'control', dashed: true }],
        chips: [{ id: 'e', at: 'direct', text: 'Lunch at 1? · Edited', flow: 'control' }],
        animate: [{ chip: 'e', path: ['alice', 'ig', 'direct'] }],
        metrics: { 'IN THE CHAT': 'new text', 'BOB MAY HAVE SEEN': '—', LIMIT: '15 min · 5 edits' },
      },
    },
    {
      title: 'The old version may have been read',
      badge: 'documented',
      body: [
        'Instagram warns that others may already have read the message, in the chat or in a notification, before it was edited.',
        'A notification is a separate copy: the text went to Bob’s phone through the push service, and the edit doesn’t follow it there.',
      ],
      keyIdea: 'An edit changes the chat, not what was already shown.',
      scene: {
        show: all,
        dim: ['outside'],
        links: [{ from: 'ig', to: 'push', dashed: true }, { from: 'push', to: 'bob', dashed: true }],
        chips: [{ id: 'n', at: 'bob', text: 'Lunch at 12?', flow: 'response' }],
        animate: [{ chip: 'n', path: ['ig', 'push', 'bob'] }],
        focus: [{ id: 'bob', note: 'Saw the first version' }],
        metrics: { 'IN THE CHAT': 'new text', 'BOB MAY HAVE SEEN': 'old text', LIMIT: '—' },
      },
    },
    {
      title: 'Unsending',
      badge: 'documented',
      body: [
        'Alice unsends a different message. Instagram says it will no longer be visible to the people in the chat.',
        'In this model Direct removes it from the chat history, and every device that loads the chat stops showing it.',
      ],
      scene: {
        show: all,
        dim: ['push', 'outside'],
        links: [...base!, { from: 'ig', to: 'bob', flow: 'control', dashed: true }],
        chips: [{ id: 'u', at: 'direct', text: 'message', flow: 'danger', erased: true }],
        animate: [{ chip: 'u', path: ['alice', 'ig', 'direct'] }],
        metrics: { 'IN THE CHAT': 'gone', 'BOB MAY HAVE SEEN': '?', LIMIT: '—' },
      },
    },
    {
      title: 'What unsend can’t reach',
      badge: 'documented',
      body: [
        'Instagram adds that the people you sent it to may already have seen your message.',
        'If Bob read it, he remembers it. If he screenshotted it, that image is on his phone, outside Instagram. Unsend removes the message from the chat; it can’t remove it from everywhere it went.',
      ],
      keyIdea: 'Unsend is not unsee.',
      scene: {
        show: all,
        dim: ['push', 'direct'],
        links: [{ from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 's', at: 'outside', text: 'screenshot', flow: 'danger' }],
        animate: [{ chip: 's', path: ['bob', 'outside'] }],
        focus: [{ id: 'outside', note: 'Out of Instagram’s reach' }],
        metrics: { 'IN THE CHAT': 'gone', 'BOB MAY HAVE SEEN': 'yes', LIMIT: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Edit within 15 minutes, up to five times, and the chat shows “Edited”. Unsend removes a message from the chat. Neither reaches what was already read, shown in a notification, or copied outside the app.',
      ],
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'push', dashed: true }, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        metrics: { 'IN THE CHAT': 'edited or gone', 'BOB MAY HAVE SEEN': 'maybe', LIMIT: '15 min · 5 edits' },
      },
    },
  ],
}
