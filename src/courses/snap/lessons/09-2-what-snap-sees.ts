import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const logs: ActorDef = { id: 'logs', kind: 'database', label: 'Logs', sub: 'who, to whom, when', glyph: 'clock', ...at(-2.4, 0.4) }
const court: ActorDef = { id: 'court', kind: 'laptop', label: 'Legal request', sub: 'subpoena · order · warrant', ...at(-3.4, 6.6) }
const all = ['alice', 'snap', 'bob', 'account', 'logs', 'media', 'memories', 'court', 'rank']
const base: Scene['links'] = [
  { from: 'alice', to: 'snap', dashed: true },
  { from: 'snap', to: 'bob', dashed: true },
  { from: 'snap', to: 'account' },
  { from: 'snap', to: 'logs' },
  { from: 'snap', to: 'media' },
  { from: 'snap', to: 'memories' },
]

export const whatSnapSees: Lesson = {
  id: '9.2',
  title: 'What Snap Can and Can’t See',
  summary: 'Account data, logs, what is scanned and what isn’t, and what a legal request can actually get.',
  minutes: 7,
  level: 'Intermediate',
  metrics: ['DATA', 'SNAP HAS IT?', 'USED FOR'],
  youWillLearn: [
    'Which data Snap keeps about every account',
    'What Snap says it does and doesn’t scan',
    'Why deleting by default limits what can be handed over',
  ],
  actors: [
    cast.alice(-3.2, 3.2),
    cast.snap(0, 3),
    cast.bob(3.2, 3.2),
    cast.account(0, 0),
    logs,
    cast.media(2.4, 0.4),
    cast.memories(2.4, 6.4),
    court,
    cast.rank(0, 6.8),
  ],
  steps: [
    {
      title: 'Accounts and logs',
      badge: 'documented',
      body: [
        'Some data is kept while the account is open: username, email or phone number, display name, when the account was created.',
        'Snap also keeps logs: metadata about communications, such as who sent something to whom and when. Snap’s law-enforcement guide describes both.',
      ],
      keyIdea: 'Content disappears; the record that it happened can stay longer.',
      scene: {
        show: all,
        dim: ['media', 'memories', 'court', 'rank'],
        links: base,
        chips: [
          { id: 'a', at: 'account', text: 'alice_23 · email', flow: 'request' },
          { id: 'l', at: 'logs', text: 'alice → bob · 14:02', flow: 'control' },
        ],
        animate: [{ chip: 'l', path: ['alice', 'snap', 'logs'] }],
        metrics: { DATA: 'account + logs', 'SNAP HAS IT?': 'yes', 'USED FOR': 'running the service' },
      },
    },
    {
      title: 'Private snaps aren’t scanned for ads',
      badge: 'documented',
      body: [
        'Snap says it doesn’t scan the content of your private snaps and chats with friends to personalise your experience, make recommendations or show you ads. The exceptions it names are some safety checks and features you turn on, like voice transcription.',
        'Other things can be used for that, like your activity and, as lesson 8.2 showed, conversations with My AI.',
      ],
      scene: {
        show: all,
        dim: ['court', 'rank', 'memories'],
        links: base,
        chips: [{ id: 's', at: 'bob', text: 'private snap', flow: 'media' }],
        animate: [{ chip: 's', path: ['alice', 'snap', 'bob'] }],
        focus: [{ id: 'snap', note: 'Not used for ads' }],
        metrics: { DATA: 'private snaps', 'SNAP HAS IT?': 'until deleted', 'USED FOR': 'delivery, not ads' },
      },
    },
    {
      title: 'Public content and safety checks',
      badge: 'documented',
      body: [
        'Public content like Spotlight is reviewed before it is widely recommended (lesson 5.3).',
        'Separately, Snap says it uses hash-matching tools, including PhotoDNA and Google’s CSAI Match, to find known images and videos of child sexual exploitation, and reports them to the authorities as the law requires.',
      ],
      scene: {
        show: all,
        dim: ['court', 'memories'],
        links: [...base!, { from: 'snap', to: 'rank', flow: 'control', dashed: true }],
        focus: [{ id: 'rank', note: 'Review and known-abuse matching' }],
        metrics: { DATA: 'public content', 'SNAP HAS IT?': 'yes', 'USED FOR': 'review and safety' },
      },
    },
    {
      title: 'What Snap doesn’t say',
      badge: 'model',
      body: [
        'Snap’s current privacy and support pages don’t describe end-to-end encryption for snaps or chats, the kind where only the phones in a conversation can read it. The only content Snap states it can’t decrypt is My Eyes Only.',
        'So this course doesn’t claim snaps are end-to-end encrypted. Where a company is silent, assume less.',
      ],
      keyIdea: 'Only count on protections the company actually states.',
      scene: {
        show: all,
        dim: ['court', 'rank', 'logs', 'account'],
        links: base,
        focus: [{ id: 'snap', note: 'No E2EE described' }],
        metrics: { DATA: 'snap content', 'SNAP HAS IT?': 'until deleted', 'USED FOR': '—' },
      },
    },
    {
      title: 'Legal requests',
      badge: 'documented',
      body: [
        'In the US, basic account information can be requested with a subpoena, logs need a court order, and content needs a search warrant, and then only “to the extent available”.',
        'Snap’s guide is explicit that its servers delete most content by default once it has been opened or has expired.',
      ],
      table: {
        head: ['Data', 'Needs'],
        rows: [
          ['Account info', 'subpoena'],
          ['Logs (metadata)', 'court order'],
          ['Content, if still stored', 'search warrant'],
        ],
      },
      scene: {
        show: all,
        dim: ['rank'],
        links: [...base!, { from: 'court', to: 'snap', flow: 'control', dashed: true }],
        chips: [{ id: 'q', at: 'snap', text: 'warrant: alice_23', flow: 'control' }],
        animate: [{ chip: 'q', path: ['court', 'snap'] }],
        metrics: { DATA: 'per request', 'SNAP HAS IT?': 'if still stored', 'USED FOR': 'legal process' },
      },
    },
    {
      title: 'Deleted means not there to hand over',
      badge: 'documented',
      body: [
        'Because opened snaps and viewed chats are deleted by default, there is often no content left to produce. What can still exist: unopened snaps, saved chats, Stories that haven’t expired, and Memories, which Snap says may be available until the user deletes them.',
      ],
      keyIdea: 'What is deleted can’t be shared; what is saved can.',
      scene: {
        show: all,
        dim: ['rank'],
        links: [...base!, { from: 'court', to: 'snap', dashed: true }],
        chips: [
          { id: 'x', at: 'media', text: 'opened snaps', flow: 'danger', erased: true },
          { id: 'm', at: 'memories', text: 'Memories', flow: 'media' },
        ],
        focus: [{ id: 'memories', note: 'Kept until deleted' }],
        metrics: { DATA: 'content', 'SNAP HAS IT?': 'only what is kept', 'USED FOR': 'legal process' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Snap keeps account data and logs, reviews public content, and matches known abuse images. It says it doesn’t scan private snaps for ads, and it doesn’t describe end-to-end encryption.',
        'Deleting by default is the strongest protection here: content that is gone can’t be read, leaked or handed over.',
      ],
      keyIdea: 'Less kept is less exposed.',
      scene: {
        show: all,
        links: [...base!, { from: 'snap', to: 'rank', dashed: true }, { from: 'court', to: 'snap', dashed: true }],
        metrics: { DATA: 'all of it', 'SNAP HAS IT?': 'depends on the row', 'USED FOR': 'see each step' },
      },
    },
  ],
}
