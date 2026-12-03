import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'bob', 'carol', 'snap', 'media', 'memories', 'queue']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', flow: 'media', dashed: true },
  { from: 'carol', to: 'snap', flow: 'media', dashed: true },
  { from: 'snap', to: 'bob', flow: 'media', dashed: true },
  { from: 'snap', to: 'media' },
  { from: 'snap', to: 'queue' },
  { from: 'snap', to: 'memories' },
]

export const numbers: Lesson = {
  id: '10.1',
  title: 'Numbers that Matter',
  summary: 'How many people, how many snaps, and how much data: the numbers that shape the design.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['DAILY USERS', 'SNAPS / DAY', 'BYTES / DAY'],
  youWillLearn: [
    'Snap’s published user and snap counts',
    'How to turn them into per-second and per-day estimates',
    'Why deleting by default matters at this size',
  ],
  actors: [
    cast.alice(-3.2, 2.2),
    cast.carol(-3, 5.2, { label: "Carol's phone" }),
    cast.snap(0, 3.4),
    cast.bob(3.4, 4.2, { label: "Bob's phone" }),
    cast.media(0.4, 0.2),
    cast.queue(3.4, 0.6),
    cast.memories(0.6, 7),
  ],
  steps: [
    {
      title: 'People',
      badge: 'documented',
      body: [
        'In its results for the third quarter of 2026, Snap reported 495 million daily active users and 977 million monthly active users, both up 4% on a year earlier.',
        'Roughly half the people who use Snapchat in a month open it on any given day.',
      ],
      scene: {
        show: all,
        dim: ['media', 'queue', 'memories'],
        links: base!.slice(0, 3),
        metrics: { 'DAILY USERS': '495 M', 'SNAPS / DAY': '—', 'BYTES / DAY': '—' },
      },
    },
    {
      title: 'Snaps',
      badge: 'documented',
      body: [
        'Snap says nearly 2 trillion snaps were sent in 2025. Divided by 365, that is about 5.5 billion a day.',
        'Per daily user, that is around 11 snaps a day.',
      ],
      keyIdea: 'About 5.5 billion snaps a day.',
      scene: {
        show: all,
        dim: ['memories'],
        links: base,
        chips: [
          { id: 'a', at: 'queue', text: 'snap', flow: 'media' },
          { id: 'c', at: 'bob', text: 'snap', flow: 'media' },
        ],
        animate: [{ chip: 'a', path: ['alice', 'snap', 'queue'] }, { chip: 'c', path: ['carol', 'snap', 'bob'] }],
        metrics: { 'DAILY USERS': '495 M', 'SNAPS / DAY': '≈ 5.5 B', 'BYTES / DAY': '—' },
      },
    },
    {
      title: 'Bytes',
      badge: 'model',
      body: [
        'Snap doesn’t publish an average snap size. Assume about 1 MB, between a compressed photo and a short video.',
        '5.5 billion × 1 MB is about 5.5 petabytes uploaded a day, and roughly the same again downloaded by recipients. That estimate is only as good as the 1 MB guess.',
      ],
      table: {
        head: ['Quantity', 'Estimate'],
        rows: [
          ['Snaps a day', '5.5 billion'],
          ['Size each (assumed)', '1 MB'],
          ['Uploaded a day', '≈ 5.5 PB'],
        ],
      },
      scene: {
        show: all,
        dim: ['memories'],
        links: base,
        focus: [{ id: 'media', note: '≈ 5.5 PB in a day' }],
        metrics: { 'DAILY USERS': '495 M', 'SNAPS / DAY': '≈ 5.5 B', 'BYTES / DAY': '≈ 5.5 PB (est.)' },
      },
    },
    {
      title: 'Why deleting is cheaper',
      badge: 'reported',
      body: [
        'If every snap were kept, 5.5 PB a day would add up to about 2 exabytes a year. Because opened snaps are deleted, most of that space is reused within days.',
        'What is kept still adds up: an AWS case study says Snap moved more than 2 exabytes of stored data to a cheaper archive storage class in 2022.',
      ],
      keyIdea: 'Deleting by default keeps the store small.',
      scene: {
        show: all,
        links: base,
        chips: [
          { id: 'x', at: 'media', text: 'opened snaps', flow: 'danger', erased: true },
          { id: 'm', at: 'memories', text: '> 2 EB saved', flow: 'media' },
        ],
        metrics: { 'DAILY USERS': '495 M', 'SNAPS / DAY': '≈ 5.5 B', 'BYTES / DAY': 'mostly deleted' },
      },
    },
    {
      title: 'Per second',
      badge: 'model',
      body: [
        'A day has 86,400 seconds, so 5.5 billion snaps is about 64,000 a second on average.',
        'Traffic isn’t flat. Evenings and holidays bring peaks well above the average, though users spread across time zones smooth it out. Servers are sized for the peak, not the average.',
      ],
      scene: {
        show: all,
        dim: ['memories'],
        links: base,
        focus: [{ id: 'snap', note: '≈ 64 k snaps/s average' }],
        metrics: { 'DAILY USERS': '495 M', 'SNAPS / DAY': '≈ 64 k / s', 'BYTES / DAY': '≈ 5.5 PB (est.)' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'About 500 million people a day send about 5.5 billion snaps: tens of thousands a second and petabytes a day.',
        'At that size, every design choice in this course matters: fetch on demand, delete on open, keep only what users choose to keep.',
      ],
      keyIdea: 'Big numbers make deleting a design decision, not just a feature.',
      scene: {
        show: all,
        links: base,
        metrics: { 'DAILY USERS': '495 M', 'SNAPS / DAY': '≈ 5.5 B', 'BYTES / DAY': '≈ 5.5 PB (est.)' },
      },
    },
  ],
}
