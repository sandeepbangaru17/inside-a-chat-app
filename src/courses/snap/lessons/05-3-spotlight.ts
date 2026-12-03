import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const mods: ActorDef = { id: 'mods', kind: 'server', label: 'Human moderators', sub: 'review as views grow', glyph: 'user', ...at(-0.6, 0.2) }
const pub: ActorDef = { id: 'pub', kind: 'laptop', label: 'Publishers & creators', sub: 'Discover partners', ...at(-3.2, 6.6) }
const all = ['alice', 'snap', 'rank', 'mods', 'cdn', 'bob', 'carol', 'pub']
const up: Scene['links'] = [
  { from: 'alice', to: 'snap', flow: 'media', dashed: true },
  { from: 'snap', to: 'rank', dashed: true },
]
const out: Scene['links'] = [
  { from: 'rank', to: 'cdn', flow: 'media', dashed: true },
  { from: 'cdn', to: 'bob', flow: 'media', dashed: true },
  { from: 'cdn', to: 'carol', flow: 'media', dashed: true },
]

export const spotlight: Lesson = {
  id: '5.3',
  title: 'Spotlight and Discover',
  summary: 'Public videos for people you don’t know: reviewed by machines, then people, and ranked for each viewer.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['KEPT', 'REVIEW', 'REACH'],
  youWillLearn: [
    'How Spotlight differs from Stories',
    'How a video is reviewed before it reaches many people',
    'Which signals Snap says it uses to rank videos',
  ],
  actors: [
    cast.alice(-3.2, 3.2, { label: "Alice's phone" }),
    cast.snap(-1.2, 3),
    cast.rank(1.4, 1.6),
    mods,
    cast.cdn(2, 4.4),
    cast.bob(1, 7, { label: "A viewer's phone" }),
    cast.carol(3.6, 6.6, { label: 'Another viewer' }),
    pub,
  ],
  steps: [
    {
      title: 'Spotlight: public and kept',
      badge: 'documented',
      body: [
        'Spotlight is Snapchat’s feed of short public videos, shown to people who don’t follow you. Alice submits a video to it.',
        'Unlike a snap or a Story, a Spotlight submission is stored on Snap’s servers until she deletes it.',
      ],
      keyIdea: 'Spotlight is the opposite of a snap: public and kept.',
      scene: {
        show: all,
        dim: ['rank', 'mods', 'cdn', 'bob', 'carol', 'pub'],
        links: [{ from: 'alice', to: 'snap', flow: 'media', dashed: true }],
        chips: [{ id: 'v', at: 'snap', text: 'Spotlight video', flow: 'media' }],
        animate: [{ chip: 'v', path: ['alice', 'snap'] }],
        metrics: { KEPT: 'until Alice deletes it', REVIEW: '—', REACH: '0' },
      },
    },
    {
      title: 'Machines look first',
      badge: 'documented',
      body: [
        'Before a public video is recommended widely, it has to meet Snap’s content guidelines for recommendation.',
        'Snap says content is first reviewed automatically, by AI and other technology, which can catch clear problems at a scale no team of people could.',
      ],
      scene: {
        show: all,
        dim: ['mods', 'cdn', 'bob', 'carol', 'pub'],
        links: up,
        chips: [{ id: 'v', at: 'rank', text: 'auto check ✓', flow: 'control' }],
        animate: [{ chip: 'v', path: ['snap', 'rank'] }],
        focus: [{ id: 'rank', note: 'Automated review' }],
        metrics: { KEPT: 'until Alice deletes it', REVIEW: 'automated', REACH: 'small' },
      },
    },
    {
      title: 'People look as it grows',
      badge: 'documented',
      body: [
        'As a video gains views, the stakes rise. Snap says that once content reaches a certain number of views, it is reviewed by human moderators.',
        'Review grows with reach: a video seen by a handful of people gets less scrutiny than one about to be seen by millions.',
      ],
      keyIdea: 'The wider the reach, the closer the review.',
      scene: {
        show: all,
        dim: ['pub'],
        links: [...up!, { from: 'rank', to: 'mods', flow: 'control', dashed: true }, ...out!],
        chips: [{ id: 'm', at: 'mods', text: 'human review ✓', flow: 'control' }],
        animate: [{ chip: 'm', path: ['rank', 'mods'] }],
        focus: [{ id: 'mods', note: 'After enough views' }],
        metrics: { KEPT: 'until Alice deletes it', REVIEW: 'automated + human', REACH: 'growing' },
      },
    },
    {
      title: 'A different feed for everyone',
      badge: 'documented',
      body: [
        'No two people see the same Spotlight. For each viewer, a ranking system picks which videos to show next, based on what that person is likely to enjoy.',
        'The videos it picks are then delivered like Stories, with content partners bringing them close to viewers.',
      ],
      scene: {
        show: all,
        dim: ['pub'],
        links: [...up!, ...out!],
        chips: [
          { id: 'b', at: 'bob', text: 'Alice’s video', flow: 'media' },
          { id: 'c', at: 'carol', text: 'a cooking clip', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['rank', 'cdn', 'bob'] }, { chip: 'c', path: ['rank', 'cdn', 'carol'] }]],
        metrics: { KEPT: 'until Alice deletes it', REVIEW: 'passed', REACH: 'per viewer' },
      },
    },
    {
      title: 'What ranking listens to',
      badge: 'documented',
      body: [
        'Snap publishes the main signals: how long you watch and whether you finish, whether you tap favourite, subscribe, share or comment, and whether you hide or report something.',
        'It also uses things like your country, language, age and gender. Skipping quickly counts as a sign you weren’t interested.',
      ],
      table: {
        head: ['Signal', 'Means'],
        rows: [
          ['watch time, finished', 'interest'],
          ['favourite, subscribe, share, comment', 'strong interest'],
          ['hide, report, quick skip', 'not for me'],
        ],
      },
      scene: {
        show: all,
        dim: ['pub', 'mods'],
        links: [...out!, { from: 'bob', to: 'rank', flow: 'response', dashed: true }],
        chips: [{ id: 's', at: 'rank', text: 'watched 100% · shared', flow: 'response' }],
        animate: [{ chip: 's', path: ['bob', 'cdn', 'rank'] }],
        metrics: { KEPT: 'until Alice deletes it', REVIEW: 'passed', REACH: 'shaped by signals' },
      },
    },
    {
      title: 'Discover',
      badge: 'documented',
      body: [
        'Discover is the other public section: Stories and Shows from publishers, media companies and creators that Snap partners with.',
        'Partner content is held to higher standards: Snap says publisher Stories and Shows face stricter safety rules.',
      ],
      scene: {
        show: all,
        dim: ['alice', 'mods'],
        links: [{ from: 'pub', to: 'snap', flow: 'media', dashed: true }, { from: 'snap', to: 'rank', dashed: true }, ...out!],
        chips: [{ id: 'p', at: 'bob', text: 'news Show', flow: 'media' }],
        animate: [{ chip: 'p', path: ['pub', 'snap', 'rank', 'cdn', 'bob'] }],
        focus: [{ id: 'pub', note: 'Partners and creators' }],
        metrics: { KEPT: 'per partner', REVIEW: 'curated', REACH: 'wide' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Spotlight and Discover are the public, kept side of the app. Videos pass automated review, then human review as they grow, and a ranking system chooses what each person sees from signals Snap publishes.',
      ],
      keyIdea: 'Private snaps vanish; public videos are reviewed, ranked and kept.',
      scene: {
        show: all,
        links: [...up!, { from: 'rank', to: 'mods', dashed: true }, ...out!, { from: 'pub', to: 'snap', dashed: true }],
        metrics: { KEPT: 'until deleted', REVIEW: 'machines, then people', REACH: 'ranked per viewer' },
      },
    },
  ],
}
