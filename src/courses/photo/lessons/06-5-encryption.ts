import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'direct', 'bob', 'keys', 'outside']
const chat: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'direct' },
  { from: 'ig', to: 'bob', flow: 'response', dashed: true },
]

export const encryption: Lesson = {
  id: '6.5',
  title: 'Encryption, Then and Now',
  summary: 'Instagram tested end-to-end encrypted chats, then ended them on 8 May 2026. What that changes about who can read a message.',
  minutes: 6,
  level: 'Intermediate',
  metrics: ['E2EE', 'SERVER HOLDS', 'LEGAL REQUESTS'],
  youWillLearn: [
    'What end-to-end encryption means',
    'What Instagram says about it today',
    'Who can read a message when it isn’t end-to-end encrypted',
  ],
  actors: [
    cast.keys(-0.4, -0.2),
    cast.alice(-3, 3.4),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.4),
    cast.direct(-1.6, 6.8),
    cast.outside(1.4, 6.8, { label: 'Legal request', sub: 'court orders · warrants' }),
  ],
  steps: [
    {
      title: 'What end-to-end means',
      badge: 'model',
      body: [
        'With end-to-end encryption, Alice’s phone scrambles a message with a key that only her phone and Bob’s phone hold. The servers pass along and store gibberish they can’t read.',
        'Lesson 6.1’s chat history would then be locked boxes, and the company couldn’t open them even if asked.',
      ],
      keyIdea: 'End-to-end: only the two ends hold the key.',
      scene: {
        show: all,
        dim: ['outside'],
        links: [...chat!, { from: 'keys', to: 'alice', dashed: true }, { from: 'keys', to: 'bob', dashed: true }],
        chips: [{ id: 'g', at: 'direct', text: '8f3a…c1 (locked)', flow: 'request', encrypted: true }],
        animate: [{ chip: 'g', path: ['alice', 'ig', 'direct'] }],
        metrics: { E2EE: 'the idea', 'SERVER HOLDS': 'locked boxes', 'LEGAL REQUESTS': '—' },
      },
    },
    {
      title: 'Then: a test',
      badge: 'documented',
      body: [
        'Meta tested end-to-end encrypted chats on Instagram as something people could choose for a chat. It was never how ordinary Instagram messages worked.',
        'Most Instagram messages were never end-to-end encrypted, even while the test ran.',
      ],
      scene: {
        show: all,
        dim: ['outside'],
        links: [...chat!, { from: 'keys', to: 'alice', dashed: true }, { from: 'keys', to: 'bob', dashed: true }],
        focus: [{ id: 'keys', note: 'Only in chats that opted in' }],
        metrics: { E2EE: 'opt-in test', 'SERVER HOLDS': 'mostly readable chats', 'LEGAL REQUESTS': '—' },
      },
    },
    {
      title: 'Now: no longer supported',
      badge: 'documented',
      body: [
        'Instagram’s Help Center says: “End-to-end encrypted messaging on Instagram is no longer supported as of 8 May 2026.”',
        'People with affected chats are shown instructions to download any media or messages they want to keep; on an older version of the app, they may need to update first.',
      ],
      keyIdea: 'Since 8 May 2026: no end-to-end encryption in Instagram chats.',
      scene: {
        show: all,
        dim: ['outside', 'bob'],
        links: [{ from: 'ig', to: 'alice', flow: 'response', dashed: true }, { from: 'ig', to: 'direct' }],
        chips: [
          { id: 'k', at: 'keys', text: 'E2EE', flow: 'danger', erased: true },
          { id: 'd', at: 'alice', text: 'download your chats', flow: 'response' },
        ],
        animate: [{ chip: 'd', path: ['direct', 'ig', 'alice'] }],
        metrics: { E2EE: 'ended 8 May 2026', 'SERVER HOLDS': 'readable chats', 'LEGAL REQUESTS': '—' },
      },
    },
    {
      title: 'What the servers hold',
      badge: 'model',
      body: [
        'Without end-to-end encryption, the chat history in Direct is something Instagram’s own systems can read. That is what lets your chats appear on a new phone or the website with no key to move.',
        'It also means the company, not just Alice and Bob, has access to the conversation. Meta’s policies, not cryptography, decide what is done with it.',
      ],
      keyIdea: 'Convenience and access come from the same server copy.',
      scene: {
        show: all,
        dim: ['keys', 'outside'],
        links: chat,
        chips: [{ id: 'p', at: 'direct', text: '“Lunch at 1?”', flow: 'request' }],
        animate: [{ chip: 'p', path: ['alice', 'ig', 'direct'] }],
        metrics: { E2EE: 'none', 'SERVER HOLDS': 'readable messages', 'LEGAL REQUESTS': '—' },
      },
    },
    {
      title: 'Legal requests',
      badge: 'documented',
      body: [
        'Meta’s guidelines for law enforcement in the United States say message contents require a search warrant, while basic subscriber records need only a subpoena and other non-content records a court order.',
        'It also says it can preserve records for 90 days on an official request. Because Instagram chats aren’t end-to-end encrypted, contents exist on the servers to hand over when the law requires it.',
      ],
      scene: {
        show: all,
        dim: ['keys', 'alice', 'bob'],
        links: [{ from: 'outside', to: 'ig', flow: 'control', dashed: true }, { from: 'ig', to: 'direct' }],
        chips: [{ id: 'w', at: 'ig', text: 'search warrant', flow: 'control' }],
        animate: [{ chip: 'w', path: ['outside', 'ig'] }],
        metrics: { E2EE: 'none', 'SERVER HOLDS': 'readable messages', 'LEGAL REQUESTS': 'contents: warrant' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'End-to-end encryption would let only the two phones read a chat. On Instagram it was an opt-in test, and it’s no longer supported as of 8 May 2026. So Instagram messages are held in a form Instagram’s systems can read, and they can be reached by legal process such as a warrant.',
      ],
      keyIdea: 'Treat Instagram messages as readable by Instagram.',
      scene: {
        show: all,
        dim: ['keys'],
        links: [...chat!, { from: 'outside', to: 'ig', flow: 'control', dashed: true }],
        metrics: { E2EE: 'ended 8 May 2026', 'SERVER HOLDS': 'readable chats', 'LEGAL REQUESTS': 'can reach contents' },
      },
    },
  ],
}
