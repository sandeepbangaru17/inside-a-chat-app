import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const roll: ActorDef = { id: 'roll', kind: 'outside', label: 'Your own storage', sub: 'phone or computer', ...at(-3, 6.6) }
const all = ['alice', 'snap', 'memories', 'roll']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'memories' },
]

export const storageLimits: Lesson = {
  id: '6.3',
  title: 'Storage Limits',
  summary: 'Memories used to be unlimited. Now there is a free allowance, paid plans, and a grace period.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['USED', 'FREE ALLOWANCE', 'STATUS'],
  youWillLearn: [
    'How much Memories storage is free',
    'What happens if you are over the limit',
    'Why videos fill it so much faster than photos',
  ],
  actors: [cast.alice(-3, 3.2), cast.snap(-0.4, 2.6), cast.memories(2.4, 3.6), roll],
  steps: [
    {
      title: '5 GB free',
      badge: 'documented',
      body: [
        'Storing years of photos and videos for hundreds of millions of people costs a lot. In 2025 Snap introduced Memories Storage Plans: the first 5 GB of Memories are free.',
        'For many people that is plenty. For people who have saved snaps since the early days, it may not be.',
      ],
      scene: {
        show: all,
        dim: ['roll'],
        links: base,
        chips: [{ id: 'u', at: 'memories', text: '3.1 GB of 5 GB', flow: 'media' }],
        metrics: { USED: '3.1 GB', 'FREE ALLOWANCE': '5 GB', STATUS: 'within the limit' },
      },
    },
    {
      title: 'Paid plans for more',
      badge: 'documented',
      body: [
        'Above 5 GB, Snap announced paid plans: 100 GB on its own, 250 GB with Snapchat+, and 5 TB with Snapchat Platinum.',
        'Prices and plan sizes vary by country and change over time, so this course doesn’t quote them: check the app for today’s options.',
      ],
      scene: {
        show: all,
        dim: ['roll'],
        links: base,
        chips: [{ id: 'u', at: 'memories', text: '40 GB · paid plan', flow: 'media' }],
        metrics: { USED: '40 GB', 'FREE ALLOWANCE': '5 GB', STATUS: 'on a paid plan' },
      },
    },
    {
      title: 'Over the limit',
      badge: 'documented',
      body: [
        'People already over 5 GB got 12 months of temporary storage to decide: pay for a plan, delete some Memories, or download them.',
        'Later, Memories over a year old beyond your oldest 5 GB may be archived: still shown as thumbnails, but opening them needs a plan. Snap says none will be archived before January 2027, that it will warn you in the app first, and that it won’t delete them for not upgrading.',
      ],
      keyIdea: 'Not deleted, but archived: pay, prune or export.',
      scene: {
        show: all,
        links: [...base!, { from: 'alice', to: 'roll', flow: 'media', dashed: true }],
        chips: [{ id: 'e', at: 'roll', text: 'exported Memories', flow: 'media' }],
        animate: [{ chip: 'e', path: ['memories', 'snap', 'alice', 'roll'] }],
        focus: [{ id: 'memories', note: 'Then archived, not deleted' }],
        metrics: { USED: '12 GB', 'FREE ALLOWANCE': '5 GB', STATUS: 'temporary storage' },
      },
    },
    {
      title: 'Video is what fills it',
      badge: 'model',
      body: [
        'A phone photo is a few megabytes. A minute of video can be 50 to 100 MB or more. So 5 GB holds roughly 1,600 photos, or only about 80 minutes of video.',
        'If you are near the limit, your videos are almost certainly the reason.',
      ],
      table: {
        head: ['Item', 'Rough size', 'Fits in 5 GB'],
        rows: [
          ['Photo', '≈ 3 MB', '≈ 1,600'],
          ['1 min video', '≈ 60 MB', '≈ 80 minutes'],
        ],
      },
      scene: {
        show: all,
        dim: ['roll'],
        links: base,
        chips: [
          { id: 'p', at: 'memories', text: 'photos 0.4 GB', flow: 'media' },
          { id: 'v', at: 'memories', text: 'videos 4.4 GB', flow: 'danger' },
        ],
        metrics: { USED: '4.8 GB', 'FREE ALLOWANCE': '5 GB', STATUS: 'nearly full' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Keeping everything forever isn’t free for anyone. Memories now has a 5 GB free allowance and paid plans above it. Older Memories beyond the limit get archived rather than deleted.',
        'Exporting is always an option, but exported copies are yours to look after.',
      ],
      keyIdea: '“Kept until you delete it” now comes with a size limit.',
      scene: {
        show: all,
        links: [...base!, { from: 'alice', to: 'roll', dashed: true }],
        metrics: { USED: 'yours', 'FREE ALLOWANCE': '5 GB', STATUS: 'pay, prune or export' },
      },
    },
  ],
}
