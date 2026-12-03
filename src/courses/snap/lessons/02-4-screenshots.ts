import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'bob', 'outside', 'carol']
const wire = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
]

export const screenshots: Lesson = {
  id: '2.4',
  title: 'Screenshots and Screen Recordings',
  summary: 'The app can tell the sender about a screenshot it notices. It can’t stop or undo one.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['SNAP ON SERVER', 'COPIES OUTSIDE', 'ALICE TOLD?'],
  youWillLearn: [
    'How the sender finds out about a screenshot',
    'Why a screenshot is beyond the app’s reach',
    'Which copies the app can’t even see',
  ],
  actors: [
    cast.alice(-2.6, 3.4),
    cast.snap(0, 3),
    cast.bob(2.6, 3.4),
    cast.outside(2.6, 7.2),
    cast.carol(-0.4, 7.2, { label: 'Another phone', sub: 'filming Bob’s screen' }),
  ],
  steps: [
    {
      title: 'Bob takes a screenshot',
      badge: 'model',
      body: [
        'Bob is viewing Alice’s snap and presses the buttons for a screenshot. His phone’s operating system, not the app, saves the picture to his photo gallery.',
        'At this moment the snap exists in two places on Bob’s phone: inside the app, and as an ordinary image in his gallery.',
      ],
      scene: {
        show: all,
        dim: ['carol'],
        links: [...wire, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 'shot', at: 'outside', text: 'screenshot.png', flow: 'danger' }],
        animate: [{ chip: 'shot', path: ['bob', 'outside'] }],
        bubbles: { bob: { text: 'Viewing Alice’s snap' } },
        metrics: { 'SNAP ON SERVER': 'until opened by all', 'COPIES OUTSIDE': '1', 'ALICE TOLD?': 'not yet' },
      },
    },
    {
      title: 'The app tells Alice',
      badge: 'documented',
      body: [
        'Bob’s app notices the screenshot and sends a small control message through the servers. Alice sees a screenshot icon next to the snap in her chat with Bob.',
        'Screenshots of chats are flagged the same way. Sending the notice is the app’s job; the picture itself never goes anywhere.',
      ],
      keyIdea: 'A screenshot notice is just another tiny message.',
      scene: {
        show: all,
        dim: ['carol'],
        links: [
          { from: 'alice', to: 'snap', flow: 'control', dashed: true },
          { from: 'snap', to: 'bob', flow: 'control', dashed: true },
          { from: 'bob', to: 'outside', dashed: true },
        ],
        chips: [
          { id: 'shot', at: 'outside', text: 'screenshot.png', flow: 'danger' },
          { id: 'note', at: 'alice', text: 'Bob took a screenshot', flow: 'control' },
        ],
        animate: [{ chip: 'note', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: 'Bob took a screenshot!' } },
        metrics: { 'SNAP ON SERVER': 'until opened by all', 'COPIES OUTSIDE': '1', 'ALICE TOLD?': 'yes' },
      },
    },
    {
      title: 'The screenshot is outside the app',
      badge: 'model',
      body: [
        'The server copy will still be deleted on schedule, and the snap still disappears inside the app. But the screenshot is a normal file in Bob’s gallery.',
        'He can keep it, share it or back it up to another cloud. No timer in the app reaches it.',
      ],
      keyIdea: 'Deletion is on the server and in the app, not in the gallery.',
      scene: {
        show: all,
        dim: ['carol'],
        links: [...wire, { from: 'bob', to: 'outside', dashed: true }],
        chips: [{ id: 'shot', at: 'outside', text: 'screenshot.png', flow: 'danger' }],
        focus: [{ id: 'outside', note: 'Kept as long as Bob wants' }],
        metrics: { 'SNAP ON SERVER': 'deleted on schedule', 'COPIES OUTSIDE': '1', 'ALICE TOLD?': 'yes' },
      },
    },
    {
      title: 'What the app can’t see',
      badge: 'documented',
      body: [
        'Snap says it plainly: people can always screenshot what they see, save it, or copy it outside the app. And nothing stops someone photographing the screen with a second camera.',
        'An app can only report what it can observe on its own phone. If Bob points another phone’s camera at his screen, his app has no way of knowing, so a copy can exist without Alice being told.',
      ],
      scene: {
        show: all,
        links: [...wire, { from: 'bob', to: 'outside', dashed: true }, { from: 'carol', to: 'outside', flow: 'danger', dashed: true }],
        chips: [
          { id: 'shot', at: 'outside', text: 'screenshot.png', flow: 'danger' },
          { id: 'cam', at: 'outside', text: 'photo of the screen', flow: 'danger' },
        ],
        animate: [{ chip: 'cam', path: ['carol', 'outside'] }],
        focus: [{ id: 'carol', note: 'Bob’s app can’t see this' }],
        metrics: { 'SNAP ON SERVER': 'deleted on schedule', 'COPIES OUTSIDE': '2', 'ALICE TOLD?': 'about 1 of 2' },
      },
    },
    {
      title: 'A courtesy, not protection',
      badge: 'model',
      body: [
        'So the screenshot notice is a social signal: it tells Alice that Bob kept a copy, when the app can tell. It doesn’t stop the copy or let Alice take it back.',
        'The safe rule for any disappearing message: only send what you’d be fine with someone keeping.',
      ],
      keyIdea: 'Send as if it could be kept.',
      scene: {
        show: all,
        links: [...wire, { from: 'bob', to: 'outside', dashed: true }, { from: 'carol', to: 'outside', dashed: true }],
        chips: [
          { id: 'shot', at: 'outside', text: 'screenshot.png', flow: 'danger' },
          { id: 'cam', at: 'outside', text: 'photo of the screen', flow: 'danger' },
        ],
        bubbles: { alice: { text: 'Bob took a screenshot!' } },
        metrics: { 'SNAP ON SERVER': 'deleted', 'COPIES OUTSIDE': '2', 'ALICE TOLD?': 'about 1 of 2' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A screenshot is saved by the phone, not the app. The app reports the ones it notices with a small control message, and can’t delete any of them.',
        'Copies made another way, like a second camera, can happen with no notice at all.',
      ],
      keyIdea: 'The app can only report what it can detect.',
      scene: {
        show: all,
        links: [...wire, { from: 'bob', to: 'outside', dashed: true }, { from: 'carol', to: 'outside', dashed: true }],
        chips: [
          { id: 'shot', at: 'outside', text: 'screenshot.png', flow: 'danger' },
          { id: 'cam', at: 'outside', text: 'photo of the screen', flow: 'danger' },
        ],
        metrics: { 'SNAP ON SERVER': 'deleted', 'COPIES OUTSIDE': '2', 'ALICE TOLD?': 'only what was detected' },
      },
    },
  ],
}
