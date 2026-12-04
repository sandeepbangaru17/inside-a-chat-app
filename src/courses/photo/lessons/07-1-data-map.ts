import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['account', 'graph', 'posts', 'media', 'ig', 'story', 'direct', 'likes', 'deleted']
const wires: Scene['links'] = [
  { from: 'ig', to: 'account' },
  { from: 'ig', to: 'graph' },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'media', flow: 'media', dashed: true },
  { from: 'ig', to: 'story' },
  { from: 'ig', to: 'direct' },
  { from: 'ig', to: 'likes' },
  { from: 'ig', to: 'deleted', flow: 'danger', dashed: true },
]
const only = (...ids: string[]) => all.filter((a) => !ids.includes(a) && a !== 'ig')

export const dataMap: Lesson = {
  id: '7.1',
  title: 'The Data Map',
  summary: 'Every kind of thing you create on Instagram, where this course has drawn it, and how long Instagram says it lasts.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['DATA', 'WHERE', 'HOW LONG'],
  youWillLearn: [
    'Where each kind of content sits in the model',
    'Which things expire and which last until you act',
    'What the servers can read',
  ],
  actors: [
    cast.account(-2.6, 0.2),
    cast.graph(0, -0.2),
    cast.posts(2.6, 0.2),
    cast.media(-2.8, 3.6),
    cast.ig(-0.2, 3.4),
    cast.story(2.6, 3.6),
    cast.direct(-2.6, 6.8),
    cast.likes(0, 6.6),
    cast.deleted(2.6, 6.8),
  ],
  steps: [
    {
      title: 'One map',
      badge: 'model',
      body: [
        'The last six modules each followed one kind of data. Here they are together. Every box is a simplification: the real backend is many services in many data centres.',
        'For each box, ask three questions: what’s in it, who can see it, and when it goes away.',
      ],
      keyIdea: 'What, who, how long.',
      scene: {
        show: all,
        links: wires,
        focus: [{ id: 'ig', note: 'Everything goes through here' }],
        metrics: { DATA: 'everything', WHERE: 'nine boxes', 'HOW LONG': 'it depends' },
      },
    },
    {
      title: 'Your account and your graph',
      badge: 'model',
      body: [
        'The account holds your profile, contact details and birthday. The social graph holds who you follow, who follows you, follow requests, Close Friends, Favorites, blocks and restrictions.',
        'Both last as long as your account does. Module 09 covers what happens when you delete it.',
      ],
      scene: {
        show: all,
        dim: only('account', 'graph'),
        links: [{ from: 'ig', to: 'account' }, { from: 'ig', to: 'graph' }],
        focus: [{ id: 'graph', note: 'Follows · lists · blocks' }],
        metrics: { DATA: 'account + graph', WHERE: 'databases', 'HOW LONG': 'while the account exists' },
      },
    },
    {
      title: 'Posts and their pictures',
      badge: 'documented',
      body: [
        'A post is a small record (caption, tags, alt text, pointers) plus image or video files in several sizes.',
        'It lasts until you delete it. Archiving hides it but keeps it; deleting sends it to Recently Deleted first.',
      ],
      scene: {
        show: all,
        dim: only('posts', 'media'),
        links: [{ from: 'ig', to: 'posts' }, { from: 'ig', to: 'media', flow: 'media', dashed: true }],
        chips: [{ id: 'p', at: 'posts', text: 'post #1 → files', flow: 'media' }],
        metrics: { DATA: 'posts and Reels', WHERE: 'records + media store', 'HOW LONG': 'until you delete' },
      },
    },
    {
      title: 'Stories',
      badge: 'documented',
      body: [
        'A Story is shown for 24 hours, unless you add it to a Highlight. After that it moves to your Stories archive, unless you’ve turned the archive off.',
        'The view list sits with the Story. Instagram says public Stories in your archive are used to improve AI at Meta unless you delete them or go private.',
      ],
      scene: {
        show: all,
        dim: only('story', 'media'),
        links: [{ from: 'ig', to: 'story' }, { from: 'ig', to: 'media', flow: 'media', dashed: true }],
        focus: [{ id: 'story', note: '24 h on view, then archive' }],
        metrics: { DATA: 'Stories', WHERE: 'Story store', 'HOW LONG': '24 h shown, then archived' },
      },
    },
    {
      title: 'Messages',
      badge: 'documented',
      body: [
        'Chats live in Direct’s history so every device can load them. Messages stay until they’re unsent (deleting a chat only removes it from your own inbox); vanish mode and disappearing messages remove them sooner.',
        'Instagram chats are no longer end-to-end encrypted as of 8 May 2026, so this history is readable by Instagram’s systems (lesson 6.5).',
      ],
      keyIdea: 'Messages are server data too.',
      scene: {
        show: all,
        dim: only('direct'),
        links: [{ from: 'ig', to: 'direct' }],
        focus: [{ id: 'direct', note: 'Readable chat history' }],
        metrics: { DATA: 'messages', WHERE: 'Direct', 'HOW LONG': 'until unsent' },
      },
    },
    {
      title: 'Likes, comments and activity',
      badge: 'documented',
      body: [
        'Every like, comment, save, share, follow and view is a small record. Some are shown to others, like comments on a post; some aren’t shown publicly at all, like which posts you looked at.',
        'Instagram says your activity is the most important signal for ranking Feed, so these records are also how the app learns what to show you.',
      ],
      scene: {
        show: all,
        dim: only('likes', 'graph'),
        links: [{ from: 'ig', to: 'likes' }, { from: 'ig', to: 'graph' }],
        chips: [{ id: 'a', at: 'likes', text: 'Bob ♥ post #1', flow: 'control' }],
        metrics: { DATA: 'interactions', WHERE: 'activity records', 'HOW LONG': 'used for ranking' },
      },
    },
    {
      title: 'Recently Deleted',
      badge: 'documented',
      body: [
        'Deleting isn’t instant. Instagram keeps deleted posts in Recently Deleted for 30 days, and Stories that aren’t in your archive for up to 24 hours, so you can restore them.',
        'After that, they’re removed. Copies outside Instagram, like screenshots, were never on this map.',
      ],
      scene: {
        show: all,
        dim: only('deleted', 'posts', 'story'),
        links: [{ from: 'ig', to: 'deleted', flow: 'danger', dashed: true }, { from: 'posts', to: 'deleted', flow: 'danger', dashed: true }],
        chips: [{ id: 'd', at: 'deleted', text: 'post #2 · 30 days', flow: 'danger' }],
        animate: [{ chip: 'd', path: ['posts', 'deleted'] }],
        metrics: { DATA: 'deleted items', WHERE: 'Recently Deleted', 'HOW LONG': '30 days (Stories: 24 h)' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['The whole map, by kind:'],
      table: {
        head: ['Data', 'Who sees it', 'How long'],
        rows: [
          ['Post or Reel', 'followers, or anyone if public', 'until you delete it, then 30 days'],
          ['Story', 'followers, Close Friends or fewer', '24 h, then your archive'],
          ['Message', 'the chat, and Instagram’s systems', 'until unsent'],
          ['Likes, comments, views', 'some public, some private', 'used for ranking'],
        ],
      },
      scene: {
        show: all,
        links: wires,
        metrics: { DATA: 'everything', WHERE: 'many stores', 'HOW LONG': 'by kind' },
      },
    },
  ],
}
