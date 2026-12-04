import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'posts', 'graph', 'push', 'bob', 'carol']
const base: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'posts' },
]

export const captionsTagsAlt: Lesson = {
  id: '2.3',
  title: 'Captions, Tags and Alt Text',
  summary: 'The words around a photo: what is stored with the post, what links it to other people, and what a screen reader says aloud.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['STORED WITH POST', 'LINKS TO', 'EDITABLE LATER'],
  youWillLearn: [
    'What text is saved alongside a photo',
    'How a tag connects a post to someone else',
    'Where automatic alt text comes from',
  ],
  actors: [
    cast.posts(-2.4, 0.2),
    cast.graph(1.4, 0),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.8, 3.4),
    cast.push(0.4, 6.6),
    cast.carol(-2.6, 6.8, { label: 'Carol’s phone · screen reader' }),
  ],
  steps: [
    {
      title: 'What travels with a photo',
      badge: 'model',
      body: [
        'Alongside the picture, Alice’s post carries text: a caption, people she tagged, a location, and alt text describing the image.',
        'It also carries her choices for this post, such as whether comments are allowed. All of it goes into the post record, not into the image file.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'push', 'bob', 'carol'],
        links: base,
        chips: [{ id: 'm', at: 'posts', text: 'caption · tags · place · alt', flow: 'request' }],
        animate: [{ chip: 'm', path: ['alice', 'ig', 'posts'] }],
        metrics: { 'STORED WITH POST': 'text and settings', 'LINKS TO': '—', 'EDITABLE LATER': '—' },
      },
    },
    {
      title: 'The caption',
      badge: 'documented',
      body: [
        'The caption is text in the post record. Hashtags and @mentions inside it are text too; the servers can also index them so the post shows up in searches.',
        'Instagram lets Alice edit the caption after posting. Only the record changes; the photo files stay as they were.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'push', 'bob', 'carol'],
        links: base,
        chips: [{ id: 'c', at: 'posts', text: 'caption edited', flow: 'control' }],
        animate: [{ chip: 'c', path: ['alice', 'ig', 'posts'] }],
        focus: [{ id: 'posts', note: 'Text lives in the record' }],
        metrics: { 'STORED WITH POST': 'caption', 'LINKS TO': 'search', 'EDITABLE LATER': 'yes' },
      },
    },
    {
      title: 'Tagging people',
      badge: 'model',
      body: [
        'Alice tags Bob. The post record now points to Bob’s account, and Bob’s profile can point back to the post, so it shows among photos he is tagged in.',
        'Bob gets a notification. A tag is a link between two records, the same way a follow is an arrow between two accounts.',
      ],
      keyIdea: 'A tag is a pointer to a person.',
      scene: {
        show: all,
        dim: ['carol'],
        links: [...base!, { from: 'ig', to: 'graph' }, { from: 'ig', to: 'push', dashed: true }, { from: 'push', to: 'bob', dashed: true }],
        chips: [
          { id: 't', at: 'posts', text: 'tag: Bob', flow: 'control' },
          { id: 'n', at: 'bob', text: 'Alice tagged you', flow: 'response' },
        ],
        animate: [{ chip: 't', path: ['alice', 'ig', 'posts'] }, { chip: 'n', path: ['ig', 'push', 'bob'] }],
        metrics: { 'STORED WITH POST': 'tag', 'LINKS TO': 'Bob’s account', 'EDITABLE LATER': '—' },
      },
    },
    {
      title: 'Automatic alt text',
      badge: 'documented',
      body: [
        'Carol uses a screen reader, which reads the screen aloud. For a photo it needs words.',
        'Instagram says it creates automatic alt text using object recognition: software that lists what it detects in the image. The description is stored with the post and read to Carol.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'push', 'bob'],
        links: [{ from: 'ig', to: 'posts' }, { from: 'ig', to: 'carol', flow: 'response', dashed: true }],
        chips: [{ id: 'a', at: 'carol', text: '“may be: 2 people, beach”', flow: 'response' }],
        animate: [{ chip: 'a', path: ['posts', 'ig', 'carol'] }],
        focus: [{ id: 'carol', note: 'Hears a description' }],
        metrics: { 'STORED WITH POST': 'alt text', 'LINKS TO': '—', 'EDITABLE LATER': '—' },
      },
    },
    {
      title: 'Writing your own',
      badge: 'documented',
      body: [
        'Software can say “two people on a beach” but not “my sister’s graduation trip”. Instagram lets Alice replace the automatic alt text with her own, before or after posting.',
        'Like a caption edit, this changes the record only.',
      ],
      keyIdea: 'Your words beat a guess.',
      scene: {
        show: all,
        dim: ['graph', 'push', 'bob'],
        links: [...base!, { from: 'ig', to: 'carol', flow: 'response', dashed: true }],
        chips: [{ id: 'w', at: 'posts', text: 'alt: Maya’s graduation', flow: 'control' }],
        animate: [{ chip: 'w', path: ['alice', 'ig', 'posts'] }],
        metrics: { 'STORED WITH POST': 'custom alt text', 'LINKS TO': '—', 'EDITABLE LATER': 'yes' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Captions, tags, location and alt text are small pieces of text in the post record. Tags link the post to other accounts; alt text makes it readable by screen readers. Editing them changes the record, not the photo.',
      ],
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'graph' }, { from: 'ig', to: 'push', dashed: true }],
        metrics: { 'STORED WITH POST': 'text and links', 'LINKS TO': 'people and places', 'EDITABLE LATER': 'caption, alt text' },
      },
    },
  ],
}
