import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'bob', 'media', 'friends', 'push']
const up = { from: 'alice', to: 'snap', flow: 'request' as const, dashed: true }
const down = { from: 'snap', to: 'bob', flow: 'request' as const, dashed: true }
const toMedia = { from: 'snap', to: 'media', flow: 'media' as const, dashed: true }

export const sendingASnap: Lesson = {
  id: '2.1',
  title: 'Sending a Snap',
  summary: 'One snap from Alice to Bob, box by box: upload, check, wake, open, delete.',
  minutes: 8,
  level: 'Beginner',
  metrics: ['SERVER COPIES', 'STATUS', 'TIMER'],
  youWillLearn: [
    'The path a snap takes from one phone to another',
    'Why the photo and the notice about it travel separately',
    'When the server copy is deleted',
  ],
  actors: [
    cast.friends(-2.1, 0.2),
    cast.media(0, 0),
    cast.alice(-2.6, 3.4),
    cast.snap(0, 3),
    cast.bob(2.6, 3.4),
    cast.push(0, 6.2),
  ],
  steps: [
    {
      title: 'Alice taps send',
      badge: 'model',
      body: [
        'Alice has taken a photo and picked Bob from her friend list. She taps send.',
        'Until now the photo has lived only on her phone. This lesson follows it through every box until the server copy is gone.',
      ],
      scene: {
        show: all,
        dim: ['media', 'friends', 'push'],
        chips: [{ id: 'photo', at: 'alice', text: 'photo for Bob', flow: 'media' }],
        bubbles: { alice: { text: 'Send to: Bob' } },
        metrics: { 'SERVER COPIES': '0', STATUS: 'sending', TIMER: '—' },
      },
    },
    {
      title: 'The photo uploads',
      badge: 'model',
      body: [
        'The photo or video is the heavy part, so Alice’s phone uploads it first, to storage built for media.',
        'Now there is a copy on Snap’s side. It is held there for one job: delivering it to Bob.',
      ],
      keyIdea: 'Heavy media goes to its own store.',
      scene: {
        show: all,
        dim: ['friends', 'push'],
        links: [up, toMedia],
        chips: [{ id: 'photo', at: 'media', text: 'photo', flow: 'media' }],
        animate: [{ chip: 'photo', path: ['alice', 'snap', 'media'] }],
        metrics: { 'SERVER COPIES': '1', STATUS: 'sending', TIMER: '—' },
      },
    },
    {
      title: 'A small message points to it',
      badge: 'model',
      body: [
        'Next, a small message goes to Snap’s servers: “a snap from Alice for Bob, and here is where the photo is”.',
        'It holds no pixels, just who, to whom, and a pointer. Small messages like this are quick to route and to track.',
      ],
      keyIdea: 'The message carries a pointer, not the photo.',
      scene: {
        show: all,
        dim: ['friends', 'push'],
        links: [up, toMedia],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'note', at: 'snap', text: 'for Bob → photo #81', flow: 'request' },
        ],
        animate: [{ chip: 'note', path: ['alice', 'snap'] }],
        metrics: { 'SERVER COPIES': '1', STATUS: 'sending', TIMER: '—' },
      },
    },
    {
      title: 'Can Alice send to Bob?',
      badge: 'model',
      body: [
        'Before anything goes further, the servers check the friend graph: are Alice and Bob friends, and has Bob blocked her?',
        'This is the check from lesson 1.2. If it fails, the snap stops here and Bob never hears about it.',
      ],
      scene: {
        show: all,
        dim: ['push'],
        links: [up, toMedia, { from: 'snap', to: 'friends', flow: 'control', dashed: true }],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'ok', at: 'snap', text: 'friends ✓', flow: 'control' },
        ],
        animate: [{ chip: 'ok', path: ['snap', 'friends', 'snap'] }],
        focus: [{ id: 'friends', note: 'Alice — Bob: friends' }],
        metrics: { 'SERVER COPIES': '1', STATUS: 'sent', TIMER: '—' },
      },
    },
    {
      title: 'Bob’s phone is woken',
      badge: 'documented',
      body: [
        'Bob’s phone is in his pocket with the app closed. The servers ask the push service (Apple’s or Google’s) to wake it, and a notification appears: a new snap from Alice.',
        'The notification says a snap is waiting. The photo itself hasn’t moved yet.',
      ],
      scene: {
        show: all,
        links: [up, toMedia, { from: 'snap', to: 'push' }, { from: 'push', to: 'bob', flow: 'control', dashed: true }],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'wake', at: 'bob', text: 'new snap', flow: 'control' },
        ],
        animate: [{ chip: 'wake', path: ['snap', 'push', 'bob'] }],
        bubbles: { bob: { text: 'New Snap from Alice' } },
        metrics: { 'SERVER COPIES': '1', STATUS: 'delivered', TIMER: '—' },
      },
    },
    {
      title: 'Bob’s phone fetches the photo',
      badge: 'model',
      body: [
        'Bob’s app connects, gets the small message, and follows its pointer to download the photo from the media store.',
        'Apps like this often fetch the media before you tap, so it opens instantly. The photo is now on Bob’s phone as well.',
      ],
      scene: {
        show: all,
        dim: ['push', 'friends'],
        links: [down, toMedia],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'copy', at: 'bob', text: 'photo', flow: 'media' },
        ],
        animate: [{ chip: 'copy', path: ['media', 'snap', 'bob'] }],
        metrics: { 'SERVER COPIES': '1', STATUS: 'delivered', TIMER: '—' },
      },
    },
    {
      title: 'Bob opens it',
      badge: 'documented',
      body: [
        'Bob taps the snap and it plays. His app sends a short receipt back, and on Alice’s phone the snap now shows as Opened.',
        'After it plays, the snap disappears from Bob’s chat with Alice, unless he saves it.',
      ],
      keyIdea: 'Opened travels back as a tiny receipt.',
      scene: {
        show: all,
        dim: ['push', 'friends'],
        links: [up, down, toMedia],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'seen', at: 'alice', text: 'opened', flow: 'response' },
        ],
        animate: [{ chip: 'seen', path: ['bob', 'snap', 'alice'] }],
        bubbles: { alice: { text: 'Snap · Opened' }, bob: { text: 'Viewing Alice’s snap' } },
        metrics: { 'SERVER COPIES': '1', STATUS: 'opened', TIMER: 'started' },
      },
    },
    {
      title: 'Opened by everyone',
      badge: 'model',
      body: [
        'The servers keep track of who each snap was sent to and who has opened it. This one had a single recipient, so one receipt is enough: it is opened by all.',
        'For a snap to a group, the servers wait for every member.',
      ],
      scene: {
        show: all,
        dim: ['push', 'friends'],
        links: [up, down, toMedia],
        chips: [
          { id: 'photo', at: 'media', text: 'photo', flow: 'media' },
          { id: 'track', at: 'snap', text: 'Bob ✓ · 1 of 1', flow: 'response' },
        ],
        focus: [{ id: 'snap', note: 'Recipients: 1 · opened: 1' }],
        metrics: { 'SERVER COPIES': '1', STATUS: 'opened by all', TIMER: 'running' },
      },
    },
    {
      title: 'The server copy is deleted',
      badge: 'documented',
      body: [
        'Snap says its servers are designed to delete snaps by default once all recipients have opened them. The photo in the media store is erased.',
        'Snap’s privacy policy also notes that deletion timing can’t be guaranteed, and that saved snaps or legal holds can keep a copy longer.',
      ],
      keyIdea: 'Opened by all, then deleted from the servers.',
      scene: {
        show: all,
        dim: ['push', 'friends'],
        links: [up, down, toMedia],
        chips: [{ id: 'photo', at: 'media', text: 'photo', flow: 'danger', erased: true }],
        metrics: { 'SERVER COPIES': '0', STATUS: 'opened', TIMER: 'done' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Upload the photo, send a small pointer, check the friend graph, wake Bob, let him fetch it, carry the receipt back, delete the server copy.',
        'Every step is on the server side except two: the camera and the screen. The next lesson looks at the receipts more closely.',
      ],
      keyIdea: 'A snap is a short visit to the servers, not a stay.',
      scene: {
        show: all,
        links: [up, down, toMedia, { from: 'snap', to: 'friends' }, { from: 'snap', to: 'push' }],
        bubbles: { alice: { text: 'Snap · Opened' } },
        metrics: { 'SERVER COPIES': '0', STATUS: 'opened', TIMER: 'done' },
      },
    },
  ],
}
