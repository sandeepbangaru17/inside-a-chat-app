import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'story', 'direct', 'bob', 'archive', 'push']
const base: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'story' },
]

export const viewersRepliesHighlights: Lesson = {
  id: '4.3',
  title: 'Viewers, Replies and Highlights',
  summary: 'Watching a Story leaves a trace, replying starts a conversation, and a Highlight keeps a Story past its 24 hours.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['VIEWERS', 'REPLY GOES TO', 'STORY LASTS'],
  youWillLearn: [
    'Why the poster can see who watched',
    'Where a Story reply ends up',
    'How Highlights keep Stories on a profile',
  ],
  actors: [
    cast.story(-2.4, 0.2),
    cast.direct(0.2, -0.2),
    cast.archive(2.4, 0.2, { label: 'Highlights', sub: 'on Alice’s profile' }),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6),
    cast.push(0, 6.8),
  ],
  steps: [
    {
      title: 'Every view is recorded',
      badge: 'documented',
      body: [
        'Bob watches Alice’s Story. Instagram lets the person who posted a Story see who viewed it.',
        'For that to work, each view writes a small record next to the Story: who watched, and when. A post’s like is something you choose to give; a Story view is recorded just by watching.',
      ],
      keyIdea: 'Watching a Story is itself a write.',
      scene: {
        show: all,
        dim: ['direct', 'archive', 'push'],
        links: base,
        chips: [{ id: 'v', at: 'story', text: 'viewed by Bob', flow: 'control' }],
        animate: [{ chip: 'v', path: ['bob', 'ig', 'story'] }],
        metrics: { VIEWERS: 'Bob', 'REPLY GOES TO': '—', 'STORY LASTS': '24 hours' },
      },
    },
    {
      title: 'Alice reads the list',
      badge: 'model',
      body: [
        'Alice opens her Story and swipes up to see the viewers. Her app asks for the list stored next to that Story.',
        'Only Alice’s requests get the list; Bob’s request for the same Story returns the photo, not who else watched.',
      ],
      scene: {
        show: all,
        dim: ['direct', 'archive', 'push'],
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'story' }, { from: 'ig', to: 'alice', flow: 'response', dashed: true }],
        chips: [{ id: 'l', at: 'alice', text: 'seen by Bob + 41', flow: 'response' }],
        animate: [{ chip: 'l', path: ['story', 'ig', 'alice'] }],
        focus: [{ id: 'alice', note: 'Only the poster sees the list' }],
        metrics: { VIEWERS: 'Bob + 41', 'REPLY GOES TO': '—', 'STORY LASTS': '24 hours' },
      },
    },
    {
      title: 'Replying',
      badge: 'documented',
      body: [
        'Bob types a reply on the Story. Instagram treats a Story reply as a message: it goes through Direct into his chat with Alice.',
        'Alice gets a notification. The reply is a message now, so it follows message rules (Module 06), not Story rules.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'story'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'direct' }, { from: 'ig', to: 'push', dashed: true }, { from: 'push', to: 'alice', dashed: true }],
        chips: [
          { id: 'r', at: 'direct', text: '“Great view!” · re: Story', flow: 'request' },
          { id: 'n', at: 'alice', text: 'Bob replied', flow: 'response' },
        ],
        animate: [{ chip: 'r', path: ['bob', 'ig', 'direct'] }, { chip: 'n', path: ['ig', 'push', 'alice'] }],
        metrics: { VIEWERS: 'Bob + 41', 'REPLY GOES TO': 'Alice’s messages', 'STORY LASTS': '24 hours' },
      },
    },
    {
      title: 'Who can reply',
      badge: 'documented',
      body: [
        'Instagram lets Alice manage who can reply to her Story with a message.',
        'The setting is checked when a reply arrives, the same way the audience is checked when a Story is viewed.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'push'],
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'direct' }],
        chips: [{ id: 's', at: 'direct', text: 'who can reply', flow: 'control' }],
        animate: [{ chip: 's', path: ['alice', 'ig', 'direct'] }],
        metrics: { VIEWERS: '—', 'REPLY GOES TO': 'if allowed', 'STORY LASTS': '24 hours' },
      },
    },
    {
      title: 'Highlights',
      badge: 'documented',
      body: [
        'Alice adds the Story to a Highlight on her profile. Instagram says Stories disappear after 24 hours unless added to Highlights.',
        'In system terms the Highlight points to the Story and has no expiry time, so the 24-hour filter no longer hides it. Visitors to her profile can keep watching it.',
      ],
      keyIdea: 'A Highlight is a pointer with no deadline.',
      scene: {
        show: all,
        dim: ['direct', 'push'],
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'story' }, { from: 'story', to: 'archive', dashed: true }, { from: 'archive', to: 'bob', flow: 'media', dashed: true }],
        chips: [{ id: 'h', at: 'archive', text: 'Story → Highlight', flow: 'media' }],
        animate: [{ chip: 'h', path: ['story', 'archive'] }],
        metrics: { VIEWERS: '—', 'REPLY GOES TO': '—', 'STORY LASTS': 'until removed' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Viewing a Story writes a record the poster can read. A reply becomes a message in Direct. A Highlight points to a Story without an expiry time, so it stays on the profile.',
        'Next module: Reels, where most of what you see comes from accounts you don’t follow.',
      ],
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'direct' }, { from: 'story', to: 'archive', dashed: true }, { from: 'ig', to: 'push', dashed: true }],
        metrics: { VIEWERS: 'recorded', 'REPLY GOES TO': 'Direct', 'STORY LASTS': '24 h, or Highlight' },
      },
    },
  ],
}
