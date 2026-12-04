import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'account', 'posts', 'media', 'direct', 'archive']
const gather: Scene['links'] = [
  { from: 'ig', to: 'account' },
  { from: 'ig', to: 'posts' },
  { from: 'ig', to: 'media', flow: 'media', dashed: true },
  { from: 'ig', to: 'direct' },
  { from: 'ig', to: 'archive', flow: 'media', dashed: true },
]

export const download: Lesson = {
  id: '9.2',
  title: 'Download Your Information',
  summary: 'You can ask for a copy of what Instagram holds about you. Why it can take days, and why the link expires.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['REQUEST', 'STATUS', 'LINK'],
  youWillLearn: [
    'Where to ask for your data',
    'Why an export takes time',
    'How long the download stays available',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.posts(0, -0.2),
    cast.media(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.direct(2.6, 3.6),
    cast.archive(-0.4, 6.8, { label: 'Your export', sub: 'ready for 4 days' }),
  ],
  steps: [
    {
      title: 'Asking for a copy',
      badge: 'documented',
      body: [
        'Alice opens Accounts Centre, then “Your information and permissions”, then “Export your information”, and creates an export.',
        'She can choose a date range, a format, which email address to notify, and the media quality.',
      ],
      scene: {
        show: all,
        dim: ['posts', 'media', 'direct', 'archive'],
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'account' }],
        chips: [{ id: 'r', at: 'ig', text: 'export · all time · high quality', flow: 'request' }],
        animate: [{ chip: 'r', path: ['alice', 'ig'] }],
        metrics: { REQUEST: 'created', STATUS: 'queued', LINK: '—' },
      },
    },
    {
      title: 'Gathering from everywhere',
      badge: 'model',
      body: [
        'Alice’s data isn’t in one place: her profile, posts, photo files, messages, comments and activity sit in different stores and shards (Module 07).',
        'A background job visits each one, collects her records, and packages them. For a long-time user with years of photos and videos, that is a lot of copying.',
      ],
      keyIdea: 'One request, many stores.',
      scene: {
        show: all,
        dim: ['alice'],
        links: gather,
        chips: [{ id: 'g', at: 'archive', text: 'posts · media · chats', flow: 'media' }],
        animate: [{ chip: 'g', path: ['posts', 'ig', 'archive'] }],
        metrics: { REQUEST: 'in progress', STATUS: 'gathering', LINK: '—' },
      },
    },
    {
      title: 'Up to 30 days',
      badge: 'documented',
      body: [
        'Instagram says it may take up to 30 days to email Alice an export link.',
        'Exports are bulk background work, so they can be queued and run when there’s spare capacity, rather than competing with live feed requests.',
      ],
      scene: {
        show: all,
        dim: ['account', 'posts', 'media', 'direct'],
        links: [{ from: 'ig', to: 'alice', flow: 'response', dashed: true }, { from: 'ig', to: 'archive', flow: 'media', dashed: true }],
        chips: [{ id: 'e', at: 'alice', text: 'Your export is ready', flow: 'response' }],
        animate: [{ chip: 'e', path: ['archive', 'ig', 'alice'] }],
        metrics: { REQUEST: 'done', STATUS: 'ready', LINK: 'emailed' },
      },
    },
    {
      title: 'Four days to download',
      badge: 'documented',
      body: [
        'Once it’s ready, Alice has four days to download it from Available downloads. Instagram describes the export as password-protected, so only she can get it.',
        'A short window limits how long a complete copy of her account sits ready for anyone who might get into her login.',
      ],
      keyIdea: 'A full copy is valuable, so it expires.',
      scene: {
        show: all,
        dim: ['account', 'posts', 'media', 'direct'],
        links: [{ from: 'archive', to: 'ig', flow: 'media', dashed: true }, { from: 'ig', to: 'alice', flow: 'media', dashed: true }],
        chips: [{ id: 'd', at: 'alice', text: 'download · password', flow: 'media' }],
        animate: [{ chip: 'd', path: ['archive', 'ig', 'alice'] }],
        focus: [{ id: 'archive', note: 'Expires after 4 days' }],
        metrics: { REQUEST: 'done', STATUS: 'downloading', LINK: '4 days' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'Ask in Accounts Centre, choose what and how much, wait up to 30 days while a job gathers your data from many stores, then download it within four days. Download before deleting your account: afterwards, the export tool is gone too.',
      ],
      scene: {
        show: all,
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, ...gather!],
        metrics: { REQUEST: 'any time', STATUS: 'up to 30 days', LINK: '4 days' },
      },
    },
  ],
}
