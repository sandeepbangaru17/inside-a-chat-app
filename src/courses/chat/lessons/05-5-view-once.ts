import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage, stageLinks as L } from './cast'

const links: Scene['links'] = [...L.dbs, L.alice, L.bob, { from: 'edge', to: 'blob', flow: 'media', dashed: true }]
const base = ['alice', 'alice_db', 'edge', 'bob', 'bob_db', 'blob']
const blob = (extra = {}) => enc('blob', 'blob', { text: 'photo ①', flow: 'media', ...extra })

export const viewOnce: Lesson = {
  id: '5.5',
  title: 'View Once',
  summary: 'A photo, video or voice message that can be opened a single time, then is gone from the recipient’s phone.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['VIEWS LEFT', 'ON BOB’S PHONE', 'ON THE SERVER'],
  youWillLearn: [
    'How view-once media travels',
    'What the recipient can’t do with it',
    'What happens if it’s never opened',
  ],
  actors: [cast.blob(-1.3, 0.4), stage.alice, stage.aliceDb, stage.edge, stage.bob, stage.bobDb],
  steps: [
    {
      title: 'Mark it view once',
      badge: 'documented',
      body: [
        'Alice picks a photo and taps the “1” icon before sending. View once works for photos, videos and voice messages.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'bob', 'bob_db'],
        links: [...L.dbs, L.alice, L.bob],
        bubbles: { alice: { text: '① Photo', ticks: 'pending' } },
        metrics: { 'VIEWS LEFT': '1', 'ON BOB’S PHONE': '—', 'ON THE SERVER': '—' },
      },
    },
    {
      title: 'Same encrypted path as any photo',
      badge: 'documented',
      body: [
        'Like other media, the photo is encrypted on Alice’s phone and uploaded to the media store. Bob gets a normal encrypted message carrying the key and a pointer, flagged as view once.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: '① Photo', ticks: 'delivered' }, bob: { text: '① Photo · tap to view', muted: true } },
        chips: [blob(), enc('m', 'bob', { text: 'key + pointer ①' })],
        animate: [{ chip: 'blob', path: ['alice', 'edge', 'blob'] }, { chip: 'm', path: ['alice', 'edge', 'bob'] }],
        metrics: { 'VIEWS LEFT': '1', 'ON BOB’S PHONE': 'not opened', 'ON THE SERVER': 'encrypted blob' },
      },
    },
    {
      title: 'Bob opens it, once',
      badge: 'documented',
      body: [
        'Bob taps it. His phone downloads and decrypts the photo and shows it. He can’t forward, save, star or share it, and screenshots are blocked on supported devices.',
        'When he closes it, the media is removed from his phone.',
      ],
      keyIdea: 'Viewed once, then gone from the recipient’s device.',
      scene: {
        show: base,
        links,
        focus: [{ id: 'bob', note: 'No forward, save or screenshot' }],
        bubbles: { bob: { text: '① Opened', muted: true } },
        chips: [blob(), enc('dl', 'bob', { text: 'photo', flow: 'media', erased: true })],
        animate: [{ chip: 'dl', path: ['blob', 'edge', 'bob'] }],
        metrics: { 'VIEWS LEFT': '0', 'ON BOB’S PHONE': 'deleted after viewing', 'ON THE SERVER': 'encrypted blob' },
      },
    },
    {
      title: 'Alice sees “Opened”',
      badge: 'documented',
      body: [
        'Bob’s phone tells Alice’s phone that it was opened, so her chat shows “Opened”.',
        'This only works if Bob has read receipts turned on. If they’re off, Alice can’t tell whether he opened it.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: '① Opened' }, bob: { text: '① Opened', muted: true } },
        chips: [{ id: 'o', at: 'alice', text: 'opened', flow: 'read' }],
        animate: [{ chip: 'o', path: ['bob', 'edge', 'alice'] }],
        metrics: { 'VIEWS LEFT': '0', 'ON BOB’S PHONE': 'gone', 'ON THE SERVER': 'encrypted blob' },
      },
    },
    {
      title: 'Never opened? It expires',
      badge: 'documented',
      body: [
        'If Bob doesn’t open the media within 14 days of it being sent, it expires and can no longer be opened.',
      ],
      keyIdea: 'Unopened view-once media expires after 14 days.',
      scene: {
        show: base,
        links,
        bubbles: { bob: { text: '① Photo · expired', muted: true } },
        chips: [blob({ flow: 'danger', erased: true })],
        focus: [{ id: 'blob', note: '14 days unopened: gone' }],
        metrics: { 'VIEWS LEFT': '—', 'ON BOB’S PHONE': 'never opened', 'ON THE SERVER': 'expired' },
      },
    },
    {
      title: 'Not a security guarantee',
      badge: 'documented',
      body: [
        'View once makes it harder to keep a copy, not impossible. Someone could photograph the screen with another camera.',
        'The service suggests only sending view-once media to people you trust.',
      ],
      scene: {
        show: base,
        links,
        focus: [{ id: 'bob', note: 'A second camera still works' }],
        bubbles: { bob: { text: '① Opened', muted: true } },
        metrics: { 'VIEWS LEFT': '0', 'ON BOB’S PHONE': 'gone (in the app)', 'ON THE SERVER': '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'View-once media is encrypted and delivered like any media. The recipient can open it once, can’t forward or screenshot it in the app, and it’s removed after viewing. Unopened, it expires after 14 days.',
      ],
      keyIdea: 'One view, enforced by the recipient’s app.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: '① Opened' }, bob: { text: '① Opened', muted: true } },
        metrics: { 'VIEWS LEFT': '0', 'ON BOB’S PHONE': 'gone', 'ON THE SERVER': '—' },
      },
    },
  ],
}
