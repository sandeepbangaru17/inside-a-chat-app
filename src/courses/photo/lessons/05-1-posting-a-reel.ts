import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'posts', 'resize', 'media', 'rank', 'bob', 'carol']
const up: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'resize', flow: 'media', dashed: true },
  { from: 'resize', to: 'media', flow: 'media', dashed: true },
]

export const postingAReel: Lesson = {
  id: '5.1',
  title: 'Posting a Reel',
  summary: 'A short video that can travel far beyond your followers. Length limits, the audio it carries, and remixing.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['LENGTH', 'AUDIENCE', 'REMIX'],
  youWillLearn: [
    'How long a Reel can be, and when that limits its reach',
    'Why a Reel’s audio is a record of its own',
    'What remixing a Reel creates',
  ],
  actors: [
    cast.posts(-2.4, 0.2, { label: 'Reel data', sub: 'IDs · captions · audio' }),
    cast.media(0, -0.2),
    cast.rank(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6, { label: 'Bob’s phone · follower' }),
    cast.resize(-1.6, 6.8, { label: 'Encoder', sub: 'video versions' }),
    cast.carol(1.4, 6.8, { label: 'Carol’s phone · stranger' }),
  ],
  steps: [
    {
      title: 'Up to 20 minutes',
      badge: 'documented',
      body: [
        'Alice records a Reel. Instagram says she can record one or several clips that add up to 20 minutes.',
        'Most Reels are far shorter, but the system has to handle the long ones too: a 20-minute video is a big upload and a lot of encoding.',
      ],
      scene: {
        show: all,
        dim: ['ig', 'posts', 'media', 'rank', 'bob', 'carol', 'resize'],
        chips: [{ id: 'c', at: 'alice', text: '3 clips · 0:45', flow: 'media' }],
        focus: [{ id: 'alice', note: 'Clips joined on the phone' }],
        metrics: { LENGTH: '≤ 20 min', AUDIENCE: '—', REMIX: '—' },
      },
    },
    {
      title: 'Upload and encoding',
      badge: 'model',
      body: [
        'The video is uploaded once and re-encoded into the versions players need (lesson 2.5, and in depth in 5.2). A record in the Reel data points to them.',
        'The record also holds the caption, the cover image and which audio the Reel uses.',
      ],
      scene: {
        show: all,
        dim: ['rank', 'bob', 'carol'],
        links: up,
        chips: [{ id: 'v', at: 'media', text: 'video versions', flow: 'media' }],
        animate: [{ chip: 'v', path: ['alice', 'ig', 'resize', 'media'] }],
        metrics: { LENGTH: '0:45', AUDIENCE: '—', REMIX: '—' },
      },
    },
    {
      title: 'Audio is its own record',
      badge: 'model',
      body: [
        'If Alice uses a song or someone else’s original audio, her Reel points to that audio instead of keeping a private copy of it.',
        'That shared pointer is what makes an audio page possible: one sound, linked from every Reel that uses it. Tapping through to it is one of the actions Instagram says it predicts for Reels (lesson 5.3).',
      ],
      keyIdea: 'Many Reels, one sound, one pointer.',
      scene: {
        show: all,
        dim: ['rank', 'bob', 'carol', 'resize', 'media'],
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'posts' }],
        chips: [{ id: 'a', at: 'posts', text: 'reel #9 → audio #42', flow: 'request' }],
        animate: [{ chip: 'a', path: ['alice', 'ig', 'posts'] }],
        focus: [{ id: 'posts', note: 'Shared audio, linked' }],
        metrics: { LENGTH: '0:45', AUDIENCE: '—', REMIX: '—' },
      },
    },
    {
      title: 'Beyond followers',
      badge: 'documented',
      body: [
        'A post mostly reaches followers. A Reel can be recommended to strangers: Instagram says most of what people see in Reels comes from accounts they don’t follow. So Bob, a follower, and Carol, a stranger, may both see it.',
        'There’s a limit: Instagram says Reels over 3 minutes aren’t recommended to new audiences.',
      ],
      keyIdea: 'Over 3 minutes: followers only, in practice.',
      scene: {
        show: all,
        dim: ['resize', 'alice'],
        links: [{ from: 'ig', to: 'rank', flow: 'control', dashed: true }, { from: 'ig', to: 'bob', flow: 'media', dashed: true }, { from: 'ig', to: 'carol', flow: 'media', dashed: true }],
        chips: [
          { id: 'b', at: 'bob', text: 'Alice’s Reel', flow: 'media' },
          { id: 'c', at: 'carol', text: 'recommended', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['rank', 'ig', 'bob'] }, { chip: 'c', path: ['rank', 'ig', 'carol'] }]],
        metrics: { LENGTH: '0:45', AUDIENCE: 'followers + strangers', REMIX: '—' },
      },
    },
    {
      title: 'Remix',
      badge: 'documented',
      body: [
        'Carol remixes Alice’s Reel, recording her own video alongside it. Instagram says reels, videos and photos from public accounts can be remixed unless the owner turns remixing off.',
        'The remix is a new Reel with its own record and files. In this model, it points back to Alice’s original so viewers can find it.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'rank', 'resize'],
        links: [{ from: 'carol', to: 'ig', flow: 'media', dashed: true }, { from: 'ig', to: 'posts' }, { from: 'ig', to: 'media', flow: 'media', dashed: true }],
        chips: [{ id: 'r', at: 'posts', text: 'remix → reel #9', flow: 'request' }],
        animate: [{ chip: 'r', path: ['carol', 'ig', 'posts'] }],
        metrics: { LENGTH: '—', AUDIENCE: '—', REMIX: 'on (public)' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['A Reel is a video post built to travel.'],
      table: {
        head: ['', 'What Instagram says'],
        rows: [
          ['Length', 'clips adding up to 20 minutes'],
          ['Reach', 'mostly seen by people who don’t follow you'],
          ['Over 3 minutes', 'not recommended to new audiences'],
          ['Remix', 'allowed on public accounts unless turned off'],
        ],
      },
      scene: {
        show: all,
        links: [...up!, { from: 'ig', to: 'rank', flow: 'control', dashed: true }],
        metrics: { LENGTH: '≤ 20 min', AUDIENCE: 'followers + strangers', REMIX: 'unless turned off' },
      },
    },
  ],
}
