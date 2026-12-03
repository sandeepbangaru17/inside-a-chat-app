import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'bob', 'media', 'queue']
const up = { from: 'alice', to: 'snap', dashed: true }
const toQueue = { from: 'snap', to: 'queue', flow: 'request' as const, dashed: true }
const toMedia = { from: 'snap', to: 'media', flow: 'media' as const, dashed: true }

export const neverOpened: Lesson = {
  id: '2.3',
  title: 'When Bob Never Opens It',
  summary: 'A snap waits on the server for its recipient, but not forever.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['DAYS WAITING', 'SERVER COPY', 'ALICE SEES'],
  youWillLearn: [
    'Where an unopened snap waits',
    'How long the servers keep it',
    'How unviewed chats compare',
  ],
  actors: [
    cast.media(0, 0),
    cast.alice(-2.6, 3.4),
    cast.snap(0, 3),
    cast.bob(2.6, 3.4),
    cast.queue(0, 6.3),
  ],
  steps: [
    {
      title: 'Bob’s phone is off',
      badge: 'model',
      body: [
        'Alice sends Bob a snap, but Bob is hiking for a week with his phone switched off.',
        'The upload, the friend check and the push notification all happen as in lesson 2.1. The push just has no phone to wake.',
      ],
      scene: {
        show: all,
        dim: ['bob'],
        links: [up, toMedia, toQueue],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'snap', at: 'queue', text: 'snap for Bob', flow: 'request' },
        ],
        animate: [[{ chip: 'photo', path: ['alice', 'snap', 'media'] }, { chip: 'snap', path: ['alice', 'snap', 'queue'] }]],
        bubbles: { alice: { text: 'Bob · Sent' } },
        metrics: { 'DAYS WAITING': '0', 'SERVER COPY': 'yes', 'ALICE SEES': 'Sent' },
      },
    },
    {
      title: 'The snap waits on the server',
      badge: 'documented',
      body: [
        'Until Bob opens it, the snap can’t be deleted for being opened. So the servers hold it: the photo in the media store, and a record that it is waiting for Bob.',
        'Snap documents how long this lasts: unopened snaps stay on its servers for up to 31 days.',
      ],
      keyIdea: 'Unopened means waiting, not lost.',
      scene: {
        show: all,
        dim: ['bob'],
        links: [up, toMedia, toQueue],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'snap', at: 'queue', text: 'snap for Bob · day 4', flow: 'request' },
        ],
        focus: [{ id: 'queue', note: 'Kept for up to 31 days' }],
        metrics: { 'DAYS WAITING': '4', 'SERVER COPY': 'yes', 'ALICE SEES': 'Sent' },
      },
    },
    {
      title: 'Bob comes back',
      badge: 'model',
      body: [
        'On day 7 Bob switches his phone on. The app connects, finds the waiting snap, and downloads the photo.',
        'From here it is a normal snap: Bob opens it, Alice sees Opened, and the server copy is deleted. The week of waiting changed nothing.',
      ],
      scene: {
        show: all,
        links: [up, toMedia, toQueue, { from: 'snap', to: 'bob', flow: 'request', dashed: true }],
        chips: [
          { id: 'snap', at: 'bob', text: 'snap from Alice', flow: 'request' },
          { id: 'seen', at: 'alice', text: 'opened', flow: 'response' },
        ],
        animate: [{ chip: 'snap', path: ['queue', 'snap', 'bob'] }, { chip: 'seen', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: 'Bob · Opened' } },
        metrics: { 'DAYS WAITING': '7', 'SERVER COPY': 'deleted after opening', 'ALICE SEES': 'Opened' },
      },
    },
    {
      title: 'Bob never opens it',
      badge: 'documented',
      body: [
        'Now replay the story with a different ending: Bob never opens the snap, or never comes back at all.',
        'The snap doesn’t wait forever. Snap says its servers are designed to delete unopened snaps after 31 days. After that, Bob can’t open it, and the server copy is gone.',
      ],
      keyIdea: 'Unopened snaps expire after 31 days.',
      scene: {
        show: all,
        dim: ['bob'],
        links: [up, toMedia, toQueue],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'danger', erased: true },
          { id: 'snap', at: 'queue', text: 'snap for Bob · day 31', flow: 'danger', erased: true },
        ],
        metrics: { 'DAYS WAITING': '31', 'SERVER COPY': 'deleted', 'ALICE SEES': 'Sent' },
      },
    },
    {
      title: 'Chats follow a similar rule',
      badge: 'documented',
      body: [
        'Chats have the same upper limit. By default, a chat is deleted 24 hours after everyone in the conversation has viewed it, or 31 days after it was sent, whichever comes first.',
        'So an unread chat can’t sit on the servers indefinitely either, unless someone saves it (lesson 3.2).',
      ],
      table: {
        head: ['', 'Opened', 'Never opened'],
        rows: [
          ['Snap', 'deleted once all have opened', '31 days'],
          ['Chat (default)', '24 h after all viewed', '31 days'],
        ],
      },
      scene: {
        show: all,
        dim: ['bob', 'media'],
        links: [up, toQueue],
        chips: [{ id: 'c', at: 'queue', text: 'Chat: are you back?', flow: 'request' }],
        animate: [{ chip: 'c', path: ['alice', 'snap', 'queue'] }],
        metrics: { 'DAYS WAITING': '0', 'SERVER COPY': 'yes, ≤ 31 days', 'ALICE SEES': 'Sent' },
      },
    },
    {
      title: 'What Alice sees',
      badge: 'documented',
      body: [
        'No receipt ever comes back, so Alice’s icon never turns to Opened.',
        'Snap’s icon guide uses a grey icon for something that is pending and may have expired. Alice can’t tell from her phone whether Bob ignored it or never got the chance.',
      ],
      keyIdea: 'No receipt means no news.',
      scene: {
        show: all,
        dim: ['bob'],
        links: [up],
        focus: [{ id: 'alice', note: 'Pending: may have expired' }],
        bubbles: { alice: { text: 'Bob · Pending' } },
        metrics: { 'DAYS WAITING': '31+', 'SERVER COPY': 'deleted', 'ALICE SEES': 'grey: pending' },
      },
    },
    {
      title: 'Recap: two clocks',
      badge: 'model',
      body: [
        'A snap leaves the servers by one of two roads. Opened by everyone: deleted by default. Never opened: deleted after 31 days.',
        'Either way, the server copy has an end date. Copies someone saved, or made outside the app, are a different story.',
      ],
      keyIdea: 'Every snap on the server has an expiry.',
      scene: {
        show: all,
        links: [up, toMedia, toQueue, { from: 'snap', to: 'bob', dashed: true }],
        focus: [{ id: 'queue', note: 'Opened, or 31 days' }],
        metrics: { 'DAYS WAITING': 'up to 31', 'SERVER COPY': 'always ends', 'ALICE SEES': 'Opened or pending' },
      },
    },
  ],
}
