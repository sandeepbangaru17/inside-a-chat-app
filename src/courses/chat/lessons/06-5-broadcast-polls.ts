import type { Lesson, Scene } from '../../../engine/types'
import { enc, groupLinks as G, groupStage as S } from './cast'

const links: Scene['links'] = [G.alice, ...G.members]
const all = ['alice', 'edge', 'bob', 'carol', 'dave']

export const broadcastPolls: Lesson = {
  id: '6.5',
  title: 'Broadcast Lists & Polls',
  summary: 'A broadcast list is just many 1:1 messages sent at once. A poll is a message whose votes come back as encrypted messages.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['FEATURE', 'COPIES SENT', 'WHO COUNTS'],
  youWillLearn: [
    'How a broadcast list differs from a group',
    'Why some people don’t receive a broadcast',
    'How poll votes stay private to the chat',
  ],
  actors: [S.alice, S.edge, S.bob, S.carol, S.dave],
  steps: [
    {
      title: 'Broadcast = many 1:1 messages',
      badge: 'documented',
      body: [
        'Alice sends one message to her “Customers” broadcast list. Each recipient gets it as an ordinary message in their 1:1 chat with her, and replies come back to that 1:1 chat.',
        'In our model, her phone encrypts a separate copy for each recipient over their 1:1 sessions. Lists can have up to 256 contacts.',
      ],
      keyIdea: 'A broadcast list is a shortcut, not a group.',
      scene: {
        show: all,
        links,
        chips: [enc('b', 'bob', { text: 'for Bob' }), enc('c', 'carol', { text: 'for Carol' }), enc('d', 'dave', { text: 'for Dave' })],
        animate: [[
          { chip: 'b', path: ['alice', 'edge', 'bob'] },
          { chip: 'c', path: ['alice', 'edge', 'carol'] },
          { chip: 'd', path: ['alice', 'edge', 'dave'] },
        ]],
        bubbles: { carol: { text: 'Alice: New stock in!' } },
        metrics: { FEATURE: 'broadcast list', 'COPIES SENT': '3 (one each)', 'WHO COUNTS': '—' },
      },
    },
    {
      title: 'Only people who saved your number',
      badge: 'documented',
      body: [
        'A broadcast only reaches people who have Alice’s number saved in their contacts. Dave hasn’t saved it, so he doesn’t get the message.',
        'This stops broadcast lists from being used to message strangers.',
      ],
      scene: {
        show: all,
        links: [G.alice, G.members[0], G.members[1]],
        dim: ['dave'],
        focus: [{ id: 'dave', note: 'hasn’t saved Alice' }],
        chips: [enc('b', 'bob', { text: 'for Bob' }), enc('c', 'carol', { text: 'for Carol' })],
        animate: [[
          { chip: 'b', path: ['alice', 'edge', 'bob'] },
          { chip: 'c', path: ['alice', 'edge', 'carol'] },
        ]],
        metrics: { FEATURE: 'broadcast list', 'COPIES SENT': '2', 'WHO COUNTS': '—' },
      },
    },
    {
      title: 'A poll is a special message',
      badge: 'model',
      body: [
        'In a group, Alice creates a poll: a question with up to 12 options. In our model it is sent like any other end-to-end encrypted message.',
      ],
      scene: {
        show: all,
        links,
        chips: [enc('m', 'bob', { text: 'poll' }), enc('m1', 'carol', { text: 'poll' }), enc('m2', 'dave', { text: 'poll' })],
        animate: [
          { chip: 'm', path: ['alice', 'edge'] },
          [
            { chip: 'm', path: ['edge', 'bob'] },
            { chip: 'm1', path: ['edge', 'carol'] },
            { chip: 'm2', path: ['edge', 'dave'] },
          ],
        ],
        bubbles: { alice: { text: 'Poll: Pizza or tacos?', ticks: 'delivered' } },
        metrics: { FEATURE: 'poll', 'COPIES SENT': 'group fan-out', 'WHO COUNTS': '—' },
      },
    },
    {
      title: 'Votes come back as messages',
      badge: 'model',
      body: [
        'When Bob and Carol vote, in our model each vote is sent back as an end-to-end encrypted message to the chat. The poll’s creator can also choose to hide voter names.',
        'In our model, each phone tallies the votes it receives and draws the results.',
      ],
      keyIdea: 'Votes are messages; phones count them.',
      scene: {
        show: all,
        links,
        chips: [
          enc('vb', 'alice', { text: 'vote', flow: 'read' }),
          enc('vc', 'alice', { text: 'vote', flow: 'read' }),
        ],
        animate: [[
          { chip: 'vb', path: ['bob', 'edge', 'alice'] },
          { chip: 'vc', path: ['carol', 'edge', 'alice'] },
        ]],
        bubbles: { alice: { text: 'Pizza 2 · Tacos 0' } },
        metrics: { FEATURE: 'poll', 'COPIES SENT': 'one per vote', 'WHO COUNTS': 'each phone' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Neither feature needs new server machinery. Broadcast lists reuse 1:1 chats, and polls reuse encrypted messages for both the question and the votes.'],
      table: {
        head: ['', 'Broadcast list', 'Group'],
        rows: [
          ['Recipients see', '1:1 chat', 'group chat'],
          ['Replies go to', 'Alice only', 'everyone'],
          ['Encryption', 'per recipient', 'Sender Key'],
          ['Size', '≤ 256', '≤ 1,024'],
        ],
      },
      keyIdea: 'Reuse the basics: 1:1 messages and encrypted votes.',
      scene: {
        show: all,
        links,
        bubbles: { alice: { text: 'Pizza 2 · Tacos 0' } },
        metrics: { FEATURE: 'both', 'COPIES SENT': 'per recipient', 'WHO COUNTS': 'phones' },
      },
    },
  ],
}
