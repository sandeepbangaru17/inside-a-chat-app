import type { Lesson, Scene } from '../../../engine/types'
import { at, cast, enc, stage } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'bob', dashed: true },
  { from: 'edge', to: 'blob', flow: 'media' },
]
const chat = links!.slice(0, 2)
const base = ['alice', 'edge', 'bob', 'blob']

export const voiceDocsLocation: Lesson = {
  id: '4.3',
  title: 'Voice, Documents & Location',
  summary: 'Voice notes, files and stickers ride the same encrypted-media path as photos. Locations and link previews are just data inside a message.',
  minutes: 7,
  level: 'Beginner',
  metrics: ['TYPE', 'ROUTE', 'E2E'],
  youWillLearn: [
    'Which message types go via the media store',
    'How live location keeps updating',
    'Why link previews are made by the sender',
  ],
  actors: [
    { id: 'site', kind: 'cloud', label: 'news.example', sub: 'a website', glyph: 'chat', ...at(-2.8, 0.4) },
    cast.blob(0, 0.3),
    stage.alice,
    stage.edge,
    stage.bob,
  ],
  steps: [
    {
      title: 'Voice messages',
      badge: 'documented',
      body: [
        'A voice message is recorded into an audio file, then sent exactly like a photo: encrypted with a fresh key, uploaded as a blob, with the key going inside an end-to-end encrypted message.',
        'When Bob plays it, Alice sees a blue microphone: a “played” receipt on top of the usual ticks.',
      ],
      keyIdea: 'Audio is just another encrypted blob.',
      scene: {
        show: base,
        links,
        chips: [
          enc('v', 'blob', { text: 'voice 0:42', flow: 'media' }),
          enc('m', 'bob', { text: 'key · pointer' }),
        ],
        animate: [{ chip: 'v', path: ['alice', 'edge', 'blob'] }, { chip: 'm', path: ['alice', 'edge', 'bob'] }],
        bubbles: { alice: { text: 'Voice message 0:42', ticks: 'delivered' } },
        metrics: { TYPE: 'voice message', ROUTE: 'media store', E2E: 'yes' },
      },
    },
    {
      title: 'Documents',
      badge: 'documented',
      body: [
        'PDFs, spreadsheets, zip files and other documents use the same path. Files up to 2 GB can be sent.',
        'The file name and size usually show before Bob downloads it; in our model that information travels inside the encrypted message, not in the clear.',
      ],
      scene: {
        show: base,
        links,
        chips: [
          enc('d', 'blob', { text: 'report.pdf', flow: 'media' }),
          enc('m', 'bob', { text: 'key · name · size' }),
        ],
        animate: [{ chip: 'd', path: ['alice', 'edge', 'blob'] }, { chip: 'm', path: ['alice', 'edge', 'bob'] }],
        bubbles: { bob: { text: 'report.pdf · 4.1 MB' } },
        metrics: { TYPE: 'document (≤ 2 GB)', ROUTE: 'media store', E2E: 'yes' },
      },
    },
    {
      title: 'Stickers and GIFs',
      badge: 'documented',
      body: [
        'Stickers are small images (512 × 512 pixels, up to 100 KB, or 500 KB if animated), and GIFs are short animations. In our model both travel as encrypted media too.',
      ],
      scene: {
        show: base,
        links,
        chips: [enc('s', 'blob', { text: 'sticker.webp', flow: 'media' })],
        animate: [{ chip: 's', path: ['alice', 'edge', 'blob'] }],
        bubbles: { bob: { text: 'Sticker from Alice' } },
        metrics: { TYPE: 'sticker / GIF', ROUTE: 'media store', E2E: 'yes' },
      },
    },
    {
      title: 'Sharing a location',
      badge: 'documented',
      body: [
        'A shared location is small: coordinates and maybe a place name. It goes straight inside the end-to-end encrypted message, no media store needed.',
        'In our model, Bob’s phone draws the map preview on its side.',
      ],
      scene: {
        show: base,
        links: chat,
        dim: ['blob'],
        chips: [enc('l', 'bob', { text: '51.50, -0.12' })],
        animate: [{ chip: 'l', path: ['alice', 'edge', 'bob'] }],
        bubbles: { bob: { text: 'Location: Café Central' } },
        metrics: { TYPE: 'location', ROUTE: 'inside the message', E2E: 'yes' },
      },
    },
    {
      title: 'Live location',
      badge: 'documented',
      body: [
        'Live location keeps sharing as Alice moves, for a length of time she picks, or until she stops it. It is end-to-end encrypted.',
        'In our model, her phone sends a fresh encrypted position every so often while sharing is on.',
      ],
      keyIdea: 'Live location is a stream of small encrypted updates.',
      scene: {
        show: base,
        links: chat,
        dim: ['blob'],
        chips: [
          enc('a', 'bob', { text: 'pos @ 18:02' }),
          enc('b', 'bob', { text: 'pos @ 18:03' }),
        ],
        animate: [{ chip: 'a', path: ['alice', 'edge', 'bob'] }, { chip: 'b', path: ['alice', 'edge', 'bob'] }],
        bubbles: { alice: { text: 'Sharing live location' } },
        metrics: { TYPE: 'live location', ROUTE: 'repeated messages', E2E: 'yes' },
      },
    },
    {
      title: 'Link previews come from the sender',
      badge: 'documented',
      body: [
        'When Alice pastes a link, her phone fetches the page and builds the preview: title, description and a thumbnail. The preview is then sent inside the encrypted message.',
        'Bob’s phone doesn’t contact the website until he taps the link, so the site doesn’t learn who received it.',
      ],
      keyIdea: 'The sender fetches the preview, not the recipient.',
      scene: {
        show: [...base, 'site'],
        links: [...chat, { from: 'alice', to: 'site', flow: 'response' }],
        dim: ['blob'],
        chips: [
          { id: 'p', at: 'alice', text: 'title · image', flow: 'response' },
          enc('m', 'bob', { text: 'link + preview' }),
        ],
        animate: [{ chip: 'p', path: ['site', 'alice'] }, { chip: 'm', path: ['alice', 'edge', 'bob'] }],
        bubbles: { bob: { text: 'Big news today ↗' } },
        metrics: { TYPE: 'link preview', ROUTE: 'inside the message', E2E: 'yes' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Anything big becomes an encrypted blob; anything small rides inside the message. Either way, it’s end-to-end encrypted.'],
      table: {
        head: ['Type', 'Route', 'E2E'],
        rows: [
          ['Voice message', 'media store', 'yes'],
          ['Document ≤ 2 GB', 'media store', 'yes'],
          ['Sticker / GIF', 'media store', 'yes'],
          ['Location', 'in message', 'yes'],
          ['Live location', 'repeated messages', 'yes'],
          ['Link preview', 'in message, by sender', 'yes'],
        ],
      },
      keyIdea: 'Big things are blobs, small things are messages.',
      scene: {
        show: [...base, 'site'],
        links,
        dim: ['site'],
        chips: [enc('v', 'blob', { text: 'voice · docs · stickers', flow: 'media' })],
        metrics: { TYPE: 'all of them', ROUTE: 'blob or message', E2E: 'yes' },
      },
    },
  ],
}
