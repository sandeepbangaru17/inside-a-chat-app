import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc } from './cast'

const edge = (n: number, col: number, row: number) => ({ id: `e${n}`, kind: 'server' as const, label: `Edge ${n}`, sub: 'chat server', ...at(col, row) })
const actors = [
  cast.alice(-3.4, 0.7),
  cast.bob(-3.6, 3.4),
  cast.carol(-3.4, 6.1),
  { id: 'lb', kind: 'relay' as const, label: 'Load balancer', sub: 'spreads connections', ...at(-1.0, 3.4) },
  edge(1, 1.5, 0.7),
  edge(2, 1.8, 3.4),
  edge(3, 1.5, 6.1),
  cast.sessions(4.2, 1.9),
  { id: 'shards', kind: 'database' as const, label: 'User data shards', sub: 'split by user ID', ...at(4.2, 5.1) },
]
const phones = ['alice', 'bob', 'carol']
const edges = ['e1', 'e2', 'e3']
const back: Scene['links'] = [
  ...edges.map((e) => ({ from: e, to: 'sessions' })),
  ...edges.map((e) => ({ from: e, to: 'shards' })),
]
const conn = (p: string, e: string) => ({ from: p, to: e, flow: 'control' as const, dashed: true })
const steady: Scene['links'] = [conn('alice', 'e1'), conn('bob', 'e2'), conn('carol', 'e3'), ...back!]
const all = actors.map((a) => a.id)

