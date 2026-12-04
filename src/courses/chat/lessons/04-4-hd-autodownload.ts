import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'bob', dashed: true },
  { from: 'edge', to: 'blob', flow: 'media' },
]
const all = ['alice', 'edge', 'bob', 'blob']

export const hdAutoDownload: Lesson = {
  id: '4.4',
  title: 'HD vs Standard, Auto-Download',
  summary: 'How the app trades quality for speed when sending, and decides what to download without asking.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['QUALITY', 'SIZE', 'BOB DOWNLOADS'],
  youWillLearn: [
    'What Standard and HD quality change',
    'Why a blurry preview appears first',
    'How auto-download settings decide when media is fetched',
  ],
  actors: [cast.blob(0, 0.3), stage.alice, stage.edge, stage.bob],
  steps: [
    {
      title: 'Standard quality: compressed first',
      badge: 'model',
      body: [
        'In our model, Standard quality means the phone shrinks photos and videos before they’re encrypted and sent. WhatsApp doesn’t publish its compression settings. Smaller files upload faster and use less data.',
      ],
      keyIdea: 'Compression happens on the phone, before encryption.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice' }],
        chips: [{ id: 'p', at: 'alice', text: 'photo · 380 KB', flow: 'media', morphFrom: 'photo · 4.8 MB' }],
        metrics: { QUALITY: 'Standard', SIZE: '4.8 MB → 380 KB', 'BOB DOWNLOADS': '—' },
      },
    },
    {
      title: 'Choosing HD',
      badge: 'documented',
      body: [
        'Alice can tap the HD icon and choose HD before sending, or make HD her default under Storage and data › Media upload quality.',
        'In our model HD files are larger, so they take longer to send; WhatsApp notes HD media may send faster on Wi-Fi.',
      ],
      scene: {
        show: all,
        links,
        chips: [enc('p', 'blob', { text: 'photo HD · 2.1 MB', flow: 'media' })],
        animate: [{ chip: 'p', path: ['alice', 'edge', 'blob'] }],
        bubbles: { alice: { text: 'Photo · HD', ticks: 'sent' } },
        metrics: { QUALITY: 'HD', SIZE: '2.1 MB', 'BOB DOWNLOADS': '—' },
      },
    },
    {
      title: 'A blurry preview arrives first',
      badge: 'model',
      body: [
        'The message itself is tiny. In our model it also carries a small, low-resolution thumbnail, so Bob sees a blurred version of the photo instantly, before the real file is downloaded.',
      ],
      scene: {
        show: all,
        links,
        chips: [
          enc('p', 'blob', { text: 'photo HD · 2.1 MB', flow: 'media' }),
          enc('m', 'bob', { text: 'key · pointer · thumb' }),
        ],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'bob'] }],
        bubbles: { bob: { text: 'Photo (blurred) · tap ↓', muted: true } },
        metrics: { QUALITY: 'HD', SIZE: '2.1 MB', 'BOB DOWNLOADS': 'not yet' },
      },
    },
    {
      title: 'Auto-download rules',
      badge: 'documented',
      body: [
        'Bob’s storage and data settings decide what downloads automatically: photos, voice messages, videos and documents can each be set separately for mobile data, Wi-Fi and roaming.',
        'If a rule says yes, his phone fetches the blob right away. Otherwise, it waits for him to tap.',
      ],
      keyIdea: 'Bob’s settings decide when the blob is fetched.',
      table: {
        head: ['Example rule', 'Photos', 'Videos'],
        rows: [
          ['Wi-Fi', 'auto', 'auto'],
          ['Mobile data', 'auto', 'tap'],
          ['Roaming', 'tap', 'tap'],
        ],
      },
      scene: {
        show: all,
        links,
        focus: [{ id: 'bob', note: 'Wi-Fi: auto-download photos' }],
        chips: [enc('p', 'bob', { text: 'photo HD', flow: 'media' })],
        animate: [{ chip: 'p', path: ['blob', 'edge', 'bob'] }],
        metrics: { QUALITY: 'HD', SIZE: '2.1 MB', 'BOB DOWNLOADS': 'automatically' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'The sender picks the quality; the recipient’s settings pick when to download. The thumbnail bridges the gap so the chat never looks empty.',
        'The table in step 4 is an example. Bob chooses his own rules.',
      ],
      table: {
        head: ['', 'Standard', 'HD'],
        rows: [
          ['Resolution', 'lower', 'higher'],
          ['File size', 'small', 'larger'],
          ['Upload time', 'faster', 'slower'],
          ['Encrypted', 'yes', 'yes'],
        ],
      },
      keyIdea: 'Sender picks quality; recipient picks timing.',
      scene: {
        show: all,
        links,
        chips: [{ id: 'p', at: 'bob', text: 'photo HD', flow: 'media', morphFrom: '▒▒▒▒▒' }],
        bubbles: { alice: { text: 'Photo · HD', ticks: 'read' }, bob: { text: 'Photo · HD' } },
        metrics: { QUALITY: 'sender’s choice', SIZE: 'depends', 'BOB DOWNLOADS': 'his settings' },
      },
    },
  ],
}
