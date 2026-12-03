import type { ActorDef, Lesson } from '../../../engine/types'
import { at, cast } from './cast'

const cache: ActorDef = { id: 'cache', kind: 'database', label: 'App cache', sub: 'on Bob’s phone', small: true, ...at(2.6, 0.6) }
const roll: ActorDef = { id: 'roll', kind: 'outside', label: 'Camera Roll', sub: 'the phone’s own gallery', ...at(3.4, 6.6) }
const newPhone = { label: "Bob's new phone", tone: 'secondary' as const }

const all = ['snap', 'bob', 'cache', 'roll', 'memories', 'carol']
const base = [
  { from: 'snap', to: 'bob', dashed: true },
  { from: 'bob', to: 'cache' },
]

export const insidePhone: Lesson = {
  id: '4.2',
  title: 'Inside the Phone',
  summary: 'What the app keeps on your phone, what clearing the cache does, and what comes back on a new phone.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['IN THE APP', 'IN CAMERA ROLL', 'IN SNAP’S CLOUD'],
  youWillLearn: [
    'What the app cache is for',
    'Why your Camera Roll is out of the app’s reach',
    'What you get back on a new phone',
  ],
  actors: [
    cast.snap(-1.4, 3),
    cast.bob(1.2, 3.4),
    cache,
    roll,
    cast.memories(-1.8, 6.6),
    cast.carol(4.4, 3.4, newPhone),
  ],
  steps: [
    {
      title: 'A cache to stay fast',
      badge: 'model',
      body: [
        'Like most apps, Snapchat keeps a cache on the phone: copies of things it may need again soon, such as lens files, thumbnails and content waiting to be viewed.',
        'Fetching ahead makes the app feel instant. Snap’s Data Saver mode does the opposite on mobile data: you tap to load snaps and Stories.',
      ],
      keyIdea: 'A cache trades storage for speed.',
      scene: {
        show: all,
        dim: ['roll', 'memories', 'carol'],
        links: base,
        chips: [{ id: 'c', at: 'cache', text: 'snap · lens · thumbs', flow: 'media' }],
        animate: [{ chip: 'c', path: ['snap', 'bob', 'cache'] }],
        metrics: { 'IN THE APP': 'cached content', 'IN CAMERA ROLL': '—', 'IN SNAP’S CLOUD': '—' },
      },
    },
    {
      title: 'Opened, then cleared',
      badge: 'documented',
      body: [
        'When Bob opens a snap, it plays and then disappears from his chat with Alice, unless he saves it.',
        'Inside the app, the copy that was waiting for him is no longer needed, and the app clears it.',
      ],
      scene: {
        show: all,
        dim: ['roll', 'memories', 'carol'],
        links: base,
        chips: [{ id: 'c', at: 'cache', text: 'opened snap', flow: 'danger', erased: true }],
        metrics: { 'IN THE APP': 'cleared', 'IN CAMERA ROLL': '—', 'IN SNAP’S CLOUD': '—' },
      },
    },
    {
      title: 'Clear Cache',
      badge: 'documented',
      body: [
        'Snapchat’s settings include a Clear Cache option. It frees space by throwing away the copies the app keeps to run faster.',
        'Snap says clearing the cache won’t delete any of your Memories, snaps or chats. Those live on Snap’s servers, and the app simply fetches them again.',
      ],
      keyIdea: 'Clearing the cache costs speed, not data.',
      scene: {
        show: all,
        dim: ['roll', 'carol'],
        links: [...base, { from: 'snap', to: 'memories' }],
        chips: [
          { id: 'c', at: 'cache', text: 'cache', flow: 'danger', erased: true },
          { id: 'm', at: 'memories', text: 'Memories: untouched', flow: 'media' },
        ],
        metrics: { 'IN THE APP': 'cache cleared', 'IN CAMERA ROLL': '—', 'IN SNAP’S CLOUD': 'untouched' },
      },
    },
    {
      title: 'The Camera Roll is outside',
      badge: 'documented',
      body: [
        'Bob can also export a snap to his phone’s Camera Roll. That file belongs to the phone’s gallery, not to the app.',
        'Snap doesn’t back up the Camera Roll to Memories, and no timer in the app can reach it. Like a screenshot, it is a copy outside the app.',
      ],
      scene: {
        show: all,
        dim: ['carol'],
        links: [...base, { from: 'bob', to: 'roll', flow: 'danger', dashed: true }],
        chips: [{ id: 'r', at: 'roll', text: 'exported snap', flow: 'danger' }],
        animate: [{ chip: 'r', path: ['bob', 'roll'] }],
        focus: [{ id: 'roll', note: 'Out of the app’s reach' }],
        metrics: { 'IN THE APP': '—', 'IN CAMERA ROLL': 'a copy', 'IN SNAP’S CLOUD': '—' },
      },
    },
    {
      title: 'A new phone',
      badge: 'documented',
      body: [
        'Bob gets a new phone and logs in. The old phone’s cache and Camera Roll don’t come with him, but Memories that were fully backed up download from Snap’s cloud.',
        'Snap warns that Memories that weren’t backed up can’t be recovered, so check before switching. Snaps saved in chat are stored on Snap’s servers too, not on the old phone.',
      ],
      keyIdea: 'What lives in the cloud follows you; the phone’s copies don’t.',
      scene: {
        show: all,
        dim: ['bob', 'cache', 'roll'],
        links: [{ from: 'snap', to: 'memories' }, { from: 'snap', to: 'carol', flow: 'media', dashed: true }],
        chips: [{ id: 'm', at: 'carol', text: 'backed-up Memories', flow: 'media' }],
        animate: [{ chip: 'm', path: ['memories', 'snap', 'carol'] }],
        metrics: { 'IN THE APP': 'fetched again', 'IN CAMERA ROLL': 'stays on the old phone', 'IN SNAP’S CLOUD': 'follows you' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'The app cache is a speed-up that can be cleared without losing anything. The Camera Roll is the phone’s own gallery, outside the app. Memories and saved chats live on Snap’s servers and follow you to a new phone.',
      ],
      keyIdea: 'Ask where a copy lives to know what can delete it.',
      scene: {
        show: all,
        links: [...base, { from: 'bob', to: 'roll', dashed: true }, { from: 'snap', to: 'memories' }, { from: 'snap', to: 'carol', dashed: true }],
        metrics: { 'IN THE APP': 'a cache', 'IN CAMERA ROLL': 'yours, outside', 'IN SNAP’S CLOUD': 'Memories, saved chats' },
      },
    },
  ],
}
