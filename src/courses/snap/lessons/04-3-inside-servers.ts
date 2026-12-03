import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const A = (id: string, kind: ActorDef['kind'], label: string, sub: string, col: number, row: number, glyph?: ActorDef['glyph']): ActorDef => ({ id, kind, label, sub, glyph, ...at(col, row) })

const mono = A('mono', 'server', 'One big app', 'everything in one program', 0, 3.2)
const mesh = A('mesh', 'relay', 'Service mesh', 'a proxy beside every service', -1.4, 3.2)
const msg = A('msg', 'server', 'Messaging service', 'snaps and chats', 0.7, 1.3)
const fr = A('fr', 'server', 'Friends service', 'the friend graph', 0.7, 5.1)
const kv = A('kv', 'database', 'Key-value DB', 'fast lookups by key', 3, 0.4)
const sql = A('sql', 'database', 'Global SQL DB', 'consistent everywhere', 3.4, 3.2)
const wide = A('wide', 'database', 'Wide-column DB', 'huge tables', 3, 6)
const gcp = A('gcp', 'cloud', 'Google Cloud', 'one provider', -1.6, 0)
const aws = A('aws', 'cloud', 'AWS', 'another provider', -3.4, 5.8)
const store = A('store', 'blob', 'Media storage', 'auto-delete rules', -1.4, 7)

const svc = ['alice', 'mesh', 'msg', 'fr']
const core: Scene['links'] = [
  { from: 'alice', to: 'mesh', dashed: true },
  { from: 'mesh', to: 'msg' },
  { from: 'mesh', to: 'fr' },
]
const dbs: Scene['links'] = [
  { from: 'msg', to: 'kv' },
  { from: 'msg', to: 'sql' },
  { from: 'fr', to: 'wide' },
  { from: 'fr', to: 'sql' },
]

