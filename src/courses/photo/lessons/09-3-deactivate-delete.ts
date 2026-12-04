import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'account', 'posts', 'media', 'deleted', 'archive', 'bob']
const core: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'control', dashed: true },
  { from: 'ig', to: 'account' },
]

export const deactivateDelete: Lesson = {
  id: '9.3',
  title: 'Deactivate or Delete',
  summary: 'Taking a break hides your account; deleting it starts a process that takes weeks to finish and doesn’t reach every copy.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['ACCOUNT', 'BOB SEES', 'STILL STORED'],
  youWillLearn: [
    'The difference between deactivating and deleting',
    'The timeline Instagram gives for deletion',
    'What can remain after deletion',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.posts(0, -0.2),
    cast.media(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6),
    cast.deleted(-1.6, 6.8, { label: 'Deletion queue', sub: 'waiting, then erasing' }),
    cast.archive(1.4, 6.8, { label: 'Backups', sub: 'copies kept for a while' }),
  ],
  steps: [
    {
      title: 'Deactivating: a pause',
      badge: 'documented',
      body: [
        'Alice wants a break. Instagram lets her temporarily deactivate her account: her profile, photos, comments and likes are hidden until she logs back in.',
        'Nothing is erased. It is a flag on her account, checked like “private” is.',
      ],
      scene: {
        show: all,
        dim: ['deleted', 'archive', 'media'],
        links: [...core!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'd', at: 'account', text: 'deactivated', flow: 'control' }],
        animate: [{ chip: 'd', path: ['alice', 'ig', 'account'] }],
        bubbles: { bob: { text: 'User not found', muted: true } },
        metrics: { ACCOUNT: 'deactivated', 'BOB SEES': 'nothing', 'STILL STORED': 'everything' },
      },
    },
    {
      title: 'Requesting deletion',
      badge: 'documented',
      body: [
        'Deleting is different. Alice has to do it herself, while logged in: Instagram says it can’t delete a profile for someone.',
        'After she asks, there is a period when she can still cancel. Instagram says the number of days varies by region.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'media', 'posts'],
        links: [...core!, { from: 'account', to: 'deleted', flow: 'danger', dashed: true }],
        chips: [{ id: 'q', at: 'deleted', text: 'delete Alice · can cancel', flow: 'danger' }],
        animate: [{ chip: 'q', path: ['alice', 'ig', 'account', 'deleted'] }],
        metrics: { ACCOUNT: 'deletion requested', 'BOB SEES': 'nothing', 'STILL STORED': 'everything' },
      },
    },
    {
      title: 'Permanently deleted',
      badge: 'documented',
      body: [
        'Instagram says that 30 days after the request, the profile and all its information are permanently deleted: profile, photos, videos, comments, likes and followers.',
        'From then on there’s no cancelling and no export: the download tool from lesson 9.2 is gone too.',
      ],
      keyIdea: 'Download first, then delete.',
      scene: {
        show: all,
        dim: ['archive', 'bob'],
        links: [{ from: 'deleted', to: 'account', flow: 'danger', dashed: true }, { from: 'deleted', to: 'posts', flow: 'danger', dashed: true }, { from: 'deleted', to: 'media', flow: 'danger', dashed: true }],
        chips: [
          { id: 'a', at: 'account', text: 'profile', flow: 'danger', erased: true },
          { id: 'p', at: 'posts', text: 'posts', flow: 'danger', erased: true },
          { id: 'm', at: 'media', text: 'photos', flow: 'danger', erased: true },
        ],
        metrics: { ACCOUNT: 'deleting', 'BOB SEES': 'nothing', 'STILL STORED': 'being erased' },
      },
    },
    {
      title: 'Up to 90 days to finish',
      badge: 'documented',
      body: [
        'Instagram says the deletion process can take up to 90 days to complete once it has begun.',
        'Remember why: Alice’s data is spread over many stores and shards, and each has to be found and erased. Like the export, it is careful background work.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'bob', 'alice'],
        links: [{ from: 'deleted', to: 'posts', flow: 'danger', dashed: true }, { from: 'deleted', to: 'media', flow: 'danger', dashed: true }],
        focus: [{ id: 'deleted', note: 'Erasing store by store' }],
        metrics: { ACCOUNT: 'deleting', 'BOB SEES': 'nothing', 'STILL STORED': 'less each day' },
      },
    },
    {
      title: 'Backups and legal reasons',
      badge: 'documented',
      body: [
        'Instagram says copies of content may remain in backup storage after the 90 days, and that it may keep information for things such as legal issues, terms violations or harm prevention.',
        'And copies other people made, like Bob’s screenshot, were never Instagram’s to delete.',
      ],
      keyIdea: 'Deleted from the app is not deleted from everywhere.',
      scene: {
        show: all,
        dim: ['account', 'posts', 'alice'],
        links: [{ from: 'media', to: 'archive', dashed: true }],
        chips: [{ id: 'b', at: 'archive', text: 'backup copy', flow: 'media' }],
        focus: [{ id: 'archive', note: 'May remain after 90 days' }],
        metrics: { ACCOUNT: 'deleted', 'BOB SEES': 'his own copies', 'STILL STORED': 'backups, legal holds' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Pause or delete:'],
      table: {
        head: ['', 'Deactivate', 'Delete'],
        rows: [
          ['Visible to others', 'no, until you log back in', 'no'],
          ['Can undo', 'yes, by logging in', 'only during the cancel period'],
          ['Erased', 'nothing', 'everything, within up to 90 days'],
          ['May remain', 'everything', 'backups, legal holds, others’ copies'],
        ],
      },
      scene: {
        show: all,
        links: [...core!, { from: 'account', to: 'deleted', flow: 'danger', dashed: true }, { from: 'media', to: 'archive', dashed: true }],
        metrics: { ACCOUNT: 'paused or deleted', 'BOB SEES': 'nothing', 'STILL STORED': 'see table' },
      },
    },
  ],
}
