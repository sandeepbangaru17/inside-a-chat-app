import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'bob', 'streaks']
const wire = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
  { from: 'snap', to: 'streaks', flow: 'control' as const, dashed: true },
]

export const streaks: Lesson = {
  id: '2.5',
  title: 'Streaks',
  summary: 'A count of days in a row, kept on the server, where both phones can trust it.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['STREAK', 'TODAY', 'KEPT BY'],
  youWillLearn: [
    'What counts towards a streak',
    'Why the counter lives on the server',
    'What the hourglass and Restore mean',
  ],
  actors: [cast.streaks(0, 0.2), cast.alice(-2.6, 3.4), cast.snap(0, 3), cast.bob(2.6, 3.4)],
  steps: [
    {
      title: 'Days in a row',
      badge: 'documented',
      body: [
        'A streak counts how many days in a row two friends have snapped back and forth: each sending the other at least one snap a day.',
        'Snap’s group-streak rules spell out that it has to be a photo or video snap, not a chat.',
      ],
      keyIdea: 'Both sides, every day.',
      scene: {
        show: all,
        links: wire,
        chips: [
          { id: 'a', at: 'bob', text: 'snap', flow: 'media' },
          { id: 'b', at: 'alice', text: 'snap', flow: 'media' },
        ],
        animate: [[{ chip: 'a', path: ['alice', 'snap', 'bob'] }, { chip: 'b', path: ['bob', 'snap', 'alice'] }]],
        bubbles: { alice: { text: 'Bob 🔥 12' } },
        metrics: { STREAK: '12 days', TODAY: 'both sent', 'KEPT BY': '—' },
      },
    },
    {
      title: 'The counter lives on the server',
      badge: 'model',
      body: [
        'Each snap already passes through Snap’s servers, so they can see who sent to whom and when. A counter for each pair of friends is kept there.',
        'If each phone kept its own count, they could disagree after a reinstall, a new phone, or an app that was offline. One counter on the server gives both phones the same number.',
      ],
      keyIdea: 'One shared counter, one shared truth.',
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'c', at: 'streaks', text: 'Alice + Bob: 13', flow: 'control' }],
        animate: [{ chip: 'c', path: ['snap', 'streaks'] }],
        focus: [{ id: 'streaks', note: 'Both phones read this' }],
        bubbles: { alice: { text: 'Bob 🔥 13' }, bob: { text: 'Alice 🔥 13' } },
        metrics: { STREAK: '13 days', TODAY: 'both sent', 'KEPT BY': 'Snap servers' },
      },
    },
    {
      title: 'The hourglass',
      badge: 'documented',
      body: [
        'One day Bob forgets. As the day runs out, an hourglass appears next to the streak: Snap’s sign that it is going to end soon.',
        'Snap doesn’t publish the exact timing. The servers know when each of them last sent a snap, so they can decide when to warn.',
      ],
      scene: {
        show: all,
        links: wire,
        dim: ['bob'],
        chips: [{ id: 'c', at: 'streaks', text: 'Bob: not yet today', flow: 'danger' }],
        bubbles: { alice: { text: 'Bob 🔥 13 ⌛' } },
        metrics: { STREAK: '13 days', TODAY: 'only Alice', 'KEPT BY': 'Snap servers' },
      },
    },
    {
      title: 'Lost, then restored',
      badge: 'documented',
      body: [
        'The day ends and the streak breaks. For a limited time, a Restore button may appear next to the chat.',
        'Snap’s support pages say the first restore is free and later ones cost money, with prices varying by country; subscribers to Snap’s paid plan get some restores included. These rules change, so check the app for the current terms.',
      ],
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'c', at: 'streaks', text: 'Alice + Bob: 13 → restore?', flow: 'control' }],
        bubbles: { alice: { text: 'Streak ended · Restore' } },
        metrics: { STREAK: 'ended', TODAY: '—', 'KEPT BY': 'Snap servers' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A streak is a counter of days in a row with snaps both ways. It is kept on Snap’s servers, which see every snap go by, so both phones always show the same number.',
        'Unlike the snaps that build it, the counter isn’t deleted after viewing: it has to remember yesterday.',
      ],
      keyIdea: 'The snaps disappear; the count of them doesn’t.',
      scene: {
        show: all,
        links: wire,
        chips: [{ id: 'c', at: 'streaks', text: 'Alice + Bob: 14', flow: 'control' }],
        bubbles: { alice: { text: 'Bob 🔥 14' }, bob: { text: 'Alice 🔥 14' } },
        metrics: { STREAK: '14 days', TODAY: 'both sent', 'KEPT BY': 'Snap servers' },
      },
    },
  ],
}
