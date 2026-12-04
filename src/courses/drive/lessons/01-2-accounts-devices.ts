import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['account', 'meta', 'laptop', 'api', 'phone', 'work', 'web', 'tablet']

export const accountsDevices: Lesson = {
  id: '1.2',
  title: 'Accounts and Devices',
  summary: 'What signing up creates, how a device gets linked to your account, and the limits on the free plan.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['STORAGE', 'DEVICES LINKED', 'LIMIT'],
  youWillLearn: [
    'How much space the free plan includes',
    'What “linking a device” means',
    'Why signing in on the web doesn’t count as a device',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.meta(1.6, -0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.phone(2.8, 3.6),
    cast.work(-2.6, 6.8),
    cast.web(0.2, 6.8),
    cast.tablet(2.8, 6.6),
  ],
  steps: [
    {
      title: 'Signing up',
      badge: 'documented',
      body: [
        'Alice creates an account. Dropbox says a Dropbox Basic account includes 2 GB of free storage space; paid plans include more.',
        'The servers create an account record (her email, her plan, her devices) and an empty top-level folder that will hold everything she adds.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'work', 'web', 'tablet'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'account' }, { from: 'api', to: 'meta' }],
        chips: [
          { id: 'a', at: 'account', text: 'Alice · Basic · 2 GB', flow: 'request' },
          { id: 'f', at: 'meta', text: 'empty Dropbox folder', flow: 'request' },
        ],
        animate: [{ chip: 'a', path: ['laptop', 'api', 'account'] }, { chip: 'f', path: ['api', 'meta'] }],
        metrics: { STORAGE: '2 GB', 'DEVICES LINKED': '0', LIMIT: '—' },
      },
    },
    {
      title: 'Linking a device',
      badge: 'model',
      body: [
        'Alice installs the desktop app and signs in. The laptop is now linked: the servers remember it, and from now on it can sync without her typing a password each time.',
        'In this model, the account record keeps a list of linked devices. That list is what she manages later in her settings.',
      ],
      scene: {
        show: all,
        dim: ['phone', 'work', 'web', 'tablet', 'meta'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'account' }],
        chips: [{ id: 'd', at: 'account', text: 'device 1: laptop', flow: 'control' }],
        animate: [{ chip: 'd', path: ['laptop', 'api', 'account'] }],
        metrics: { STORAGE: '2 GB', 'DEVICES LINKED': '1', LIMIT: '—' },
      },
    },
    {
      title: 'Three devices on Basic',
      badge: 'documented',
      body: [
        'She links her phone and her work laptop too. Dropbox says Dropbox Basic users can be logged in on up to three devices at a time.',
        'Her tablet would be a fourth, so on Basic she’d have to unlink one first.',
      ],
      scene: {
        show: all,
        dim: ['web', 'meta'],
        links: [
          { from: 'laptop', to: 'api', dashed: true },
          { from: 'phone', to: 'api', dashed: true },
          { from: 'work', to: 'api', dashed: true },
          { from: 'tablet', to: 'api', flow: 'danger', dashed: true },
          { from: 'api', to: 'account' },
        ],
        chips: [{ id: 't', at: 'tablet', text: 'device limit reached', flow: 'danger' }],
        focus: [{ id: 'account', note: '3 of 3 devices' }],
        metrics: { STORAGE: '2 GB', 'DEVICES LINKED': '3', LIMIT: '3 on Basic' },
      },
    },
    {
      title: 'The web doesn’t count',
      badge: 'documented',
      body: [
        'Alice opens dropbox.com in a browser. Dropbox says logging in to dropbox.com doesn’t count toward the limit or add that device to her device list.',
        'The difference: a linked device keeps a synced copy of her files; a browser just shows what is on the servers.',
      ],
      scene: {
        show: all,
        dim: ['tablet', 'meta'],
        links: [{ from: 'web', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'account' }],
        chips: [{ id: 'w', at: 'web', text: 'files, read from the servers', flow: 'response' }],
        animate: [{ chip: 'w', path: ['api', 'web'] }],
        metrics: { STORAGE: '2 GB', 'DEVICES LINKED': '3', LIMIT: 'web not counted' },
      },
    },
    {
      title: 'Unlinking',
      badge: 'model',
      body: [
        'To make room, Alice unlinks her work laptop from her account settings. In this model the servers drop it from the list and stop syncing with it.',
        'What happens to the files already on that laptop is a separate question, covered with account security in lesson 8.3.',
      ],
      scene: {
        show: all,
        dim: ['web', 'meta'],
        links: [{ from: 'phone', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'account' }, { from: 'tablet', to: 'api', dashed: true }],
        chips: [
          { id: 'u', at: 'account', text: 'work laptop unlinked', flow: 'control' },
          { id: 't', at: 'account', text: 'device 3: tablet', flow: 'control' },
        ],
        animate: [{ chip: 'u', path: ['phone', 'api', 'account'] }, { chip: 't', path: ['tablet', 'api', 'account'] }],
        focus: [{ id: 'work', note: 'Stops syncing' }],
        metrics: { STORAGE: '2 GB', 'DEVICES LINKED': '3', LIMIT: '3 on Basic' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: ['An account is a record on the servers; each linked device is an entry on it.'],
      table: {
        head: ['', 'Dropbox Basic'],
        rows: [
          ['Storage', '2 GB'],
          ['Linked devices', 'up to three at a time'],
          ['dropbox.com in a browser', 'doesn’t count as a device'],
        ],
      },
      keyIdea: 'A linked device syncs; a browser only looks.',
      scene: {
        show: all,
        links: [
          { from: 'laptop', to: 'api', dashed: true },
          { from: 'phone', to: 'api', dashed: true },
          { from: 'tablet', to: 'api', dashed: true },
          { from: 'web', to: 'api', dashed: true },
          { from: 'api', to: 'account' },
        ],
        metrics: { STORAGE: '2 GB', 'DEVICES LINKED': '3', LIMIT: '3 on Basic' },
      },
    },
  ],
}
