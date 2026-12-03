import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const core = ['alice', 'snap', 'bob']
const wire = [
  { from: 'alice', to: 'snap', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'bob', flow: 'request' as const, dashed: true },
]
const side = [
  { from: 'snap', to: 'media', flow: 'media' as const, dashed: true },
  { from: 'snap', to: 'friends' },
  { from: 'snap', to: 'push' },
]

export const bigPicture: Lesson = {
  id: '1.1',
  title: 'The Big Picture',
  summary: 'Every box in the system once, and the one promise the whole app is built on.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['IN VIEW', 'COPIES ON SNAP SERVERS', 'KEPT UNTIL'],
  youWillLearn: [
    'The difference between a Snap and a Chat',
    'What “deleted by default” really promises',
    'Which copies the app can never delete',
  ],
  actors: [
    cast.friends(-2.1, 0.2),
    cast.media(0, 0),
    cast.memories(2.1, 0.2),
    cast.alice(-2.6, 3.4),
    cast.snap(0, 3),
    cast.bob(2.6, 3.4),
    cast.push(0, 6.2),
    cast.outside(2.6, 6.4),
  ],
  steps: [
    {
      title: 'A camera that sends',
      badge: 'documented',
      body: [
        'The app opens on the camera, not on a list of chats. Most conversations start with a photo or a short video: a snap.',
        'Alice takes a photo. Right now it exists in one place only: her phone.',
      ],
      keyIdea: 'Everything starts on the phone.',
      scene: {
        show: ['alice'],
        chips: [{ id: 'photo', at: 'alice', text: 'photo', flow: 'media' }],
        focus: [{ id: 'alice', note: 'Opens on the camera' }],
        metrics: { 'IN VIEW': 'Alice’s phone', 'COPIES ON SNAP SERVERS': '0', 'KEPT UNTIL': '—' },
      },
    },
    {
      title: 'The cast',
      badge: 'model',
      body: [
        'To reach Bob, the snap goes through Snap’s servers. They check that Alice may send to Bob (the friend graph), keep the photo in a media store until Bob opens it, and use a push service to wake Bob’s phone.',
        'The real backend is hundreds of services; these boxes are a teaching model.',
      ],
      keyIdea: 'Phones capture and show; servers route, check and hold.',
      scene: {
        show: [...core, 'media', 'friends', 'push'],
        links: [...wire, ...side],
        focus: [{ id: 'snap', note: 'Routes snaps and chats, tracks who opened what' }],
        metrics: { 'IN VIEW': 'phones + servers', 'COPIES ON SNAP SERVERS': '0', 'KEPT UNTIL': '—' },
      },
    },
    {
      title: 'Two kinds of message',
      badge: 'documented',
      body: [
        'A Snap is a photo or video. A Chat is text, a voice note or a sticker. Both travel through the same servers.',
        'The photo goes to the media store; the message that tells Bob about it is small and goes through the servers to his phone.',
      ],
      keyIdea: 'Big media takes a side road; a small message points to it.',
      scene: {
        show: [...core, 'media', 'friends', 'push'],
        links: [...wire, ...side],
        chips: [
          { id: 'photo', at: 'media', text: 'snap', flow: 'media' },
          { id: 'chat', at: 'bob', text: 'Chat: look!', flow: 'request' },
        ],
        animate: [[{ chip: 'photo', path: ['alice', 'snap', 'media'] }, { chip: 'chat', path: ['alice', 'snap', 'bob'] }]],
        bubbles: { bob: { text: 'New Snap from Alice' } },
        metrics: { 'IN VIEW': 'phones + servers', 'COPIES ON SNAP SERVERS': '1 (the photo)', 'KEPT UNTIL': 'Bob opens it' },
      },
    },
    {
      title: 'The promise: deleted by default',
      badge: 'documented',
      body: [
        'Bob opens the snap. Once every recipient has opened it, Snap’s servers are designed to delete it, by default within 24 hours.',
        'The same default applies to chats once they have been viewed, unless someone changes the chat’s settings or saves a message.',
      ],
      keyIdea: 'Opened by everyone means deleted from the servers.',
      scene: {
        show: [...core, 'media', 'friends', 'push'],
        links: [...wire, ...side],
        chips: [
          { id: 'photo', at: 'media', text: 'snap', flow: 'media', erased: true },
          { id: 'seen', at: 'alice', text: 'opened', flow: 'response' },
        ],
        animate: [{ chip: 'seen', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: 'Snap · Opened' } },
        metrics: { 'IN VIEW': 'phones + servers', 'COPIES ON SNAP SERVERS': '0 (deleted)', 'KEPT UNTIL': 'opened by all' },
      },
    },
    {
      title: 'What is kept on purpose',
      badge: 'documented',
      body: [
        'Some things are kept because you chose to keep them. Memories is Snap’s cloud backup for snaps you save, kept until you delete them.',
        'Saved chats stay while they are saved. Spotlight videos and conversations with My AI are kept until you delete them.',
      ],
      keyIdea: 'Ephemeral by default, permanent by choice.',
      scene: {
        show: [...core, 'media', 'friends', 'push', 'memories'],
        links: [...wire, ...side, { from: 'snap', to: 'memories', flow: 'media', dashed: true }],
        chips: [{ id: 'saved', at: 'memories', text: 'saved snap', flow: 'media' }],
        animate: [{ chip: 'saved', path: ['alice', 'snap', 'memories'] }],
        focus: [{ id: 'memories', note: 'Kept until you delete it' }],
        metrics: { 'IN VIEW': '+ Memories', 'COPIES ON SNAP SERVERS': '1 (in Memories)', 'KEPT UNTIL': 'you delete it' },
      },
    },
    {
      title: 'What deleting can’t reach',
      badge: 'model',
      body: [
        'Bob can take a screenshot, or film his screen with another phone. Those copies live outside the app.',
        'The app can tell Alice about a screenshot it notices, but it can’t delete a picture in Bob’s gallery or on someone else’s camera.',
      ],
      keyIdea: 'Deleting works inside the app, not in the world.',
      scene: {
        show: [...core, 'media', 'friends', 'push', 'memories', 'outside'],
        links: [...wire, ...side, { from: 'snap', to: 'memories' }, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 'shot', at: 'outside', text: 'screenshot', flow: 'danger' }],
        animate: [{ chip: 'shot', path: ['bob', 'outside'] }],
        focus: [{ id: 'outside', note: 'No timer reaches these copies' }],
        metrics: { 'IN VIEW': '+ outside the app', 'COPIES ON SNAP SERVERS': '0', 'KEPT UNTIL': 'forever, outside the app' },
      },
    },
    {
      title: 'Recap: the whole map',
      badge: 'model',
      body: [
        'Phones capture and show snaps. Snap’s servers check the friend graph, hold media until it is opened, wake phones with push, and delete by default.',
        'Memories keeps what you save. Nothing in the app can reach copies made outside it. The rest of the course zooms into each box.',
      ],
      keyIdea: 'Ask of every copy: who made it, and what can delete it?',
      scene: {
        links: [...wire, ...side, { from: 'snap', to: 'memories' }, { from: 'bob', to: 'outside', dashed: true }],
        bubbles: { alice: { text: 'Snap · Opened' } },
        chips: [
          { id: 'saved', at: 'memories', text: 'saved snap', flow: 'media' },
          { id: 'shot', at: 'outside', text: 'screenshot', flow: 'danger' },
        ],
        metrics: { 'IN VIEW': 'everything', 'COPIES ON SNAP SERVERS': 'only what was saved', 'KEPT UNTIL': 'depends on the copy' },
      },
    },
  ],
}
