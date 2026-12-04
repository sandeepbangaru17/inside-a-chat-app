import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'direct', 'graph', 'push', 'bob', 'carol', 'laptop']
const send: Scene['links'] = [
  { from: 'alice', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'direct' },
]

export const sendingAMessage: Lesson = {
  id: '6.1',
  title: 'Sending a Message',
  summary: 'A message goes to one person, not to followers. How it is checked, stored, and delivered to an open app or a sleeping phone.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['MESSAGE', 'STORED', 'DELIVERED BY'],
  youWillLearn: [
    'Why a message from a stranger lands in Requests',
    'Why messages are kept on the servers',
    'How a message reaches an open app versus a closed one',
  ],
  actors: [
    cast.graph(-2.4, 0.2),
    cast.direct(0, -0.2),
    cast.laptop(2.4, 0.2),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6),
    cast.carol(-1.6, 6.8),
    cast.push(1.4, 6.8),
  ],
  steps: [
    {
      title: 'A message, not a post',
      badge: 'model',
      body: [
        'Alice writes to Bob. Unlike a post, nothing fans out to followers: the message is for the people in one chat.',
        'It goes to the Instagram servers, which hand it to Direct, the part of the system that handles messages (one box here; many services in reality).',
      ],
      scene: {
        show: all,
        dim: ['graph', 'push', 'carol', 'laptop', 'bob'],
        links: send,
        chips: [{ id: 'm', at: 'direct', text: '“Lunch?”', flow: 'request' }],
        animate: [{ chip: 'm', path: ['alice', 'ig', 'direct'] }],
        metrics: { MESSAGE: 'to Bob', STORED: '—', 'DELIVERED BY': '—' },
      },
    },
    {
      title: 'Chat or request',
      badge: 'documented',
      body: [
        'Alice also writes to Carol, who doesn’t follow her. Instagram puts messages from people you don’t follow into a separate requests folder.',
        'Carol can accept, and the chat moves into her inbox, or ignore it. The servers decide which folder by checking the social graph.',
      ],
      keyIdea: 'Strangers knock first.',
      scene: {
        show: all,
        dim: ['push', 'laptop', 'bob'],
        links: [...send!, { from: 'direct', to: 'graph', flow: 'control', dashed: true }, { from: 'ig', to: 'carol', flow: 'request', dashed: true }],
        chips: [{ id: 'r', at: 'carol', text: 'Requests: Alice', flow: 'control' }],
        animate: [{ chip: 'r', path: ['direct', 'ig', 'carol'] }],
        focus: [{ id: 'graph', note: 'Does Carol follow Alice?' }],
        metrics: { MESSAGE: 'to Carol', STORED: '—', 'DELIVERED BY': 'requests folder' },
      },
    },
    {
      title: 'Kept on the servers',
      badge: 'model',
      body: [
        'Direct saves the message in the chat’s history. That’s why Alice sees the whole conversation when she opens Instagram on her laptop: each device downloads the chat from the servers.',
        'Instagram messages aren’t end-to-end encrypted (lesson 6.5), so this server copy is the conversation itself.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'push', 'carol'],
        links: [...send!, { from: 'ig', to: 'laptop', flow: 'response', dashed: true }],
        chips: [{ id: 'h', at: 'laptop', text: 'chat history', flow: 'response' }],
        animate: [{ chip: 'h', path: ['direct', 'ig', 'laptop'] }],
        focus: [{ id: 'direct', note: 'The chat history' }],
        metrics: { MESSAGE: 'to Bob', STORED: 'on the servers', 'DELIVERED BY': '—' },
      },
    },
    {
      title: 'Bob’s app is open',
      badge: 'reported',
      body: [
        'If Bob has Instagram open, his app keeps a connection to the servers, and the message is pushed down it at once.',
        'Meta’s engineers wrote in 2022 that messaging was the part of Instagram’s website that relied on real-time communication, using MQTT, a lightweight protocol for small, frequent updates.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'push', 'carol', 'laptop'],
        links: [...send!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }],
        chips: [{ id: 'd', at: 'bob', text: '“Lunch?”', flow: 'response' }],
        animate: [{ chip: 'd', path: ['direct', 'ig', 'bob'] }],
        metrics: { MESSAGE: 'to Bob', STORED: 'on the servers', 'DELIVERED BY': 'open connection' },
      },
    },
    {
      title: 'Bob’s app is closed',
      badge: 'model',
      body: [
        'If Bob’s app is closed, there is no open connection. The servers ask Apple’s or Google’s push service to wake his phone with a notification.',
        'When Bob opens the chat, his app downloads the message from the history. Nothing is lost while he’s away, because the servers kept it.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'carol', 'laptop'],
        links: [...send!, { from: 'ig', to: 'push', dashed: true }, { from: 'push', to: 'bob', dashed: true }],
        chips: [{ id: 'n', at: 'bob', text: 'Alice: Lunch?', flow: 'response' }],
        animate: [{ chip: 'n', path: ['ig', 'push', 'bob'] }],
        bubbles: { bob: { text: 'App closed', muted: true } },
        metrics: { MESSAGE: 'to Bob', STORED: 'on the servers', 'DELIVERED BY': 'push notification' },
      },
    },
    {
      title: 'Groups',
      badge: 'documented',
      body: [
        'Instagram group chats can hold up to 250 people.',
        'In this model the group message is stored once in the chat’s history, then delivered to each member, over an open connection or a push, exactly as for Bob.',
      ],
      scene: {
        show: all,
        dim: ['graph', 'laptop'],
        links: [...send!, { from: 'ig', to: 'bob', flow: 'response', dashed: true }, { from: 'ig', to: 'push', dashed: true }, { from: 'push', to: 'carol', dashed: true }],
        chips: [
          { id: 'b', at: 'bob', text: 'group msg', flow: 'response' },
          { id: 'c', at: 'carol', text: 'group msg', flow: 'response' },
        ],
        animate: [[{ chip: 'b', path: ['direct', 'ig', 'bob'] }, { chip: 'c', path: ['ig', 'push', 'carol'] }]],
        metrics: { MESSAGE: 'to a group', STORED: 'once', 'DELIVERED BY': 'per member' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'A message goes to Direct, is checked against the social graph (chat or request), saved in the chat history, and delivered live to an open app or by push to a closed one. Every device reads the same server history.',
      ],
      keyIdea: 'Store once, deliver to each device.',
      scene: {
        show: all,
        links: [...send!, { from: 'direct', to: 'graph', flow: 'control', dashed: true }, { from: 'ig', to: 'bob', flow: 'response', dashed: true }, { from: 'ig', to: 'push', dashed: true }],
        metrics: { MESSAGE: 'one chat', STORED: 'server history', 'DELIVERED BY': 'connection or push' },
      },
    },
  ],
}