export const scalingConnections: Lesson = {
  id: '12.2',
  title: 'Scaling the Connection Layer',
  summary: 'How millions of always-on connections are spread across servers, found again, and survive failures. A model of the general approach.',
  minutes: 8,
  level: 'Advanced',
  metrics: ['CONCERN', 'MECHANISM', 'IF IT FAILS'],
  youWillLearn: [
    'How phones are spread across many edge servers',
    'How one server finds the one holding the recipient',
    'What happens when a server or region is overloaded',
  ],
  actors,
  steps: [
    {
      title: 'Too many connections for one machine',
      badge: 'model',
      body: [
        'Every online phone holds an open connection (lesson 1.3), and there are hundreds of millions of them. No single machine can hold them all, so there is a fleet of edge servers.',
      ],
      scene: {
        show: all,
        links: back,
        dim: ['lb', 'sessions', 'shards'],
        metrics: { CONCERN: 'connection count', MECHANISM: 'many edge servers', 'IF IT FAILS': '—' },
      },
    },
    {
      title: 'A load balancer spreads phones out',
      badge: 'model',
      body: [
        'When a phone connects, a load balancer (often helped by DNS that points to a nearby site) sends it to an edge server with spare capacity. Alice lands on Edge 1, Bob on Edge 2, Carol on Edge 3.',
      ],
      scene: {
        show: all,
        links: [...phones.map((p) => ({ from: p, to: 'lb', dashed: true })), ...edges.map((e) => ({ from: 'lb', to: e })), ...back!],
        focus: [{ id: 'lb' }],
        chips: [
          { id: 'a', at: 'e1', text: 'Alice', flow: 'control' },
          { id: 'b', at: 'e2', text: 'Bob', flow: 'control' },
          { id: 'c', at: 'e3', text: 'Carol', flow: 'control' },
        ],
        animate: [[
          { chip: 'a', path: ['alice', 'lb', 'e1'] },
          { chip: 'b', path: ['bob', 'lb', 'e2'] },
          { chip: 'c', path: ['carol', 'lb', 'e3'] },
        ]],
        metrics: { CONCERN: 'placement', MECHANISM: 'load balancer', 'IF IT FAILS': '—' },
      },
    },
    {
      title: 'Where is Bob? Ask the registry',
      badge: 'model',
      body: [
        'Alice sends to Bob. Edge 1 doesn’t hold Bob’s connection, so it asks the session registry, which maps each device to its edge server, then forwards the message to Edge 2.',
      ],
      keyIdea: 'A registry maps devices to servers.',
      scene: {
        show: all,
        links: [...steady!, { from: 'e1', to: 'e2', flow: 'request' }],
        dim: ['lb', 'carol'],
        focus: [{ id: 'sessions', note: 'Bob → Edge 2' }],
        chips: [enc('m', 'bob', { text: 'Alice → Bob' })],
        animate: [{ chip: 'm', path: ['alice', 'e1', 'e2', 'bob'] }],
        metrics: { CONCERN: 'routing', MECHANISM: 'session registry', 'IF IT FAILS': '—' },
      },
    },
    {
      title: 'An edge server dies',
      badge: 'model',
      body: [
        'Edge 2 crashes. Bob’s connection drops, so his app reconnects, the load balancer sends it to a healthy server, and the registry is updated: Bob → Edge 3.',
        'Messages for Bob that arrived in the meantime were waiting in the offline queue, not lost.',
      ],
      keyIdea: 'Connections are disposable; reconnecting is normal.',
      scene: {
        show: all,
        links: [conn('alice', 'e1'), conn('carol', 'e3'), { from: 'bob', to: 'lb', dashed: true }, { from: 'lb', to: 'e3' }, conn('bob', 'e3'), ...back!.filter((l) => l.from !== 'e2')],
        dim: ['e2'],
        chips: [
          { id: 'x', at: 'e2', text: 'down', flow: 'danger', erased: true },
          { id: 'b', at: 'sessions', text: 'Bob → Edge 3', flow: 'control' },
        ],
        animate: [{ chip: 'b', path: ['bob', 'lb', 'e3', 'sessions'] }],
        metrics: { CONCERN: 'failure', MECHANISM: 'reconnect + update', 'IF IT FAILS': 'clients retry' },
      },
    },
    {
      title: 'Regions and data centers',
      badge: 'model',
      body: [
        'Edge servers run in several regions around the world so phones connect to one nearby, which cuts delay. Messages between regions travel over the service’s own backbone.',
        'If a whole site goes down, traffic can be shifted to another region.',
      ],
      table: {
        head: ['Layer', 'Spread across'],
        rows: [
          ['Edge servers', 'many per region'],
          ['Regions', 'several continents'],
          ['Failover', 'move traffic to another region'],
        ],
      },
      scene: {
        show: all,
        links: steady,
        dim: ['lb'],
        focus: [{ id: 'e1', note: 'region: Europe' }, { id: 'e3', note: 'region: Asia' }],
        metrics: { CONCERN: 'latency, outages', MECHANISM: 'regions', 'IF IT FAILS': 'shift traffic' },
      },
    },
    {
      title: 'Sharding user data',
      badge: 'model',
      body: [
        'Account data, groups and queues are too big for one database too. They’re split into shards by user ID, for example hash(user ID) mod N, so each shard holds a slice of users and can be scaled and replicated on its own.',
      ],
      scene: {
        show: all,
        links: steady,
        dim: ['lb'],
        focus: [{ id: 'shards', note: 'Bob → shard 7 of N' }],
        chips: [{ id: 'q', at: 'shards', text: 'Bob’s queue & groups', flow: 'request' }],
        animate: [{ chip: 'q', path: ['e2', 'shards'] }],
        metrics: { CONCERN: 'data size', MECHANISM: 'sharding by user ID', 'IF IT FAILS': 'replicas take over' },
      },
    },
    {
      title: 'Backpressure',
      badge: 'model',
      body: [
        'After an outage, millions of phones reconnect at once. To survive the stampede, overloaded servers refuse or slow new work, and apps retry with growing, randomised delays (exponential backoff with jitter).',
      ],
      keyIdea: 'Shed load early; make clients back off.',
      scene: {
        show: all,
        links: [...phones.map((p) => ({ from: p, to: 'lb', flow: 'danger' as const, dashed: true })), ...edges.map((e) => ({ from: 'lb', to: e })), ...back!],
        focus: [{ id: 'lb', note: 'busy: back off' }],
        chips: [
          { id: 'a', at: 'alice', text: 'retry in 3.1s', flow: 'danger' },
          { id: 'c', at: 'carol', text: 'retry in 5.7s', flow: 'danger' },
        ],
        metrics: { CONCERN: 'overload', MECHANISM: 'backoff + jitter', 'IF IT FAILS': 'cascading outage' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Spread connections out, keep a map of who is where, assume servers fail, and slow down gracefully under pressure.'],
      table: {
        head: ['Problem', 'Approach'],
        rows: [
          ['Too many connections', 'fleet of edge servers'],
          ['Placing phones', 'load balancer, nearby region'],
          ['Finding a device', 'session registry'],
          ['Server failure', 'reconnect, update registry'],
          ['Too much data', 'shard by user ID'],
          ['Overload', 'backpressure + backoff'],
        ],
      },
      keyIdea: 'Design for failure: reconnects are routine.',
      scene: {
        show: all,
        links: steady,
        metrics: { CONCERN: 'scale', MECHANISM: 'all of the above', 'IF IT FAILS': 'designed for it' },
      },
    },
  ],
}
