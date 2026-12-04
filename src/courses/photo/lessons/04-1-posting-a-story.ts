import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'story', 'media', 'cdn', 'bob', 'archive']
const up: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'media', dashed: true },
  { from: 'ig', to: 'story' },
  { from: 'ig', to: 'media', flow: 'media', dashed: true },
]
const view: Scene['links'] = [
  { from: 'media', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
]

export const postingAStory: Lesson = {
  id: '4.1',
  title: 'Posting a Story',
  summary: 'A photo with a 24-hour clock on it. What “disappears” means for a Story, and where it goes afterwards.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['STORY', 'BOB SEES', 'KEPT IN'],
  youWillLearn: [
    'How a Story differs from a post in storage',
    'What happens at the 24-hour mark',
    'Where expired Stories are kept, and what Meta says it uses them for',
  ],
  actors: [
    cast.story(-2.4, 0.2),
    cast.media(0, -0.2),
    cast.cdn(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6),
    cast.archive(-1.2, 6.8, { sub: 'Alice’s Stories archive' }),
  ],
  steps: [
    {
      title: 'A post with an expiry time',
      badge: 'documented',
      body: [
        'Alice shares a photo to her Story. Instagram says Stories disappear from her profile, Feed and messages after 24 hours.',
        'Everything else works like a post: the photo is uploaded, resized and stored. The difference is a time limit written into the record.',
      ],
      keyIdea: 'A Story is a post with a deadline.',
      scene: {
        show: all,
        dim: ['cdn', 'bob', 'archive'],
        links: up,
        chips: [{ id: 's', at: 'story', text: 'story · ends in 24 h', flow: 'media' }],
        animate: [{ chip: 's', path: ['alice', 'ig', 'story'] }],
        metrics: { STORY: 'live', 'BOB SEES': '—', 'KEPT IN': 'Story store' },
      },
    },
    {
      title: 'The Story record',
      badge: 'model',
      body: [
        'The Story store holds a small record: the Story’s ID, Alice’s account, the time it was posted, who may see it, and pointers to the image in the media store.',
        'The expiry time is simply posting time plus 24 hours. Nothing has to happen at that moment for it to work, as step 4 shows.',
      ],
      scene: {
        show: all,
        dim: ['cdn', 'bob', 'archive', 'alice'],
        links: up,
        focus: [{ id: 'story', note: 'Posted 09:00 · ends 09:00 tomorrow' }],
        metrics: { STORY: 'live', 'BOB SEES': '—', 'KEPT IN': 'Story store' },
      },
    },
    {
      title: 'Bob taps her ring',
      badge: 'model',
      body: [
        'Bob opens the app and sees a ring around Alice’s picture in the row of Stories at the top. He taps it.',
        'The servers check the Story hasn’t expired and that Bob is allowed to see it, then send a link. The image comes from a CDN edge, like any photo.',
      ],
      scene: {
        show: all,
        dim: ['archive', 'alice'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'story' }, ...view!],
        chips: [{ id: 'v', at: 'bob', text: 'Alice’s Story', flow: 'media' }],
        animate: [{ chip: 'v', path: ['media', 'cdn', 'bob'] }],
        metrics: { STORY: 'live', 'BOB SEES': 'the Story', 'KEPT IN': 'Story store' },
      },
    },
    {
      title: '24 hours later',
      badge: 'model',
      body: [
        'The next day Bob’s app asks for Stories again. The servers compare each Story’s expiry time with the current time and leave Alice’s out. To Bob, it has disappeared.',
        'No alarm clock fires at the deadline: the check happens on every request, and cleanup can run later.',
      ],
      keyIdea: 'Expired means “filtered out”, checked on every request.',
      scene: {
        show: all,
        dim: ['alice', 'cdn', 'media'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'story' }],
        chips: [{ id: 'x', at: 'story', text: 'expired', flow: 'danger', erased: true }],
        bubbles: { bob: { text: 'No Story from Alice', muted: true } },
        metrics: { STORY: 'expired', 'BOB SEES': 'nothing', 'KEPT IN': '→ archive' },
      },
    },
    {
      title: 'The Stories archive',
      badge: 'documented',
      body: [
        'Gone for Bob doesn’t mean gone for Alice. Instagram saves her expired Stories to her Stories archive, which only she can see, unless she turns that archive off.',
        'From there she can look back at them, share one again or add it to a Highlight (lesson 4.3).',
      ],
      scene: {
        show: all,
        dim: ['bob', 'cdn'],
        links: [{ from: 'story', to: 'archive', dashed: true }, { from: 'alice', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'story' }],
        chips: [{ id: 'a', at: 'archive', text: 'Story · only Alice', flow: 'media' }],
        animate: [{ chip: 'a', path: ['story', 'archive'] }],
        focus: [{ id: 'archive', note: 'Kept, private to Alice' }],
        metrics: { STORY: 'archived', 'BOB SEES': 'nothing', 'KEPT IN': 'Alice’s archive' },
      },
    },
    {
      title: 'Archived Stories and AI',
      badge: 'documented',
      body: [
        'Instagram says archived Stories that were shared publicly are used to improve AI at Meta, unless Alice deletes them or her account is private.',
        'So “disappearing” describes what viewers see. The servers can keep a Story long after the 24 hours: in Alice’s archive, and for uses Meta describes in its own policies.',
      ],
      keyIdea: 'Gone from view is not gone from storage.',
      scene: {
        show: all,
        dim: ['bob', 'cdn', 'media'],
        links: [{ from: 'story', to: 'archive', dashed: true }, { from: 'ig', to: 'story' }],
        focus: [{ id: 'archive', note: 'Public + archived: used for AI' }],
        metrics: { STORY: 'archived', 'BOB SEES': 'nothing', 'KEPT IN': 'archive, until deleted' },
      },
    },
  ],
}
