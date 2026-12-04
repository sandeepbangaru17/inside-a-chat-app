import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'edge', dashed: true },
  { from: 'edge', to: 'bob', dashed: true },
  { from: 'edge', to: 'carol', dashed: true },
  { from: 'edge', to: 'dave', dashed: true },
  { from: 'edge', to: 'blob', flow: 'media' },
]
const all = ['blob', 'alice', 'edge', 'bob', 'carol', 'dave']
const stored = enc('p', 'blob', { text: 'photo', flow: 'media' })

export const forwarding: Lesson = {
  id: '4.2',
  title: 'Forwarding & Popular Media',
  summary: 'Forwarding sends the same key and pointer again, so the photo doesn’t need to be uploaded twice.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['UPLOADS', 'FORWARD COUNT', 'LABEL'],
  youWillLearn: [
    'Why forwarding a big video is instant',
    'What “Forwarded” and “Forwarded many times” mean',
    'How forwarding limits slow down viral chains',
  ],
  actors: [
    cast.blob(0, 0.3),
    cast.alice(-2.9, 2.8),
    cast.edge(0, 3.1),
    cast.bob(2.9, 2.8),
    cast.dave(-1.5, 6.0),
    cast.carol(1.5, 6.0),
  ],
  steps: [
    {
      title: 'Bob has Alice’s photo',
      badge: 'documented',
      body: [
        'From lesson 4.1, Bob’s phone has the photo plus the message that delivered it: the media key, hash and pointer to the encrypted blob still on the media store.',
      ],
      scene: {
        show: all,
        links,
        dim: ['carol', 'dave'],
        chips: [stored, { id: 'b', at: 'bob', text: 'photo · key · pointer', flow: 'media' }],
        metrics: { UPLOADS: '1', 'FORWARD COUNT': '0', LABEL: '—' },
      },
    },
    {
      title: 'Forward = resend the key and pointer',
      badge: 'documented',
      body: [
        'When Bob forwards the photo to Carol, his phone sends her a new end-to-end encrypted message with the media key, hash and pointer. WhatsApp keeps forwarded media encrypted, temporarily, “to aid in more efficient delivery of additional forwards”.',
        'That’s why forwarding a large video can feel instant.',
      ],
      keyIdea: 'Forwarding sends a new letter with the same key, not a new box.',
      scene: {
        show: all,
        links,
        dim: ['alice', 'dave'],
        chips: [stored, enc('m', 'carol', { text: 'key · pointer' })],
        animate: [{ chip: 'm', path: ['bob', 'edge', 'carol'] }],
        metrics: { UPLOADS: '1 (reused)', 'FORWARD COUNT': '1', LABEL: 'Forwarded' },
      },
    },
    {
      title: 'Carol downloads the same blob',
      badge: 'documented',
      body: [
        'Carol’s phone fetches the encrypted blob with the pointer, verifies the hash and decrypts it with the key from Bob’s message.',
        'The media store never learns what the photo is, only that the same blob was downloaded again.',
      ],
      scene: {
        show: all,
        links,
        dim: ['alice', 'dave'],
        focus: [{ id: 'carol', note: 'Forwarded' }],
        chips: [stored, enc('d', 'carol', { text: 'photo', flow: 'media' })],
        animate: [{ chip: 'd', path: ['blob', 'edge', 'carol'] }],
        metrics: { UPLOADS: '1 (reused)', 'FORWARD COUNT': '1', LABEL: 'Forwarded' },
      },
    },
    {
      title: '“Forwarded many times”',
      badge: 'documented',
      body: [
        'A forwarded message shows a “Forwarded” label. Once it has been forwarded through a chain of five or more chats, it shows “Forwarded many times” with a double-arrow icon.',
        'Say the photo has hopped from chat to chat and reaches Dave on its fifth forward. The count travels with the message; the label is a nudge that it didn’t come from a close contact.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'dave' }],
        bubbles: { dave: { text: '» Forwarded many times' } },
        chips: [stored, enc('m', 'dave', { text: 'key · pointer · count 5' })],
        animate: [{ chip: 'm', path: ['carol', 'edge', 'dave'] }],
        metrics: { UPLOADS: '1 (reused)', 'FORWARD COUNT': '5+', LABEL: 'Forwarded many times' },
      },
    },
    {
      title: 'Forwarding limits',
      badge: 'documented',
      body: [
        'You can forward a message to up to five people or groups at a time. A message that was forwarded to you can only be shared with one additional group chat.',
        'WhatsApp says the limits keep chats personal and help prevent spam and misinformation.',
      ],
      keyIdea: 'Friction slows viral chains without reading the messages.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'dave' }],
        bubbles: { dave: { text: 'Forward to: 1 group chat max', muted: true } },
        chips: [stored, { id: 'x', at: 'dave', text: 'forward to 5 groups', flow: 'danger', erased: true }],
        metrics: { UPLOADS: '1 (reused)', 'FORWARD COUNT': '5+', LABEL: 'limit: 1 group chat' },
      },
    },
    {
      title: 'Popular media and expiry',
      badge: 'model',
      body: [
        'Blobs on the media store are kept only temporarily. While a popular file is being downloaded again and again, it’s natural to serve it from caches close to users; that part is our model.',
        'Either way the store only ever handles ciphertext, and every recipient needs the key from a message to open it.',
      ],
      table: {
        head: ['', 'New photo', 'Forward'],
        rows: [
          ['Upload', 'yes', 'reused'],
          ['New E2E message', 'yes', 'yes'],
          ['Same media key', '—', 'yes'],
          ['Label', '—', 'Forwarded / many times'],
        ],
      },
      scene: {
        show: all,
        links,
        focus: [{ id: 'blob', note: 'kept temporarily' }],
        chips: [stored],
        metrics: { UPLOADS: '1', 'FORWARD COUNT': 'travels with msg', LABEL: 'shown to recipients' },
      },
    },
  ],
}