export const insideServers: Lesson = {
  id: '4.3',
  title: 'Inside the Servers',
  summary: 'What “Snap servers” really means: many small services, two clouds, and a mesh that connects them.',
  minutes: 8,
  level: 'Advanced',
  metrics: ['SHAPE', 'RUNS ON', 'TALKS VIA'],
  youWillLearn: [
    'Why Snap split one big app into many services',
    'Why it runs on two cloud providers',
    'How the services find and talk to each other',
  ],
  actors: [cast.alice(-3.6, 3.2), mono, mesh, msg, fr, kv, sql, wide, gcp, aws, store],
  steps: [
    {
      title: 'It started as one program',
      badge: 'reported',
      body: [
        'Snap’s engineering blog describes the early backend as a monolith: one large program running on Google App Engine, a service that runs your code and handles servers for you.',
        'That is a fast way to start. As the app and the team grew, one program shared by hundreds of engineers became hard to change safely.',
      ],
      scene: {
        show: ['alice', 'mono'],
        links: [{ from: 'alice', to: 'mono', dashed: true }],
        chips: [{ id: 'r', at: 'mono', text: 'every request', flow: 'request' }],
        animate: [{ chip: 'r', path: ['alice', 'mono'] }],
        metrics: { SHAPE: 'one monolith', 'RUNS ON': 'App Engine', 'TALKS VIA': 'function calls' },
      },
    },
    {
      title: 'Split into services',
      badge: 'reported',
      body: [
        'Snap moved to microservices: many smaller programs, each owning one job, like messaging or the friend graph, and each run by its own team.',
        'A team can change and deploy its service without touching the others. The boxes in this course labelled “Snap servers” are really hundreds of these: Snap counted more than 300.',
      ],
      keyIdea: 'One job per service, one team per service.',
      scene: {
        show: svc,
        links: core,
        chips: [
          { id: 'a', at: 'msg', text: 'send snap', flow: 'request' },
          { id: 'b', at: 'fr', text: 'are they friends?', flow: 'control' },
        ],
        animate: [[{ chip: 'a', path: ['alice', 'mesh', 'msg'] }, { chip: 'b', path: ['alice', 'mesh', 'fr'] }]],
        metrics: { SHAPE: 'microservices', 'RUNS ON': '—', 'TALKS VIA': 'the network' },
      },
    },
    {
      title: 'Two clouds',
      badge: 'reported',
      body: [
        'Snap runs these services on two cloud providers, Google Cloud and Amazon Web Services, in containers managed by Kubernetes.',
        'A service can run in either cloud, and requests can be sent to whichever copy is healthy and close.',
      ],
      scene: {
        show: [...svc, 'gcp', 'aws'],
        links: [...core!, { from: 'gcp', to: 'msg', dashed: true }, { from: 'aws', to: 'fr', dashed: true }],
        focus: [{ id: 'gcp' }, { id: 'aws' }],
        metrics: { SHAPE: 'microservices', 'RUNS ON': 'Google Cloud + AWS', 'TALKS VIA': 'the network' },
      },
    },
    {
      title: 'A mesh between them',
      badge: 'reported',
      body: [
        'With hundreds of services calling each other, each would need its own code for finding the others, retrying, encrypting traffic and measuring it.',
        'Instead, Snap puts a proxy (Envoy) beside every service. Services talk to their local proxy, and the proxies handle the rest. Together they form a service mesh, configured from one internal tool Snap calls Switchboard.',
      ],
      keyIdea: 'The mesh does the plumbing so services don’t have to.',
      scene: {
        show: [...svc, 'gcp', 'aws'],
        links: [
          { from: 'alice', to: 'mesh', dashed: true },
          { from: 'mesh', to: 'msg', flow: 'control', dashed: true },
          { from: 'mesh', to: 'fr', flow: 'control', dashed: true },
          { from: 'gcp', to: 'msg', dashed: true },
          { from: 'aws', to: 'fr', dashed: true },
        ],
        chips: [{ id: 'q', at: 'fr', text: 'msg → friends: check', flow: 'control' }],
        animate: [{ chip: 'q', path: ['msg', 'mesh', 'fr'] }],
        focus: [{ id: 'mesh', note: 'Routing · retries · encryption' }],
        metrics: { SHAPE: 'microservices', 'RUNS ON': 'Google Cloud + AWS', 'TALKS VIA': 'Envoy proxies' },
      },
    },
    {
      title: 'A database for each job',
      badge: 'reported',
      body: [
        'There isn’t one database. Each kind of data goes to a store suited to it: a key-value store for quick lookups, a globally consistent SQL database where every region must agree, a wide-column store for huge tables.',
        'Snap’s cloud providers name DynamoDB on AWS, and Spanner, Firestore and Bigtable on Google Cloud.',
      ],
      scene: {
        show: [...svc, 'kv', 'sql', 'wide'],
        links: [...core!, ...dbs!],
        chips: [
          { id: 'k', at: 'kv', text: 'snap #81 status', flow: 'request' },
          { id: 'w', at: 'wide', text: 'friend lists', flow: 'request' },
        ],
        animate: [[{ chip: 'k', path: ['msg', 'kv'] }, { chip: 'w', path: ['fr', 'wide'] }]],
        metrics: { SHAPE: 'services + databases', 'RUNS ON': 'Google Cloud + AWS', 'TALKS VIA': 'Envoy proxies' },
      },
    },
    {
      title: 'Media with an expiry date',
      badge: 'model',
      body: [
        'Photos and videos go to object storage, a store built for large files. Cloud object stores support lifecycle rules: “delete anything in this folder after N days”.',
        'Rules like that are a natural safety net for deleting by default: even if a delete message is missed, an expiry rule still cleans up.',
      ],
      scene: {
        show: [...svc, 'store'],
        links: [...core!, { from: 'mesh', to: 'store', flow: 'media', dashed: true }],
        chips: [{ id: 'm', at: 'store', text: 'expires after N days', flow: 'danger' }],
        focus: [{ id: 'store', note: 'Lifecycle rule' }],
        metrics: { SHAPE: 'services + storage', 'RUNS ON': 'Google Cloud + AWS', 'TALKS VIA': 'Envoy proxies' },
      },
    },
    {
      title: 'Why two clouds?',
      badge: 'reported',
      body: [
        'Running on two providers is extra work. The reasons Snap and its providers give: lower cost, lower latency, higher reliability, and the freedom to move work from one provider to the other.',
        'The mesh makes it possible, because services don’t need to care which cloud the other side is in.',
      ],
      scene: {
        show: [...svc, 'gcp', 'aws', 'kv', 'sql', 'wide', 'store'],
        links: [...core!, ...dbs!, { from: 'gcp', to: 'msg', dashed: true }, { from: 'aws', to: 'fr', dashed: true }, { from: 'mesh', to: 'store' }],
        focus: [{ id: 'mesh', note: 'Hides which cloud is which' }],
        metrics: { SHAPE: 'services + databases', 'RUNS ON': 'Google Cloud + AWS', 'TALKS VIA': 'Envoy proxies' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        '“Snap servers” is a teaching shorthand. Underneath: many services, each with one job, running in containers on two clouds, talking through a mesh of proxies, each using the database that suits its data.',
        'In 2020 Snap’s blog counted over 300 services; today’s exact layout isn’t public.',
      ],
      keyIdea: 'One box in the diagram, hundreds of services in reality.',
      scene: {
        show: [...svc, 'gcp', 'aws', 'kv', 'sql', 'wide', 'store'],
        links: [...core!, ...dbs!, { from: 'gcp', to: 'msg', dashed: true }, { from: 'aws', to: 'fr', dashed: true }, { from: 'mesh', to: 'store' }],
        metrics: { SHAPE: 'microservices', 'RUNS ON': 'Google Cloud + AWS', 'TALKS VIA': 'Envoy proxies' },
      },
    },
  ],
}
