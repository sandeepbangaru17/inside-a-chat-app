import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['meta', 'notify', 'laptop', 'api', 'phone', 'work', 'tablet']
const waiting: Scene['links'] = [
  { from: 'phone', to: 'notify', flow: 'control', dashed: true },
  { from: 'work', to: 'notify', flow: 'control', dashed: true },
  { from: 'tablet', to: 'notify', flow: 'control', dashed: true },
]

export const tellingDevices: Lesson = {
  id: '3.1',
  title: 'Telling Other Devices',
  summary: 'Alice’s laptop has uploaded a change. How do her other devices find out, without asking the servers every few seconds?',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['DEVICES WAITING', 'REQUESTS', 'SIGNAL'],
  youWillLearn: [
    'Why asking “anything new?” over and over doesn’t scale',
    'What a long-poll connection is',
    'Why the signal carries no file data',
  ],
  actors: [
    cast.meta(-2.4, 0.2),
    cast.notify(2.8, 3.6),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.4, 0.2),
    cast.work(-2.4, 6.8),
    cast.tablet(2.6, 6.6),
  ],
  steps: [
    {
      title: 'Asking over and over',
      badge: 'model',
      body: [
        'Alice’s laptop has just saved a new version of her report on the servers. Her phone, tablet and work laptop don’t know yet.',
        'The simple fix is for every device to ask “anything new?” every few seconds. Most answers would be “no”, and with hundreds of millions of accounts, almost all of those requests would be wasted.',
      ],
      scene: {
        show: all,
        dim: ['notify'],
        links: [
          { from: 'laptop', to: 'api', flow: 'request', dashed: true },
          { from: 'api', to: 'meta' },
          { from: 'phone', to: 'api', flow: 'request', dashed: true },
          { from: 'tablet', to: 'api', flow: 'request', dashed: true },
          { from: 'work', to: 'api', flow: 'request', dashed: true },
        ],
        chips: [
          { id: 'q1', at: 'api', text: 'anything new?', flow: 'request' },
          { id: 'q2', at: 'phone', text: 'no', flow: 'response' },
        ],
        animate: [{ chip: 'q1', path: ['tablet', 'api'] }, { chip: 'q2', path: ['api', 'phone'] }],
        metrics: { 'DEVICES WAITING': '—', REQUESTS: 'constant', SIGNAL: '—' },
      },
    },
    {
      title: 'A connection that waits',
      badge: 'documented',
      body: [
        'Dropbox does it the other way round. Its security whitepaper says each device opens a long-poll connection to a notification service and waits.',
        'Nothing travels while nothing changes. The connection just stays open, so the device hears about a change the moment there is one.',
      ],
      keyIdea: 'Don’t ask again and again; ask once and wait.',
      scene: {
        show: all,
        dim: ['meta'],
        links: waiting,
        focus: [{ id: 'notify', note: 'Holds an open line to each device' }],
        metrics: { 'DEVICES WAITING': '3', REQUESTS: 'one each, held open', SIGNAL: '—' },
      },
    },
    {
      title: 'Something changed',
      badge: 'documented',
      body: [
        'The laptop’s new version is saved. Dropbox says the notification service signals a change by closing the long-poll connection.',
        'The signal says only that something changed. It carries no file names and no contents.',
      ],
      scene: {
        show: all,
        links: [
          { from: 'laptop', to: 'api', flow: 'request', dashed: true },
          { from: 'api', to: 'meta' },
          { from: 'api', to: 'notify' },
          ...waiting!,
        ],
        chips: [
          { id: 'p', at: 'phone', text: 'changed', flow: 'control' },
          { id: 't', at: 'tablet', text: 'changed', flow: 'control' },
          { id: 'w', at: 'work', text: 'changed', flow: 'control' },
        ],
        animate: [[{ chip: 'p', path: ['api', 'notify', 'phone'] }, { chip: 't', path: ['api', 'notify', 'tablet'] }, { chip: 'w', path: ['api', 'notify', 'work'] }]],
        metrics: { 'DEVICES WAITING': '0', REQUESTS: '—', SIGNAL: '“changed”, nothing else' },
      },
    },
    {
      title: 'Then the device asks',
      badge: 'model',
      body: [
        'Each device now makes a normal request to the servers: what has changed since the last change I saw?',
        'The answer is a list of metadata changes, such as “report.docx has a new version, made of these blocks”. Lesson 3.2 follows the download.',
      ],
      scene: {
        show: all,
        dim: ['notify'],
        links: [
          { from: 'phone', to: 'api', flow: 'request', dashed: true },
          { from: 'api', to: 'meta' },
          { from: 'api', to: 'phone', flow: 'response', dashed: true },
        ],
        chips: [
          { id: 'q', at: 'meta', text: 'changes since #41?', flow: 'request' },
          { id: 'a', at: 'phone', text: 'report.docx v2', flow: 'response' },
        ],
        animate: [{ chip: 'q', path: ['phone', 'api', 'meta'] }, { chip: 'a', path: ['meta', 'api', 'phone'] }],
        metrics: { 'DEVICES WAITING': '2', REQUESTS: 'one per change', SIGNAL: '—' },
      },
    },
    {
      title: 'Waiting again',
      badge: 'model',
      body: [
        'Once it is up to date, the phone opens a new long-poll connection and goes back to waiting.',
        'Keeping the signal separate from the data means the notification service stays small and simple: it only has to know which devices care about which accounts and folders.',
      ],
      scene: {
        show: all,
        dim: ['meta', 'laptop'],
        links: waiting,
        chips: [{ id: 'r', at: 'notify', text: 'waiting again', flow: 'control' }],
        animate: [{ chip: 'r', path: ['phone', 'notify'] }],
        metrics: { 'DEVICES WAITING': '3', REQUESTS: 'one each, held open', SIGNAL: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Push a small hint, then let each device pull the change.'],
      table: {
        head: ['Step', 'What happens'],
        rows: [
          ['Wait', 'each device holds a long-poll connection open'],
          ['Signal', 'the notification service closes it: “changed”'],
          ['Ask', 'the device asks the servers what changed'],
          ['Wait again', 'it opens a new connection'],
        ],
      },
      keyIdea: 'The signal says “changed”; the data comes separately.',
      scene: {
        show: all,
        links: [{ from: 'api', to: 'notify' }, { from: 'api', to: 'meta' }, ...waiting!],
        metrics: { 'DEVICES WAITING': '3', REQUESTS: 'few', SIGNAL: 'closing the connection' },
      },
    },
  ],
}
