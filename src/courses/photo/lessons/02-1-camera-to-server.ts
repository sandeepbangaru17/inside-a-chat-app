import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'posts', 'media', 'resize', 'graph', 'feed', 'bob']
const up: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'resize', flow: 'media', dashed: true },
  { from: 'resize', to: 'media', flow: 'media', dashed: true },
]
const tell: Scene['links'] = [
  { from: 'ig', to: 'graph' },
  { from: 'ig', to: 'feed' },
]

export const cameraToServer: Lesson = {
  id: '2.1',
  title: 'From Camera to Server',
  summary: 'Alice taps Share. In the next second her photo gets an ID, a small record, a size limit and a place in storage.',
  minutes: 7,
  level: 'Beginner',
  metrics: ['ON ALICE’S PHONE', 'ON THE SERVERS', 'FOLLOWERS'],
  youWillLearn: [
    'Which work happens on the phone and which on the servers',
    'What a post ID is and what goes in the post record',
    'Why the photo and its record are stored apart',
  ],
  actors: [
    cast.posts(-2.4, 0.2),
    cast.media(0, -0.2),
    cast.graph(2.3, 0.2),
    cast.alice(-3, 3.4),
    cast.ig(-0.6, 3.2),
    cast.feed(2.6, 3.4),
    cast.resize(-0.4, 6.4),
    cast.bob(2.4, 6.6),
  ],
  steps: [
    {
      title: 'Editing happens on the phone',
      badge: 'model',
      body: [
        'Alice crops her photo, picks a filter and adjusts the brightness. In this model all of that runs on her phone, before anything is sent.',
        'The servers receive the finished picture, not a list of edits. Nobody else sees anything until she taps Share.',
      ],
      scene: {
        show: all,
        dim: ['ig', 'posts', 'media', 'resize', 'graph', 'feed', 'bob'],
        chips: [{ id: 'e', at: 'alice', text: 'crop · filter', flow: 'media' }],
        focus: [{ id: 'alice', note: 'Edited here, not yet shared' }],
        metrics: { 'ON ALICE’S PHONE': 'edited photo', 'ON THE SERVERS': 'nothing yet', FOLLOWERS: '—' },
      },
    },
    {
      title: 'The upload',
      badge: 'model',
      body: [
        'Alice taps Share. Her phone sends the photo to Instagram’s servers along with the caption, any tags, the location and her settings for the post.',
        'A photo is far bigger than everything else put together, so the upload is mostly picture.',
      ],
      scene: {
        show: all,
        dim: ['posts', 'media', 'resize', 'graph', 'feed', 'bob'],
        links: [{ from: 'alice', to: 'ig', flow: 'media', dashed: true }],
        chips: [{ id: 'u', at: 'ig', text: 'photo + caption', flow: 'media' }],
        animate: [{ chip: 'u', path: ['alice', 'ig'] }],
        metrics: { 'ON ALICE’S PHONE': 'uploading', 'ON THE SERVERS': 'receiving', FOLLOWERS: '—' },
      },
    },
    {
      title: 'A post ID',
      badge: 'reported',
      body: [
        'Every post needs a unique ID that other records can point to. In 2012 Instagram’s engineers described their IDs: 64 bits built from the time, a shard number and a counter.',
        'Because the time comes first, sorting IDs roughly sorts posts by age, and many servers can make IDs at once without asking each other.',
      ],
      keyIdea: 'An ID that also tells you when.',
      scene: {
        show: all,
        dim: ['media', 'resize', 'graph', 'feed', 'bob'],
        links: [{ from: 'ig', to: 'posts' }],
        chips: [{ id: 'id', at: 'posts', text: 'time · shard · counter', flow: 'control' }],
        animate: [{ chip: 'id', path: ['ig', 'posts'] }],
        metrics: { 'ON ALICE’S PHONE': 'waiting', 'ON THE SERVERS': 'post ID made', FOLLOWERS: '—' },
      },
    },
    {
      title: 'The post record',
      badge: 'model',
      body: [
        'The post data gets a small record: the ID, Alice’s account, the time, the caption, the location and a pointer to each stored image.',
        'It is a few hundred bytes. Feeds, likes and comments all refer to this record by its ID; none of them copies the photo.',
      ],
      scene: {
        show: all,
        dim: ['media', 'resize', 'graph', 'feed', 'bob'],
        links: up,
        chips: [{ id: 'r', at: 'posts', text: 'post #1 · alice · caption', flow: 'request' }],
        animate: [{ chip: 'r', path: ['ig', 'posts'] }],
        focus: [{ id: 'posts', note: 'Small record, points to the images' }],
        metrics: { 'ON ALICE’S PHONE': 'waiting', 'ON THE SERVERS': 'record saved', FOLLOWERS: '—' },
      },
    },
    {
      title: 'Up to 1,080 pixels wide',
      badge: 'documented',
      body: [
        'Instagram says it keeps photos up to 1,080 pixels wide. A wider photo is scaled down; one narrower than 320 pixels is enlarged.',
        'Photos with an aspect ratio between 1.91:1 (wide) and 3:4 (tall) keep their resolution; others are cropped to fit.',
      ],
      table: {
        head: ['Alice uploads', 'Instagram keeps'],
        rows: [
          ['4,000 px wide', '1,080 px wide'],
          ['800 px wide', '800 px wide'],
          ['300 px wide', '320 px wide'],
        ],
      },
      scene: {
        show: all,
        dim: ['posts', 'graph', 'feed', 'bob'],
        links: up,
        chips: [{ id: 's', at: 'resize', text: '≤ 1080 px', flow: 'media' }],
        animate: [{ chip: 's', path: ['ig', 'resize'] }],
        focus: [{ id: 'resize', note: 'Scaled to fit the limits' }],
        metrics: { 'ON ALICE’S PHONE': 'waiting', 'ON THE SERVERS': 'resizing', FOLLOWERS: '—' },
      },
    },
    {
      title: 'The photo goes to the media store',
      badge: 'model',
      body: [
        'The resized photo, and the smaller copies made from it (lesson 2.2), go into a media store built for big files.',
        'Meta doesn’t publish which storage system holds Instagram’s photos today, so this course draws it as one box. The point is the split: small records in a database, big files somewhere else.',
      ],
      keyIdea: 'Records in a database, pictures in a file store.',
      scene: {
        show: all,
        dim: ['graph', 'feed', 'bob'],
        links: up,
        chips: [{ id: 'm', at: 'media', text: 'photo · sizes', flow: 'media' }],
        animate: [{ chip: 'm', path: ['resize', 'media'] }],
        metrics: { 'ON ALICE’S PHONE': 'posted ✓', 'ON THE SERVERS': 'record + files', FOLLOWERS: '—' },
      },
    },
    {
      title: 'Letting followers know',
      badge: 'model',
      body: [
        'Now the post has to reach feeds. The servers look up Alice’s followers in the social graph and make the new post ID a candidate for each of their feeds.',
        'Only the ID travels. How that works for an account with millions of followers is lesson 3.1.',
      ],
      scene: {
        show: all,
        dim: ['resize', 'media', 'alice'],
        links: [...tell!, { from: 'feed', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'f', at: 'feed', text: 'post #1', flow: 'request' }],
        animate: [{ chip: 'f', path: ['graph', 'ig', 'feed'] }],
        focus: [{ id: 'feed', note: 'A candidate for Bob’s feed' }],
        metrics: { 'ON ALICE’S PHONE': 'posted ✓', 'ON THE SERVERS': 'record + files', FOLLOWERS: 'post is a candidate' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Alice edits on her phone and uploads once. The servers give the post an ID, save a small record, keep the photo up to 1,080 pixels wide in a media store, and make the ID a candidate for followers’ feeds.',
      ],
      keyIdea: 'One upload; an ID, a record, some files.',
      scene: {
        show: all,
        links: [...up!, ...tell!],
        metrics: { 'ON ALICE’S PHONE': 'posted ✓', 'ON THE SERVERS': 'ID · record · files', FOLLOWERS: 'post is a candidate' },
      },
    },
  ],
}
