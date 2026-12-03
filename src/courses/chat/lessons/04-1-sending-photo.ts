import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'edge', flow: 'request', dashed: true },
  { from: 'edge', to: 'bob', flow: 'request', dashed: true },
  { from: 'edge', to: 'blob', flow: 'media' },
]
const all = ['alice', 'edge', 'bob', 'blob']

export const sendingPhoto: Lesson = {
  id: '4.1',
  title: 'Sending a Photo',
  summary: 'The photo travels separately from the message: an encrypted blob on the media store, and its key inside the end-to-end encrypted message.',
  minutes: 10,
  level: 'Intermediate',
  metrics: ['PHOTO', 'KEY', 'SERVER SEES'],
  youWillLearn: [
    'Why media is encrypted with its own one-time key',
    'How the photo and its key take different routes',
    'How Bob checks the download wasn’t tampered with',
  ],
  actors: [cast.blob(0, 0.3), stage.alice, stage.edge, stage.bob],
  steps: [
    {
      title: 'Alice picks a photo',
      badge: 'documented',
      body: [
        'Alice chooses a photo and taps send. Unless she picks HD, the app first compresses it to a smaller standard-quality version (lesson 4.4).',
        'Photos are too big to push through the chat connection like text, so they take a separate route.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice' }],
        chips: [{ id: 'p', at: 'alice', text: 'photo.jpg · 1.2 MB', flow: 'media' }],
        bubbles: { alice: { text: 'Photo · sending…', ticks: 'pending' } },
        metrics: { PHOTO: 'on Alice’s phone', KEY: '—', 'SERVER SEES': 'nothing yet' },
      },
    },
    {
      title: 'A fresh key just for this photo',
      badge: 'documented',
      body: [
        'Alice’s phone generates new random keys for this one file: a 32-byte AES-256 key to encrypt it and a 32-byte HMAC-SHA256 key to authenticate it.',
        'These keys are used for this photo only and are separate from the chat session keys.',
      ],
      keyIdea: 'Every attachment gets its own one-time key.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice', note: 'AES-256 key + HMAC key' }],
        chips: [
          { id: 'p', at: 'alice', text: 'photo.jpg · 1.2 MB', flow: 'media' },
          { id: 'k', at: 'alice', text: 'media key', flow: 'control' },
        ],
        metrics: { PHOTO: 'on Alice’s phone', KEY: 'new, on Alice’s phone', 'SERVER SEES': 'nothing yet' },
      },
    },
    {
      title: 'Encrypt the photo',
      badge: 'documented',
      body: [
        'The photo is encrypted with AES-256 in CBC mode using a random IV, and an HMAC-SHA256 is appended so any change to the bytes can be detected.',
        'The phone also computes a SHA-256 hash of the encrypted file.',
      ],
      scene: {
        show: all,
        links,
        chips: [
          enc('p', 'alice', { text: 'photo', flow: 'media', morphFrom: 'photo.jpg · 1.2 MB' }),
          { id: 'k', at: 'alice', text: 'media key', flow: 'control' },
        ],
        metrics: { PHOTO: 'encrypted blob', KEY: 'on Alice’s phone', 'SERVER SEES': 'nothing yet' },
      },
    },
    {
      title: 'Upload the encrypted blob',
      badge: 'documented',
      body: [
        'The encrypted file is uploaded to the media store. To the server it’s just a stream of random-looking bytes.',
      ],
      keyIdea: 'The server stores a blob it can’t open.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'blob' }],
        chips: [
          enc('p', 'blob', { text: 'photo', flow: 'media' }),
          { id: 'k', at: 'alice', text: 'media key', flow: 'control' },
        ],
        animate: [{ chip: 'p', path: ['alice', 'edge', 'blob'] }],
        metrics: { PHOTO: 'on media store (encrypted)', KEY: 'on Alice’s phone', 'SERVER SEES': 'random bytes' },
      },
    },
    {
      title: 'Get back a pointer',
      badge: 'documented',
      body: [
        'The media store returns a pointer, a reference that says where the blob can be downloaded from.',
      ],
      scene: {
        show: all,
        links,
        chips: [
          enc('p', 'blob', { text: 'photo', flow: 'media' }),
          { id: 'u', at: 'alice', text: 'pointer → blob', flow: 'response' },
          { id: 'k', at: 'alice', text: 'media key', flow: 'control' },
        ],
        animate: [{ chip: 'u', path: ['blob', 'edge', 'alice'] }],
        metrics: { PHOTO: 'on media store (encrypted)', KEY: 'on Alice’s phone', 'SERVER SEES': 'random bytes' },
      },
    },
    {
      title: 'The key goes inside a normal message',
      badge: 'documented',
      body: [
        'Alice now sends Bob an ordinary end-to-end encrypted message. Inside it: the AES key, the HMAC key, the SHA-256 hash and the pointer. A small preview thumbnail is reportedly included too.',
        'Only Bob’s phone can open this message, so only Bob gets the key.',
      ],
      keyIdea: 'Blob and key travel by different roads.',
      scene: {
        show: all,
        links,
        chips: [
          enc('p', 'blob', { text: 'photo', flow: 'media' }),
          enc('m', 'bob', { text: 'key · hash · pointer' }),
        ],
        animate: [{ chip: 'm', path: ['alice', 'edge', 'bob'] }],
        bubbles: { alice: { text: 'Photo', ticks: 'sent' } },
        metrics: { PHOTO: 'on media store (encrypted)', KEY: 'in an E2E message', 'SERVER SEES': 'two opaque things' },
      },
    },
    {
      title: 'Bob opens the message',
      badge: 'documented',
      body: [
        'Bob’s phone decrypts the message with its session keys and finds the media key, the hash and the pointer.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'bob' }],
        chips: [
          enc('p', 'blob', { text: 'photo', flow: 'media' }),
          { id: 'm', at: 'bob', text: 'key · hash · pointer', flow: 'request', morphFrom: '▒▒▒▒▒' },
        ],
        bubbles: { alice: { text: 'Photo', ticks: 'delivered' } },
        metrics: { PHOTO: 'on media store (encrypted)', KEY: 'on Bob’s phone', 'SERVER SEES': 'two opaque things' },
      },
    },
    {
      title: 'Download and verify',
      badge: 'documented',
      body: [
        'Bob’s phone downloads the blob using the pointer, then checks its SHA-256 hash and HMAC. If even one byte was altered in transit or on the server, the check fails and the photo is rejected.',
      ],
      keyIdea: 'The hash proves Bob got exactly what Alice sent.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'bob', note: 'hash ✓  HMAC ✓' }],
        chips: [enc('p', 'bob', { text: 'photo', flow: 'media' })],
        animate: [{ chip: 'p', path: ['blob', 'edge', 'bob'] }],
        metrics: { PHOTO: 'downloaded (encrypted)', KEY: 'on Bob’s phone', 'SERVER SEES': 'a download' },
      },
    },
    {
      title: 'Decrypt and show',
      badge: 'documented',
      body: [
        'With the key from the message, Bob’s phone decrypts the blob and shows the photo. When he views it, Alice gets blue ticks as usual.',
      ],
      scene: {
        show: all,
        links,
        chips: [{ id: 'p', at: 'bob', text: 'photo.jpg', flow: 'media', morphFrom: '▒▒▒▒▒' }],
        bubbles: { alice: { text: 'Photo', ticks: 'read' }, bob: { text: 'Photo from Alice' } },
        metrics: { PHOTO: 'on Bob’s phone', KEY: 'on both phones', 'SERVER SEES': 'never the photo' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Media and its key split up on purpose. The server carries both but can open neither.'],
      table: {
        head: ['What', 'Route', 'Server can read?'],
        rows: [
          ['Encrypted photo', 'media store', 'no'],
          ['Media key + hash', 'inside E2E message', 'no'],
          ['Pointer', 'inside E2E message', 'no'],
          ['Upload / download', 'via servers', 'size & timing'],
        ],
      },
      keyIdea: 'Lock the box, then mail the key in a sealed letter.',
      scene: {
        show: all,
        links,
        chips: [
          enc('p', 'blob', { text: 'photo', flow: 'media' }),
          { id: 'a', at: 'alice', text: 'photo.jpg', flow: 'media' },
          { id: 'b', at: 'bob', text: 'photo.jpg', flow: 'media' },
        ],
        metrics: { PHOTO: 'on both phones', KEY: 'only the phones', 'SERVER SEES': 'size & timing' },
      },
    },
  ],
}
