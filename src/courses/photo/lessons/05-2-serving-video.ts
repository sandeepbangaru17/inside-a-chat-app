import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'resize', 'media', 'cdn', 'bob', 'carol']
const enc: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'resize', flow: 'media', dashed: true },
  { from: 'resize', to: 'media', flow: 'media', dashed: true },
]
const serve: Scene['links'] = [
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
  { from: 'cdn', to: 'carol', flow: 'media', dashed: true },
]

export const servingVideo: Lesson = {
  id: '5.2',
  title: 'Serving Video',
  summary: 'Video is most of the data a photo app moves. How Meta has described deciding which videos get its best, most expensive encoding.',
  minutes: 7,
  level: 'Advanced',
  metrics: ['ENCODINGS', 'CODEC', 'PLAYS ON'],
  youWillLearn: [
    'Basic versus advanced encodings',
    'Why encoding effort follows expected watch time',
    'What AV1 is and which phones can play it',
  ],
  actors: [
    cast.resize(-2.4, 0.2, { label: 'Encoder', sub: 'video versions' }),
    cast.media(0, -0.2),
    cast.cdn(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6, { label: 'Bob’s new phone' }),
    cast.carol(1.2, 6.8, { label: 'Carol’s older phone' }),
  ],
  steps: [
    {
      title: 'Video is the heavy part',
      badge: 'model',
      body: [
        'A photo is a few hundred kilobytes; a minute of video can be many megabytes. Across billions of plays, every percent saved on video size saves a lot of network, storage and viewers’ data.',
        'But making smaller files that still look good costs computing time. The question is where to spend it.',
      ],
      keyIdea: 'Compression trades computing for bandwidth.',
      scene: {
        show: all,
        dim: ['alice', 'ig', 'resize'],
        links: serve,
        chips: [{ id: 'v', at: 'cdn', text: 'video · most of the bytes', flow: 'media' }],
        metrics: { ENCODINGS: '—', CODEC: '—', 'PLAYS ON': '—' },
      },
    },
    {
      title: 'Basic and advanced encodings',
      badge: 'reported',
      body: [
        'In 2022 Meta’s engineers described two kinds of encoding for Instagram video. “Minimum functionality” encodings are compatible with every app version and phone. “Advanced” encodings use newer compression for higher-quality playback.',
        'They wrote that more than 80 percent of their encoding resources had gone to the basic kind, while advanced encodings covered only 15 percent of watch time.',
      ],
      scene: {
        show: all,
        dim: ['cdn', 'bob', 'carol'],
        links: enc,
        chips: [{ id: 'e', at: 'media', text: 'basic + advanced', flow: 'media' }],
        animate: [{ chip: 'e', path: ['alice', 'ig', 'resize', 'media'] }],
        metrics: { ENCODINGS: 'basic + advanced', CODEC: '—', 'PLAYS ON': '—' },
      },
    },
    {
      title: 'Spend effort where people watch',
      badge: 'reported',
      body: [
        'Their fix: make the basic set much cheaper (they reported cutting the cost of basic adaptive encodings by 94 percent) and spend the savings on advanced encodings.',
        'In 2023 they described the rule for Reels: when a video’s projected watch time passes a threshold, a second, advanced encoding stage is triggered. A video few people will watch doesn’t get the expensive treatment.',
      ],
      keyIdea: 'Encode hardest what will be watched most.',
      scene: {
        show: all,
        dim: ['alice', 'bob', 'carol'],
        links: [{ from: 'ig', to: 'resize', flow: 'control', dashed: true }, { from: 'resize', to: 'media', flow: 'media', dashed: true }],
        chips: [{ id: 't', at: 'resize', text: 'watch time > threshold', flow: 'control' }],
        animate: [{ chip: 't', path: ['ig', 'resize'] }],
        metrics: { ENCODINGS: 'advanced if popular', CODEC: '—', 'PLAYS ON': '—' },
      },
    },
    {
      title: 'AV1',
      badge: 'reported',
      body: [
        'One advanced format is AV1, a newer video codec (a way of compressing video). Meta wrote in 2023 that AV1 has about 30 percent better coding efficiency than the older VP9 and HEVC codecs.',
        'It said AV1 encodes a high percentage of the Facebook and Instagram Reels watched on iPhones (iPhone 8 and later), and that its share on Android was small but growing.',
      ],
      scene: {
        show: all,
        dim: ['alice', 'ig', 'carol'],
        links: serve,
        chips: [{ id: 'a', at: 'bob', text: 'AV1', flow: 'media' }],
        animate: [{ chip: 'a', path: ['media', 'cdn', 'bob'] }],
        focus: [{ id: 'bob', note: 'Can decode AV1' }],
        metrics: { ENCODINGS: 'advanced', CODEC: 'AV1', 'PLAYS ON': 'supported phones' },
      },
    },
    {
      title: 'Each phone gets what it can play',
      badge: 'model',
      body: [
        'Bob’s newer phone can play AV1, so the player asks for those chunks. Carol’s older phone can’t, so it gets a basic version that plays everywhere.',
        'Both stream adaptively from the CDN edge, picking a lower quality for the next few seconds if the connection slows.',
      ],
      scene: {
        show: all,
        dim: ['alice', 'ig', 'resize'],
        links: serve,
        chips: [
          { id: 'b', at: 'bob', text: 'AV1 · 1080p', flow: 'media' },
          { id: 'c', at: 'carol', text: 'basic · 720p', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['media', 'cdn', 'bob'] }, { chip: 'c', path: ['media', 'cdn', 'carol'] }]],
        metrics: { ENCODINGS: 'both kept', CODEC: 'per phone', 'PLAYS ON': 'every phone' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: [
        'Every video gets basic encodings that play anywhere. Meta has described spending its expensive advanced encoding, such as AV1, on videos expected to be watched a lot. Each phone streams the best version it can decode, from a nearby CDN edge.',
      ],
      keyIdea: 'Basic for all, best for the most watched.',
      scene: {
        show: all,
        links: [...enc!, ...serve!],
        metrics: { ENCODINGS: 'basic + advanced', CODEC: 'AV1 where possible', 'PLAYS ON': 'every phone' },
      },
    },
  ],
}
