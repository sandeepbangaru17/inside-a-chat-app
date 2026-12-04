import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['bob', 'ig', 'cache', 'shardA', 'shardB', 'cdn', 'media']
const app = cast.ig
const req: Scene['links'] = [
  { from: 'bob', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'cache', flow: 'read', dashed: true },
  { from: 'ig', to: 'shardA' },
  { from: 'ig', to: 'shardB' },
]

export const insideTheServers: Lesson = {
  id: '7.2',
  title: 'Inside the Servers',
  summary: 'Python web servers, a database split into shards, IDs that say where data lives, and caches in front of it all, as Instagram’s engineers have described them over the years.',
  minutes: 8,
  level: 'Advanced',
  metrics: ['LAYER', 'DESCRIBED', 'IDEA'],
  youWillLearn: [
    'Why many identical web servers can serve anyone',
    'How sharding splits a database, and how IDs point to a shard',
    'Which parts of this picture are dated',
  ],
  actors: [
    cast.shardA(-2.2, 0.2),
    cast.shardB(1.4, 0),
    cast.bob(-3, 3.6),
    app(-0.4, 3.4, { label: 'App servers', sub: 'Python · Django' }),
    cast.cache(2.6, 3.6),
    cast.media(-1.6, 6.8),
    cast.cdn(1.4, 6.8),
  ],
  steps: [
    {
      title: 'Many identical servers',
      badge: 'model',
      body: [
        'Bob’s request lands on one of a huge number of app servers. They’re interchangeable: none keeps Bob’s data in its own memory between requests, so any of them can answer him.',
        'That makes them easy to add when traffic grows and safe to lose when one fails. The data lives behind them.',
      ],
      keyIdea: 'Keep the servers forgetful and the data elsewhere.',
      scene: {
        show: all,
        dim: ['cache', 'shardA', 'shardB', 'media', 'cdn'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }],
        chips: [{ id: 'q', at: 'ig', text: 'GET feed', flow: 'request' }],
        animate: [{ chip: 'q', path: ['bob', 'ig'] }],
        metrics: { LAYER: 'app servers', DESCRIBED: '—', IDEA: 'stateless' },
      },
    },
    {
      title: 'Python and Django',
      badge: 'reported',
      body: [
        'In 2022 Meta’s engineers wrote that Instagram runs one of the world’s largest deployments of Django, a Python web framework.',
        'To make that Python faster they built Cinder, which they describe as their Python runtime, a fork of the standard CPython. At this scale a small speed-up saves a lot of servers.',
      ],
      scene: {
        show: all,
        dim: ['cache', 'shardA', 'shardB', 'media', 'cdn', 'bob'],
        links: [],
        focus: [{ id: 'ig', note: 'Django on Cinder' }],
        metrics: { LAYER: 'app servers', DESCRIBED: '2022', IDEA: 'one big Python app' },
      },
    },
    {
      title: 'One database is too small',
      badge: 'model',
      body: [
        'No single database server can hold every account, post and like, or answer all the questions about them. So the data is split: each user’s data lives on one of many databases, called shards.',
        'The app needs a quick way to know which shard holds what.',
      ],
      scene: {
        show: all,
        dim: ['cache', 'media', 'cdn'],
        links: [{ from: 'bob', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'shardA' }, { from: 'ig', to: 'shardB' }],
        chips: [
          { id: 'a', at: 'shardA', text: 'Alice’s posts', flow: 'request' },
          { id: 'b', at: 'shardB', text: 'Bob’s posts', flow: 'request' },
        ],
        metrics: { LAYER: 'databases', DESCRIBED: '—', IDEA: 'split by user' },
      },
    },
    {
      title: 'Sharding, as described in 2012',
      badge: 'reported',
      body: [
        'In 2012 Instagram’s engineers described splitting their PostgreSQL data into thousands of logical shards, many of which share each physical database server.',
        'When a server fills up, some logical shards can move to a new one without changing anything else.',
      ],
      keyIdea: 'Many small shards are easier to move than a few big ones.',
      scene: {
        show: all,
        dim: ['cache', 'media', 'cdn', 'bob'],
        links: [{ from: 'ig', to: 'shardA' }, { from: 'ig', to: 'shardB' }, { from: 'shardA', to: 'shardB', dashed: true }],
        chips: [{ id: 'm', at: 'shardB', text: 'shard 1,412 moves', flow: 'control' }],
        animate: [{ chip: 'm', path: ['shardA', 'shardB'] }],
        metrics: { LAYER: 'databases', DESCRIBED: '2012', IDEA: 'logical shards' },
      },
    },
    {
      title: 'IDs that say where',
      badge: 'reported',
      body: ['The same 2012 post described a 64-bit ID made inside the database itself:'],
      table: {
        head: ['Bits', 'Holds', 'Why'],
        rows: [
          ['41', 'time in milliseconds', 'IDs sort roughly by age'],
          ['13', 'the logical shard', 'the ID says where the data lives'],
          ['10', 'a counter', 'many IDs per shard per millisecond'],
        ],
      },
      scene: {
        show: all,
        dim: ['cache', 'media', 'cdn'],
        links: req,
        chips: [{ id: 'i', at: 'ig', text: 'time · shard · counter', flow: 'control' }],
        animate: [{ chip: 'i', path: ['shardA', 'ig'] }],
        metrics: { LAYER: 'IDs', DESCRIBED: '2012', IDEA: 'location inside the ID' },
      },
    },
    {
      title: 'Caches in front',
      badge: 'model',
      body: [
        'Many requests ask for the same things: a popular post, a celebrity’s profile, Bob’s own follow list. Reading them from a database every time would be wasteful.',
        'So hot data is kept in memory caches. The app checks the cache first and only goes to the shard on a miss. Images have their own cache: the CDN.',
      ],
      keyIdea: 'Check memory first, disk second.',
      scene: {
        show: all,
        dim: ['shardB'],
        links: [...req!, { from: 'media', to: 'cdn', flow: 'media', dashed: true }],
        chips: [{ id: 'h', at: 'cache', text: 'hit: post #1', flow: 'read' }],
        animate: [{ chip: 'h', path: ['ig', 'cache'] }],
        focus: [{ id: 'cache', note: 'Answers most reads' }],
        metrics: { LAYER: 'caches', DESCRIBED: '—', IDEA: 'memory before disk' },
      },
    },
    {
      title: 'Moving into Meta’s data centres',
      badge: 'reported',
      body: [
        'Instagram started on a public cloud. Its engineers described moving its back end into Facebook’s own data centres, starting in April 2013, with the goal of keeping the site fully available throughout.',
        'Since then it has shared Meta’s infrastructure. Meta’s newer engineering posts describe that infrastructure as a whole rather than Instagram on its own.',
      ],
      scene: {
        show: all,
        links: [...req!, { from: 'media', to: 'cdn', flow: 'media', dashed: true }],
        metrics: { LAYER: 'everything', DESCRIBED: '2014', IDEA: 'move while running' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: [
        'Interchangeable Python app servers, data split across shards, IDs that carry time and shard, and caches in front. Much of this comes from posts that are years old: treat it as how Instagram was described, not a blueprint of today.',
      ],
      keyIdea: 'Stateless servers, sharded data, caches in front.',
      scene: {
        show: all,
        links: [...req!, { from: 'media', to: 'cdn', flow: 'media', dashed: true }, { from: 'cdn', to: 'bob', flow: 'media', dashed: true }],
        metrics: { LAYER: 'all of them', DESCRIBED: '2012–2022', IDEA: 'classic web scale' },
      },
    },
  ],
}
