import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const stranger: ActorDef = { id: 'dan', kind: 'phone', label: 'Anyone on the map', tone: 'secondary', ...at(3.8, 6.4) }
const all = ['alice', 'snap', 'map', 'bob', 'dan']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', flow: 'control', dashed: true },
  { from: 'snap', to: 'map' },
]

export const liveLocation: Lesson = {
  id: '7.2',
  title: 'Live Location and Public Snaps',
  summary: 'Two ways your location can be seen even in Ghost Mode: Live Location with a friend, and snaps you post to the map.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['FEATURE', 'WHO SEES IT', 'GHOST MODE'],
  youWillLearn: [
    'How Live Location differs from the normal map',
    'Why Ghost Mode doesn’t hide everything',
    'What happens to a snap you post to the map',
  ],
  actors: [
    cast.alice(-3, 3.2),
    cast.snap(-0.6, 2.4),
    cast.map(2.2, 3.2),
    cast.bob(1.2, 6.6, { label: "Bob's phone" }),
    stranger,
  ],
  steps: [
    {
      title: 'Live Location with one friend',
      badge: 'documented',
      body: [
        'Walking home late, Alice turns on Live Location for Bob. Unlike the normal map, it shares her real-time location with him even while her app is closed.',
        'It is shared for a limited time, and she can stop it at any moment.',
      ],
      keyIdea: 'Live means updating even when the app is closed.',
      scene: {
        show: all,
        dim: ['dan'],
        links: [...base!, { from: 'map', to: 'bob', flow: 'request', dashed: true }],
        chips: [{ id: 'l', at: 'bob', text: 'Alice · live', flow: 'control' }],
        animate: [{ chip: 'l', path: ['alice', 'snap', 'map', 'bob'] }],
        bubbles: { alice: { text: 'Sharing live location with Bob' } },
        metrics: { FEATURE: 'Live Location', 'WHO SEES IT': 'Bob only', 'GHOST MODE': 'off' },
      },
    },
    {
      title: 'Ghost Mode doesn’t hide it',
      badge: 'documented',
      body: [
        'Alice turns on Ghost Mode. She vanishes from the map for all her friends, except the ones she is sharing Live Location with.',
        'That is by design: Live Location is a deliberate, one-to-one choice, so Ghost Mode doesn’t override it.',
      ],
      scene: {
        show: all,
        dim: ['dan'],
        links: [...base!, { from: 'map', to: 'bob', flow: 'request', dashed: true }],
        chips: [{ id: 'l', at: 'bob', text: 'Alice · live', flow: 'control' }],
        focus: [{ id: 'bob', note: 'Still sees Alice' }],
        bubbles: { alice: { text: 'Ghost Mode · Live Location on' } },
        metrics: { FEATURE: 'Live Location', 'WHO SEES IT': 'Bob only', 'GHOST MODE': 'on, Bob still sees her' },
      },
    },
    {
      title: 'Posting a snap to the map',
      badge: 'documented',
      body: [
        'Alice films a concert and submits it to Snap Map. That is a different thing: a public post, pinned where it was taken, that anyone browsing the map can watch.',
        'Snap says submitted snaps can show up on the map even in Ghost Mode, and that public content can stay visible for a long time, sometimes years.',
      ],
      keyIdea: 'A map post is public content, not location sharing.',
      scene: {
        show: all,
        links: [...base!, { from: 'map', to: 'dan', flow: 'media', dashed: true }],
        chips: [{ id: 'p', at: 'dan', text: 'concert video', flow: 'media' }],
        animate: [{ chip: 'p', path: ['alice', 'snap', 'map', 'dan'] }],
        focus: [{ id: 'map', note: 'Public, pinned to a place' }],
        metrics: { FEATURE: 'map post', 'WHO SEES IT': 'anyone', 'GHOST MODE': 'doesn’t hide it' },
      },
    },
    {
      title: 'Your name on the post',
      badge: 'documented',
      body: [
        'For adults, the username appears on Snap Map posts by default; they can choose to post without it. People under 18 can’t post to the map with their username attached.',
        'Even without a name, the post still says where and roughly when it was filmed.',
      ],
      table: {
        head: ['Who posts', 'Username shown'],
        rows: [
          ['Adult (default)', 'yes, can turn off'],
          ['Under 18', 'never'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, { from: 'map', to: 'dan', flow: 'media', dashed: true }],
        chips: [{ id: 'p', at: 'dan', text: 'concert · by alice_23', flow: 'media' }],
        metrics: { FEATURE: 'map post', 'WHO SEES IT': 'anyone', 'GHOST MODE': 'doesn’t hide it' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Ghost Mode hides your spot from friends, but not from Live Location friends, and not on snaps you post to the map. Live Location updates even with the app closed; map posts are public and can last a long time.',
      ],
      keyIdea: 'Know which feature you are using: friends map, Live Location, or a public post.',
      table: {
        head: ['Feature', 'Seen by', 'Hidden by Ghost Mode'],
        rows: [
          ['Friends map', 'chosen friends', 'yes'],
          ['Live Location', 'one friend', 'no'],
          ['Map post', 'anyone', 'no'],
        ],
      },
      scene: {
        show: all,
        links: [...base!, { from: 'map', to: 'bob', dashed: true }, { from: 'map', to: 'dan', dashed: true }],
        metrics: { FEATURE: 'all three', 'WHO SEES IT': 'depends', 'GHOST MODE': 'hides only one' },
      },
    },
  ],
}
