import type { Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const file = { id: 'file', kind: 'blob' as const, label: 'Exported chat', sub: 'chat.txt + media', glyph: 'chat' as const, ...at(0, 3.4) }
const mail = { id: 'mail', kind: 'cloud' as const, label: 'Email / Drive', sub: 'any app', glyph: 'user' as const, ...at(2.9, 1.0) }
const links: Scene['links'] = [
  { from: 'alice', to: 'file', flow: 'request' },
  { from: 'file', to: 'mail', flow: 'danger', dashed: true },
]
const all = ['alice', 'file', 'mail', 'bob']

export const chatExport: Lesson = {
  id: '10.3',
  title: 'Chat Export',
  summary: 'Exporting turns a chat into an ordinary file, outside the app’s encryption.',
  minutes: 4,
  level: 'Beginner',
  metrics: ['FORMAT', 'PROTECTED BY', 'INCLUDES'],
  youWillLearn: [
    'What an exported chat contains',
    'Why it leaves end-to-end encryption behind',
    'Whose privacy an export affects',
  ],
  actors: [cast.alice(-2.9, 3.6), file, mail, cast.bob(2.9, 5.6, { sub: 'other person in the chat' })],
  steps: [
    {
      title: 'Export a chat',
      badge: 'documented',
      body: [
        'From a chat’s menu, Alice chooses Export chat. Her phone writes the conversation to a text file (zipped on iPhone), with or without media. View once messages aren’t included.',
      ],
      scene: {
        show: all,
        links: [links![0]],
        dim: ['mail', 'bob'],
        chips: [{ id: 'f', at: 'file', text: '[18:02] Bob: see you then!', flow: 'request' }],
        animate: [{ chip: 'f', path: ['alice', 'file'] }],
        metrics: { FORMAT: 'text file', 'PROTECTED BY': '—', INCLUDES: 'messages ± media' },
      },
    },
    {
      title: 'It leaves the app’s protection',
      badge: 'documented',
      body: [
        'Alice shares the file through any app: email, a cloud drive, another messenger. From that moment it’s a normal file, readable by whoever has it.',
        'End-to-end encryption protected the messages in transit inside the app. It doesn’t follow a copy Alice exports.',
      ],
      keyIdea: 'An exported chat is just a file.',
      scene: {
        show: all,
        links,
        dim: ['bob'],
        focus: [{ id: 'mail', note: 'plaintext, out of the app' }],
        chips: [{ id: 'f', at: 'mail', text: 'chat.txt', flow: 'danger' }],
        animate: [{ chip: 'f', path: ['file', 'mail'] }],
        metrics: { FORMAT: 'text file', 'PROTECTED BY': 'wherever it’s stored', INCLUDES: 'messages ± media' },
      },
    },
    {
      title: 'Other people’s words are in it',
      badge: 'model',
      body: [
        'The file includes Bob’s messages too. He isn’t told, and he can’t undo it. Exporting is like forwarding a whole conversation at once.',
      ],
      scene: {
        show: all,
        links: [...links!, { from: 'alice', to: 'bob', dashed: true }],
        focus: [{ id: 'bob', note: 'not notified' }],
        chips: [{ id: 'f', at: 'mail', text: 'chat.txt', flow: 'danger' }, { id: 'b', at: 'bob', text: 'his messages', flow: 'request' }],
        metrics: { FORMAT: 'text file', 'PROTECTED BY': 'wherever it’s stored', INCLUDES: 'both sides' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['Export is for keeping or sharing a record. Once exported, the chat is protected only by where the file goes, and it includes everyone’s messages.'],
      table: {
        head: ['', 'In the app', 'Exported file'],
        rows: [
          ['Encrypted in transit', 'yes (E2E)', 'depends on the app used'],
          ['Readable by', 'chat members', 'anyone with the file'],
          ['Can be deleted for everyone', 'yes (within 2 days)', 'no'],
        ],
      },
      keyIdea: 'Encryption protects the chat, not the copies you make.',
      scene: {
        show: all,
        links,
        chips: [{ id: 'f', at: 'mail', text: 'chat.txt', flow: 'danger' }],
        metrics: { FORMAT: 'text ± media', 'PROTECTED BY': 'the destination', INCLUDES: 'everyone’s messages' },
      },
    },
  ],
}
