import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'lens', 'snap', 'bob', 'story', 'memories']
const paths = [
  { from: 'alice', to: 'snap', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'bob', flow: 'request' as const, dashed: true },
  { from: 'snap', to: 'story', flow: 'media' as const, dashed: true },
  { from: 'snap', to: 'memories', flow: 'media' as const, dashed: true },
]

export const camera: Lesson = {
  id: '1.3',
  title: 'Opening the Camera',
  summary: 'What happens on the phone before anything is sent, and the three roads a snap can take.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['THE PHOTO IS', 'UPLOADED', 'COPIES'],
  youWillLearn: [
    'Why lenses run on your phone, not on a server',
    'The three places a snap can go',
    'What happens to a snap you never send',
  ],
  actors: [
    cast.lens(-2.2, 0.3),
    cast.story(2.2, 0.3),
    cast.alice(-2.6, 3.4),
    cast.snap(0, 3.2),
    cast.bob(2.6, 3.4),
    cast.memories(1.6, 7.2),
  ],
  steps: [
    {
      title: 'Capture stays on the phone',
      badge: 'model',
      body: [
        'Alice opens the app and takes a photo. The camera, the preview and the photo itself are all handled by her phone.',
        'Until she chooses to send it, post it or save it, there is no reason for the photo to leave the phone, and in this model it doesn’t.',
      ],
      keyIdea: 'Taking a snap is local; sending it is a choice.',
      scene: {
        show: ['alice'],
        chips: [{ id: 'photo', at: 'alice', text: 'photo', flow: 'media' }],
        focus: [{ id: 'alice', note: 'Camera, preview, photo: all on the phone' }],
        metrics: { 'THE PHOTO IS': 'on Alice’s phone', UPLOADED: 'no', COPIES: '1' },
      },
    },
    {
      title: 'Lenses: download, then run locally',
      badge: 'reported',
      body: [
        'A lens is a small program: face tracking, 3D effects and filters. The app downloads it from a content delivery network (CDN), then runs it on the phone’s own processor, frame by frame.',
        'Running locally keeps it fast: there’s no round trip to a server for every frame of video.',
      ],
      keyIdea: 'The lens travels to the phone, not the other way round.',
      scene: {
        show: ['alice', 'lens'],
        links: [{ from: 'lens', to: 'alice', flow: 'media', dashed: true }],
        chips: [
          { id: 'l', at: 'alice', text: 'lens file', flow: 'control' },
          { id: 'photo', at: 'alice', text: 'photo + lens', flow: 'media' },
        ],
        animate: [{ chip: 'l', path: ['lens', 'alice'] }],
        focus: [{ id: 'lens', note: 'Serves lens files, not your camera frames' }],
        metrics: { 'THE PHOTO IS': 'on Alice’s phone', UPLOADED: 'no', COPIES: '1' },
      },
    },
    {
      title: 'Captions, stickers, drawings',
      badge: 'model',
      body: [
        'Text, stickers and drawings are layers placed on top of the photo while Alice edits.',
        'When she sends, the layers are flattened into the snap (or sent alongside it). Either way the editing happens on her phone.',
      ],
      keyIdea: 'Editing is local too.',
      scene: {
        show: ['alice', 'lens'],
        links: [{ from: 'lens', to: 'alice' }],
        chips: [{ id: 'photo', at: 'alice', text: 'photo + caption', flow: 'media' }],
        bubbles: { alice: { text: '“beach day!”' } },
        metrics: { 'THE PHOTO IS': 'on Alice’s phone', UPLOADED: 'no', COPIES: '1' },
      },
    },
    {
      title: 'Three roads',
      badge: 'documented',
      body: [
        'Now Alice decides. She can send the snap to friends, post it to her Story for 24 hours, or save it to Memories.',
        'Each road leads to a different place with different rules: the inbox deletes once opened, the Story store after a day, Memories when she deletes it.',
      ],
      keyIdea: 'Same photo, three very different lifetimes.',
      scene: {
        show: all,
        links: paths,
        chips: [
          { id: 'toBob', at: 'bob', text: 'snap', flow: 'media' },
          { id: 'toStory', at: 'story', text: 'Story', flow: 'media' },
          { id: 'toMem', at: 'memories', text: 'saved', flow: 'media' },
        ],
        animate: [[
          { chip: 'toBob', path: ['alice', 'snap', 'bob'] },
          { chip: 'toStory', path: ['alice', 'snap', 'story'] },
          { chip: 'toMem', path: ['alice', 'snap', 'memories'] },
        ]],
        focus: [
          { id: 'story', note: '24 hours' },
          { id: 'memories', note: 'Until you delete it' },
        ],
        metrics: { 'THE PHOTO IS': 'sent, posted and saved', UPLOADED: 'yes, three ways', COPIES: '4' },
      },
    },
    {
      title: 'Or: throw it away',
      badge: 'model',
      body: [
        'If Alice closes the snap without sending, posting or saving, the photo is discarded from the app.',
        'Unless she also saved it to her phone’s camera roll, no copy exists anywhere: nothing was ever uploaded.',
      ],
      keyIdea: 'A snap you never send leaves no trace on the servers.',
      scene: {
        show: all,
        links: paths,
        chips: [{ id: 'photo', at: 'alice', text: 'photo', flow: 'danger', erased: true }],
        metrics: { 'THE PHOTO IS': 'gone', UPLOADED: 'never', COPIES: '0' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Capture, lenses and editing all happen on the phone. Lenses are downloaded, then run locally.',
        'Only a choice (send, post or save) moves the snap off the phone, and each choice comes with its own lifetime. The next module follows the first road: sending a snap to Bob.',
      ],
      keyIdea: 'Where a snap goes decides how long it lives.',
      scene: {
        show: all,
        links: [...paths, { from: 'lens', to: 'alice' }],
        chips: [
          { id: 'toBob', at: 'bob', text: 'snap', flow: 'media' },
          { id: 'toStory', at: 'story', text: 'Story', flow: 'media' },
          { id: 'toMem', at: 'memories', text: 'saved', flow: 'media' },
        ],
        metrics: { 'THE PHOTO IS': 'wherever Alice chose', UPLOADED: 'only by choice', COPIES: 'one per road' },
      },
    },
  ],
}
