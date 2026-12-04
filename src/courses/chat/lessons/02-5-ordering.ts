import type { Lesson, Scene } from '../../../engine/types'
import { enc, stage, stageLinks as L } from './cast'

const links: Scene['links'] = [...L.dbs, L.alice, L.bob]
const flaky: Scene['links'] = [...L.dbs, { from: 'alice', to: 'edge', flow: 'danger', dashed: true }, L.bob]
const env = (id: string, at: string, msgId: string) => enc(id, at, { text: `▒▒ ${msgId}` })

export const ordering: Lesson = {
  id: '2.5',
  title: 'Message Ordering & Duplicates',
  summary: 'Retries are safe because every message carries an ID made on the phone.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['ATTEMPTS', 'COPIES AT BOB', 'ORDER'],
  youWillLearn: [
    'Why a retry doesn’t create a duplicate',
    'How messages can arrive out of order and still decrypt',
    'Why ordering by clock time is tricky',
  ],
  actors: [stage.alice, stage.aliceDb, stage.edge, stage.bob, stage.bobDb],
  steps: [
    {
      title: 'Every message gets an ID on the phone',
      badge: 'model',
      body: [
        'When Alice sends a message, her phone gives it a unique ID before it ever leaves the device. The ID travels on the outside of the encrypted envelope.',
        'That ID is the key to making retries safe.',
      ],
      keyIdea: 'IDs are created by the sender, not the server.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links,
        bubbles: { alice: { text: 'On my way', ticks: 'pending' } },
        chips: [
          { id: 'r1', at: 'alice_db', text: '7C1 · Hi!', flow: 'request' },
          { id: 'r2', at: 'alice_db', text: '7C2 · On my way', flow: 'request' },
        ],
        metrics: { ATTEMPTS: '0', 'COPIES AT BOB': '0', ORDER: '—' },
      },
    },
    {
      title: 'The acknowledgement gets lost',
      badge: 'model',
      body: [
        'Alice sends 7C2. The server gets it and acknowledges it, but Alice walks into a lift and the acknowledgement never arrives.',
        'From her phone’s point of view, the message might not have been sent. The clock icon stays.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links: flaky,
        bubbles: { alice: { text: 'On my way', ticks: 'pending' } },
        chips: [env('m', 'edge', '7C2'), { id: 'ack', at: 'alice', text: 'ack 7C2', flow: 'danger', erased: true }],
        animate: [{ chip: 'm', path: ['alice', 'edge'] }, { chip: 'ack', path: ['edge', 'alice'] }],
        metrics: { ATTEMPTS: '1', 'COPIES AT BOB': '0', ORDER: '—' },
      },
    },
    {
      title: 'Retry, without a duplicate',
      badge: 'model',
      body: [
        'Back online, Alice’s phone sends 7C2 again. The server sees an ID it already has, so it drops the repeat and just re-sends the acknowledgement.',
        'Bob receives the message once. Doing the same thing twice has the same effect as doing it once; engineers call that idempotent.',
      ],
      keyIdea: 'Idempotent IDs make retries safe.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links,
        bubbles: { alice: { text: 'On my way', ticks: 'delivered' } },
        chips: [
          env('m', 'bob', '7C2'),
          { ...env('dup', 'edge', '7C2'), flow: 'danger', erased: true },
          { id: 'ack', at: 'alice', text: 'ack 7C2', flow: 'response' },
        ],
        animate: [{ chip: 'dup', path: ['alice', 'edge'] }, [{ chip: 'ack', path: ['edge', 'alice'] }, { chip: 'm', path: ['edge', 'bob'] }]],
        focus: [{ id: 'edge', note: '7C2 seen before: drop the repeat' }],
        metrics: { ATTEMPTS: '2', 'COPIES AT BOB': '1', ORDER: '—' },
      },
    },
    {
      title: 'Messages can arrive out of order',
      badge: 'documented',
      body: [
        'Alice sends 7C3 then 7C4. Over a shaky network, 7C4 reaches Bob first.',
        'The encryption is built for this. WhatsApp’s whitepaper says that, because of how message keys are calculated, messages “can arrive delayed, out of order, or can be lost entirely without any problems.”',
      ],
      keyIdea: 'The encryption tolerates late and out-of-order messages.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links,
        bubbles: { alice: { text: 'See you soon', ticks: 'delivered' } },
        chips: [env('m4', 'bob', '7C4'), env('m3', 'bob', '7C3')],
        animate: [[{ chip: 'm3', path: ['alice', 'edge'] }], [{ chip: 'm4', path: ['alice', 'edge', 'bob'] }], [{ chip: 'm3', path: ['edge', 'bob'] }]],
        metrics: { ATTEMPTS: '1 each', 'COPIES AT BOB': '2', ORDER: '7C4, then 7C3' },
      },
    },
    {
      title: 'Shown in the right order',
      badge: 'model',
      body: [
        'Bob’s phone saves both and sorts the chat by when they were sent, not when they happened to arrive. So the conversation reads naturally.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links,
        bubbles: { bob: { text: 'See you soon' } },
        chips: [
          { id: 'b3', at: 'bob_db', text: '7C3 · Leaving now', flow: 'request' },
          { id: 'b4', at: 'bob_db', text: '7C4 · See you soon', flow: 'request' },
        ],
        animate: [{ chip: 'b4', path: ['bob', 'bob_db'] }, { chip: 'b3', path: ['bob', 'bob_db'] }],
        metrics: { ATTEMPTS: '—', 'COPIES AT BOB': '2', ORDER: '7C3, 7C4 ✓' },
      },
    },
    {
      title: 'Whose clock?',
      badge: 'model',
      body: [
        'Phone clocks can be wrong by minutes or more. If ordering relied only on the sender’s clock, a phone set to tomorrow would jump the queue.',
        'Chat systems usually combine timestamps with server time or per-chat sequence numbers to keep order sane. The exact rule this app uses isn’t public.',
      ],
      keyIdea: 'Never fully trust one device’s clock.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links,
        focus: [{ id: 'alice', note: 'Phone clock: 2 hours fast' }],
        chips: [
          { id: 'b3', at: 'bob_db', text: '7C3 · Leaving now', flow: 'request' },
          { id: 'b4', at: 'bob_db', text: '7C4 · See you soon', flow: 'request' },
        ],
        metrics: { ATTEMPTS: '—', 'COPIES AT BOB': '2', ORDER: 'needs care' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'IDs made on the phone let the system retry freely without duplicates. The encryption copes with late and out-of-order messages, and the app sorts what it shows.',
      ],
      keyIdea: 'Unreliable networks need idempotent, ordered messaging.',
      scene: {
        links,
        bubbles: { alice: { text: 'See you soon', ticks: 'read' }, bob: { text: 'See you soon' } },
        chips: [
          { id: 'a', at: 'alice_db', text: '7C1–7C4', flow: 'request' },
          { id: 'b', at: 'bob_db', text: '7C1–7C4', flow: 'request' },
        ],
        metrics: { ATTEMPTS: '—', 'COPIES AT BOB': 'exactly 1 each', ORDER: 'by send time' },
      },
    },
  ],
}
