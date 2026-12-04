import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'posts', 'archive', 'deleted', 'media', 'cdn', 'bob', 'outside']
const core: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'control', dashed: true },
  { from: 'ig', to: 'posts' },
]

export const editArchiveDelete: Lesson = {
  id: '2.4',
  title: 'Edit, Archive, Delete',
  summary: 'Three ways to change a post after sharing it, and what each one really does to the stored copies.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['POST', 'BOB SEES', 'COPIES'],
  youWillLearn: [
    'The difference between archiving and deleting',
    'What Recently Deleted keeps, and for how long',
    'Which copies Instagram can’t take back',
  ],
  actors: [
    cast.archive(-2.4, 0.2),
    cast.posts(0, -0.2),
    cast.deleted(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.media(2.6, 3.4),
    cast.outside(-2.4, 6.8),
    cast.bob(0.2, 6.8),
    cast.cdn(2.6, 6.6),
  ],
  steps: [
    {
      title: 'Editing a post',
      badge: 'documented',
      body: [
        'Instagram lets Alice edit a post’s caption and alt text after sharing it. The edit updates the post record, and the next time Bob loads the post he sees the new text.',
        'Instagram doesn’t say whether the stored photo itself can ever be swapped, so this course doesn’t claim either way.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'deleted', 'outside', 'media', 'cdn'],
        links: [...core!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'e', at: 'posts', text: 'new caption', flow: 'control' }],
        animate: [{ chip: 'e', path: ['alice', 'ig', 'posts'] }],
        metrics: { POST: 'edited', 'BOB SEES': 'new caption', COPIES: 'unchanged' },
      },
    },
    {
      title: 'Archive: hidden, not gone',
      badge: 'documented',
      body: [
        'Instagram says archiving a post hides it so only Alice can see it. She can show it on her profile again later, with its likes and comments.',
        'In system terms, nothing is deleted: the record gets a flag that hides it from everyone else.',
      ],
      keyIdea: 'Archive changes who can see it, not whether it exists.',
      scene: {
        show: all,
        dim: ['deleted', 'outside', 'cdn', 'media'],
        links: [...core!, { from: 'posts', to: 'archive', dashed: true }],
        chips: [{ id: 'a', at: 'archive', text: 'post #1 · only Alice', flow: 'control' }],
        animate: [{ chip: 'a', path: ['alice', 'ig', 'posts', 'archive'] }],
        bubbles: { bob: { text: 'Post gone from profile', muted: true } },
        metrics: { POST: 'archived', 'BOB SEES': 'nothing', COPIES: 'all kept' },
      },
    },
    {
      title: 'Delete: Recently Deleted',
      badge: 'documented',
      body: [
        'Alice deletes another post. Instagram says deleted posts go to Recently Deleted, where they stay for 30 days.',
        'Nobody else can see it there. Alice still can, in case she changes her mind.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'outside', 'cdn', 'media'],
        links: [...core!, { from: 'posts', to: 'deleted', flow: 'danger', dashed: true }],
        chips: [{ id: 'd', at: 'deleted', text: 'post #2 · 30 days', flow: 'danger' }],
        animate: [{ chip: 'd', path: ['alice', 'ig', 'posts', 'deleted'] }],
        focus: [{ id: 'deleted', note: 'Kept 30 days, visible only to Alice' }],
        metrics: { POST: 'in Recently Deleted', 'BOB SEES': 'nothing', COPIES: 'kept for now' },
      },
    },
    {
      title: 'Restoring',
      badge: 'documented',
      body: [
        'Within those 30 days Alice can restore the post. When it launched Recently Deleted in 2021, Instagram said it would first ask her to verify she is the rightful account holder, so that someone who gets into her account can’t quietly undo or finish her deletions.',
        'The restored post returns to her profile.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'outside', 'cdn', 'media'],
        links: [...core!, { from: 'deleted', to: 'posts', flow: 'control', dashed: true }],
        chips: [{ id: 'r', at: 'posts', text: 'post #2 restored', flow: 'control' }],
        animate: [{ chip: 'r', path: ['deleted', 'posts'] }],
        metrics: { POST: 'restored', 'BOB SEES': 'the post again', COPIES: 'kept' },
      },
    },
    {
      title: 'After 30 days',
      badge: 'documented',
      body: [
        'If Alice does nothing, Instagram says the post is removed from Recently Deleted after 30 days. Stories that aren’t in her archive stay there for up to 24 hours.',
        'In this model, removal deletes the record and the photo files in every size. Meta doesn’t publish exactly how its storage carries that out.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'outside', 'bob'],
        links: [{ from: 'deleted', to: 'media', flow: 'danger', dashed: true }],
        chips: [
          { id: 'x', at: 'deleted', text: 'post #2', flow: 'danger', erased: true },
          { id: 'y', at: 'media', text: 'photo files', flow: 'danger', erased: true },
        ],
        metrics: { POST: 'deleted', 'BOB SEES': 'nothing', COPIES: 'removed from Instagram' },
      },
    },
    {
      title: 'Copies Instagram doesn’t control',
      badge: 'model',
      body: [
        'Cached copies at CDN edges expire and are dropped over time. Anything that left the app is different.',
        'If Bob screenshotted the post, saved it with another app or reposted it elsewhere, that copy lives on his phone or another service. Deleting the post can’t reach it.',
      ],
      keyIdea: 'Delete removes Instagram’s copies, not everyone’s.',
      scene: {
        show: all,
        dim: ['archive', 'deleted', 'posts'],
        links: [{ from: 'media', to: 'cdn', flow: 'media', dashed: true }, { from: 'cdn', to: 'bob', flow: 'media', dashed: true }, { from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 's', at: 'outside', text: 'screenshot', flow: 'danger' }],
        animate: [{ chip: 's', path: ['bob', 'outside'] }],
        focus: [{ id: 'outside', note: 'Out of Instagram’s reach' }],
        metrics: { POST: 'deleted', 'BOB SEES': 'his own copy', COPIES: 'one outside' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Each action changes something different.'],
      table: {
        head: ['Action', 'Who can see it', 'What is kept'],
        rows: [
          ['Edit caption', 'everyone who could before', 'the post, with new text'],
          ['Archive', 'only Alice', 'everything'],
          ['Delete', 'only Alice, for 30 days', 'then removed'],
          ['Screenshot', 'whoever has it', 'outside Instagram'],
        ],
      },
      scene: {
        show: all,
        links: [...core!, { from: 'posts', to: 'archive', dashed: true }, { from: 'posts', to: 'deleted', flow: 'danger', dashed: true }],
        metrics: { POST: 'edit · archive · delete', 'BOB SEES': 'depends', COPIES: 'outside copies remain' },
      },
    },
  ],
}
