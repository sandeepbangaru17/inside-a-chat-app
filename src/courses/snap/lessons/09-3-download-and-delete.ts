import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const exp: ActorDef = { id: 'export', kind: 'blob', label: 'Your data export', sub: 'a download link', glyph: 'user', ...at(-2.4, 6.4) }
const all = ['alice', 'snap', 'account', 'memories', 'friends', 'export', 'bob', 'outside']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'account' },
  { from: 'snap', to: 'memories' },
  { from: 'snap', to: 'friends' },
]

export const downloadAndDelete: Lesson = {
  id: '9.3',
  title: 'Download My Data and Delete Account',
  summary: 'Getting a copy of what Snap holds about you, and what really happens when you delete your account.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['ACCOUNT', 'YOUR DATA', 'DAYS'],
  youWillLearn: [
    'How to request a copy of your data, and what is in it',
    'The two stages of deleting an account',
    'What deleting can’t reach',
  ],
  actors: [
    cast.alice(-3, 3.2),
    cast.snap(0, 3),
    cast.account(-1.2, 0.2),
    cast.memories(1.6, 0.4),
    cast.friends(2.8, 2.6),
    exp,
    cast.bob(2.4, 5.6, { label: "Bob's phone" }),
    cast.outside(0.4, 7.4),
  ],
  steps: [
    {
      title: 'Asking for a copy',
      badge: 'documented',
      body: [
        'Alice can request her data from the app’s settings (My Data) or from Snap’s accounts website. She picks which categories she wants and a date range.',
        'Snap gathers it and emails her when it is ready to download, which Snap says usually takes up to 7 days.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'outside'],
        links: [...base!, { from: 'snap', to: 'export', flow: 'response', dashed: true }],
        chips: [{ id: 'e', at: 'export', text: 'mydata.zip', flow: 'response' }],
        animate: [{ chip: 'e', path: ['account', 'snap', 'export'] }],
        metrics: { ACCOUNT: 'active', 'YOUR DATA': 'being copied', DAYS: 'up to 7' },
      },
    },
    {
      title: 'What is in it',
      badge: 'documented',
      body: [
        'The export is grouped into categories. A few of them:',
        'Opened snaps and viewed chats won’t be there: they were already deleted. Snap History is a record of who and when, not the snaps themselves.',
      ],
      table: {
        head: ['Category', 'Holds'],
        rows: [
          ['Login History and Account Information', 'logins, devices, account details'],
          ['Snap History', 'who you sent snaps to and when'],
          ['Saved Chat History', 'chats that were saved'],
          ['Memories', 'your saved snaps'],
          ['Friends, Location, Search History', 'what the names say'],
        ],
      },
      scene: {
        show: all,
        dim: ['bob', 'outside'],
        links: [...base!, { from: 'snap', to: 'export', flow: 'response', dashed: true }],
        focus: [{ id: 'export', note: 'Categories you picked' }],
        metrics: { ACCOUNT: 'active', 'YOUR DATA': 'a copy', DAYS: '—' },
      },
    },
    {
      title: 'Deleting: first, deactivated',
      badge: 'documented',
      body: [
        'When Alice deletes her account, it is first deactivated for 30 days. Friends can no longer contact her or see her.',
        'If she changes her mind, she just logs in again during those 30 days and the account comes back.',
      ],
      keyIdea: 'Thirty days to change your mind.',
      scene: {
        show: all,
        dim: ['export', 'outside'],
        links: [...base!, { from: 'bob', to: 'snap', flow: 'danger', dashed: true }],
        chips: [{ id: 'x', at: 'snap', text: 'chat to Alice', flow: 'danger', erased: true }],
        animate: [{ chip: 'x', path: ['bob', 'snap'] }],
        focus: [{ id: 'account', note: 'Deactivated' }],
        metrics: { ACCOUNT: 'deactivated', 'YOUR DATA': 'still stored', DAYS: '0–30' },
      },
    },
    {
      title: 'Then, deleted',
      badge: 'documented',
      body: [
        'After the 30 days, Snap starts permanently deleting the account and its data, which takes up to another 30 days (180 in India).',
        'Snap also says some data from deleted accounts is kept for legal, security and business reasons. So deletion removes the account, not necessarily every record.',
      ],
      scene: {
        show: all,
        dim: ['export', 'bob', 'outside'],
        links: base,
        chips: [
          { id: 'a', at: 'account', text: 'alice_23', flow: 'danger', erased: true },
          { id: 'm', at: 'memories', text: 'Memories', flow: 'danger', erased: true },
        ],
        metrics: { ACCOUNT: 'deleted', 'YOUR DATA': 'mostly gone', DAYS: '30–60' },
      },
    },
    {
      title: 'Copies Snap doesn’t hold',
      badge: 'model',
      body: [
        'Deleting the account can only remove what is on Snap’s servers. A screenshot Bob took, a snap he saved to his camera roll, or the export Alice downloaded all live somewhere else.',
        'If Alice wants to keep her Memories, she should download them before deleting.',
      ],
      keyIdea: 'Delete reaches Snap’s servers, not every copy.',
      scene: {
        show: all,
        dim: ['account', 'friends'],
        links: [{ from: 'bob', to: 'outside', flow: 'media', dashed: true }, { from: 'alice', to: 'export', dashed: true }],
        chips: [
          { id: 's', at: 'outside', text: 'screenshot', flow: 'media' },
          { id: 'e', at: 'export', text: 'mydata.zip', flow: 'response' },
        ],
        animate: [{ chip: 's', path: ['bob', 'outside'] }],
        metrics: { ACCOUNT: 'deleted', 'YOUR DATA': 'copies elsewhere remain', DAYS: '—' },
      },
    },
    {
      title: 'Recap: every way things disappear',
      badge: 'model',
      body: ['The whole course in one table: how each kind of content leaves Snap’s servers.'],
      table: {
        head: ['Content', 'Gone when'],
        rows: [
          ['Snap', 'opened by everyone, or 31 days unopened'],
          ['Chat', 'viewed (24 h by default), unless saved'],
          ['Story', 'it expires, usually 24 h'],
          ['Memories, My AI', 'you delete them'],
          ['Account', 'about 60 days after deleting'],
        ],
      },
      keyIdea: 'Deleted by default, except what you choose to keep.',
      scene: {
        show: all,
        links: [...base!, { from: 'snap', to: 'export', dashed: true }, { from: 'bob', to: 'outside', dashed: true }],
        metrics: { ACCOUNT: 'your choice', 'YOUR DATA': 'copy or delete', DAYS: '7 · 30 · 60' },
      },
    },
  ],
}
