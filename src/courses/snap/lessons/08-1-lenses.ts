import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const studio: ActorDef = { id: 'studio', kind: 'laptop', label: 'Lens creator', sub: 'builds lenses', ...at(3.4, 0.4) }
const gen: ActorDef = { id: 'gen', kind: 'server', label: 'Generative AI servers', sub: 'for some AI lenses', glyph: 'sparkle', ...at(2.6, 6.4) }
const all = ['alice', 'snap', 'lens', 'studio', 'rank', 'gen']
const fetch: Scene['links'] = [
  { from: 'lens', to: 'alice', flow: 'media', dashed: true },
]

export const lenses: Lesson = {
  id: '8.1',
  title: 'Lenses',
  summary: 'Most lenses are small programs downloaded to your phone and run on your camera feed right there.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['LENS FILE', 'CAMERA FRAMES', 'RUNS ON'],
  youWillLearn: [
    'Where a lens comes from and where it runs',
    'How lenses get made and reviewed',
    'Which lenses need Snap’s servers',
  ],
  actors: [
    cast.alice(-3, 3.2),
    cast.snap(-0.4, 4.6),
    cast.lens(0.4, 0.6),
    studio,
    cast.rank(2.8, 4),
    gen,
  ],
  steps: [
    {
      title: 'Picking a lens downloads it',
      badge: 'reported',
      body: [
        'Alice swipes through lenses on the camera screen. Each one is a small package: 3D models, textures and a script describing what to do with the camera image.',
        'The first time she picks one, her phone downloads that package from a content delivery network and keeps it in its cache for next time.',
      ],
      scene: {
        show: all,
        dim: ['snap', 'studio', 'rank', 'gen'],
        links: fetch,
        chips: [{ id: 'l', at: 'alice', text: 'puppy-ears.lens', flow: 'media' }],
        animate: [{ chip: 'l', path: ['lens', 'alice'] }],
        metrics: { 'LENS FILE': 'downloaded', 'CAMERA FRAMES': '—', 'RUNS ON': '—' },
      },
    },
    {
      title: 'It runs on the phone',
      badge: 'model',
      body: [
        'A face lens works many times a second: find the face in the camera image, track its points, draw the ears in the right place. Doing that on the phone is what makes it instant; a round trip to a server for every frame would be far too slow.',
        'Snap says lenses can tell what is or isn’t a face, but don’t identify whose face it is.',
      ],
      keyIdea: 'The lens comes to the camera, not the camera to the lens.',
      scene: {
        show: all,
        dim: ['snap', 'studio', 'rank', 'gen'],
        links: fetch,
        focus: [{ id: 'alice', note: 'Tracking and drawing, frame by frame' }],
        bubbles: { alice: { text: 'Face found · 30 fps' } },
        metrics: { 'LENS FILE': 'on the phone', 'CAMERA FRAMES': 'stay on the phone', 'RUNS ON': 'the phone' },
      },
    },
    {
      title: 'Nothing is sent until you send it',
      badge: 'model',
      body: [
        'Using a lens doesn’t upload anything by itself. If Alice closes the camera without sending or saving, the frames are gone, like any other photo she discards (lesson 1.3).',
        'Only when she sends, posts or saves does the result, with the lens drawn in, leave the phone.',
      ],
      scene: {
        show: all,
        dim: ['studio', 'rank', 'gen'],
        links: [...fetch!, { from: 'alice', to: 'snap', flow: 'media', dashed: true }],
        chips: [{ id: 's', at: 'snap', text: 'snap with ears', flow: 'media' }],
        animate: [{ chip: 's', path: ['alice', 'snap'] }],
        metrics: { 'LENS FILE': 'on the phone', 'CAMERA FRAMES': 'only if sent', 'RUNS ON': 'the phone' },
      },
    },
    {
      title: 'Who makes lenses',
      badge: 'documented',
      body: [
        'Snap makes many lenses itself, and anyone can build one with Snap’s free Lens Studio software and publish it.',
        'Every submitted lens is checked before it goes live, in three stages: validation, automated testing and a content review against Snap’s guidelines.',
      ],
      scene: {
        show: all,
        dim: ['alice', 'snap', 'gen'],
        links: [
          { from: 'studio', to: 'rank', flow: 'media', dashed: true },
          { from: 'rank', to: 'lens', flow: 'media', dashed: true },
        ],
        chips: [{ id: 'l', at: 'lens', text: 'new lens ✓', flow: 'media' }],
        animate: [{ chip: 'l', path: ['studio', 'rank', 'lens'] }],
        focus: [{ id: 'rank', note: 'Checked before publishing' }],
        metrics: { 'LENS FILE': 'published', 'CAMERA FRAMES': '—', 'RUNS ON': '—' },
      },
    },
    {
      title: 'Generative AI lenses',
      badge: 'model',
      body: [
        'Snap says many of its lenses now rely on generative AI, and that it may use what you submit and what is generated to improve its products.',
        'Creating a whole new image takes far more computing than tracking a face, and that kind of work usually runs on servers. Snap doesn’t spell out which lenses send images where, so treat a generative lens as one whose picture may leave the phone.',
      ],
      keyIdea: 'Generative lenses: assume the image may leave the phone.',
      scene: {
        show: all,
        dim: ['studio', 'rank'],
        links: [
          { from: 'alice', to: 'snap', flow: 'media', dashed: true },
          { from: 'snap', to: 'gen', flow: 'media', dashed: true },
        ],
        chips: [
          { id: 'u', at: 'gen', text: 'photo', flow: 'media' },
          { id: 'd', at: 'alice', text: 'AI painting', flow: 'response' },
        ],
        animate: [{ chip: 'u', path: ['alice', 'snap', 'gen'] }, { chip: 'd', path: ['gen', 'snap', 'alice'] }],
        metrics: { 'LENS FILE': 'small', 'CAMERA FRAMES': 'may be sent', 'RUNS ON': 'likely servers' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A face lens is downloaded once and runs on the phone, tracking a face without identifying it. Lenses are made by Snap and by creators, and every one is reviewed before publishing.',
        'Generative AI lenses are different: Snap may use what they produce to improve its products, and the image may leave the phone.',
      ],
      keyIdea: 'Ask of any lens: does my image leave the phone?',
      scene: {
        show: all,
        links: [...fetch!, { from: 'studio', to: 'rank', dashed: true }, { from: 'rank', to: 'lens', dashed: true }, { from: 'alice', to: 'snap', dashed: true }, { from: 'snap', to: 'gen', dashed: true }],
        metrics: { 'LENS FILE': 'downloaded', 'CAMERA FRAMES': 'local for face lenses', 'RUNS ON': 'phone, or servers for AI' },
      },
    },
  ],
}
