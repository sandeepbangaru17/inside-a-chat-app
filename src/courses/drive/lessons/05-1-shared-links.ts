import type { ActorDef, Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const dave: ActorDef = { id: 'dave', kind: 'phone', label: "Dave's phone", sub: 'got the link from Carol', tone: 'secondary', ...at(0.2, 6.8) }

const all = ['links', 'meta', 'blocks', 'laptop', 'api', 'carol', 'dave', 'outside']
const serve: Scene['links'] = [
  { from: 'api', to: 'links' },
  { from: 'api', to: 'blocks' },
  { from: 'api', to: 'carol', flow: 'response', dashed: true },
]

export const sharedLinks: Lesson = {
  id: '5.1',
  title: 'Shared Links',
  summary: 'A link that opens a file for anyone who has it: what the servers store, what the link settings control, and what they can’t.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['WHO CAN OPEN', 'NEEDS AN ACCOUNT', 'LIMITS'],
  youWillLearn: [
    'What a shared link is on the servers',
    'Which plans can add a password or an expiry date',
    'Why turning a link off doesn’t reach downloaded copies',
  ],
  actors: [
    cast.links(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.carol(2.8, 3.6),
    dave,
    cast.outside(2.6, 6.6),
  ],
  steps: [
    {
      title: 'Making a link',
      badge: 'model',
      body: [
        'Alice wants Carol, who has no Dropbox account, to see a report. She creates a shared link and pastes it into a message.',
        'In this model the servers store a small record: a long random token, which file it points to, and its settings. The file itself isn’t copied.',
      ],
      scene: {
        show: all,
        dim: ['carol', 'dave', 'outside', 'blocks'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'links' }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'k', at: 'links', text: 'x7Qp… → report.pdf', flow: 'control' }],
        animate: [{ chip: 'k', path: ['laptop', 'api', 'links'] }],
        metrics: { 'WHO CAN OPEN': 'anyone with the link', 'NEEDS AN ACCOUNT': '—', LIMITS: 'none yet' },
      },
    },
    {
      title: 'Anyone with the link',
      badge: 'documented',
      body: [
        'Carol taps the link. In this model the servers look up the token, check its settings, find the file’s blocks and show her the report.',
        'Dropbox says people without an account don’t need to create one or log in to open a view-only link and preview files. With access set to “Anyone with link”, holding the link is the permission. A link can also be limited to “Team members”.',
      ],
      keyIdea: 'A link is a key: whoever holds it gets in.',
      scene: {
        show: all,
        dim: ['dave', 'outside', 'laptop'],
        links: [...serve!, { from: 'carol', to: 'api', flow: 'request', dashed: true }],
        chips: [{ id: 'r', at: 'carol', text: 'report.pdf', flow: 'response' }],
        animate: [{ chip: 'r', path: ['blocks', 'api', 'carol'] }],
        metrics: { 'WHO CAN OPEN': 'anyone with the link', 'NEEDS AN ACCOUNT': 'not to view', LIMITS: 'none' },
      },
    },
    {
      title: 'Links travel',
      badge: 'model',
      body: [
        'Carol forwards the message to Dave. His tap works exactly like hers: the servers can’t tell a forwarded link from the original.',
        'Alice shared with Carol, but the link reached Dave. That is the trade-off of a link that needs no sign-in.',
      ],
      scene: {
        show: all,
        dim: ['outside', 'laptop', 'meta'],
        links: [...serve!, { from: 'carol', to: 'dave', flow: 'control', dashed: true }, { from: 'api', to: 'dave', flow: 'response', dashed: true }],
        chips: [
          { id: 'l', at: 'dave', text: 'link, forwarded', flow: 'control' },
          { id: 'f', at: 'dave', text: 'report.pdf', flow: 'response' },
        ],
        animate: [{ chip: 'l', path: ['carol', 'dave'] }, { chip: 'f', path: ['blocks', 'api', 'dave'] }],
        metrics: { 'WHO CAN OPEN': 'anyone it reaches', 'NEEDS AN ACCOUNT': 'no', LIMITS: 'none' },
      },
    },
    {
      title: 'Passwords and expiry',
      badge: 'documented',
      body: [
        'Some plans can narrow a link. Dropbox says passwords and expiration dates for shared links are available on Professional, Essentials, Standard, Advanced, Business, Business Plus and Enterprise.',
        'Dropbox’s whitepaper says that before any file data is sent, an access control layer checks that the correct password was given. When an expiration date passes, Dropbox says the link is disabled and visitors see “This link is expired”.',
      ],
      scene: {
        show: all,
        dim: ['outside', 'laptop', 'meta', 'blocks'],
        links: [{ from: 'api', to: 'links' }, { from: 'dave', to: 'api', flow: 'danger', dashed: true }],
        chips: [{ id: 'p', at: 'dave', text: 'password needed', flow: 'danger' }],
        animate: [{ chip: 'p', path: ['links', 'api', 'dave'] }],
        focus: [{ id: 'links', note: 'Password · expires 1 March' }],
        metrics: { 'WHO CAN OPEN': 'people with the password', 'NEEDS AN ACCOUNT': 'no', LIMITS: 'password, expiry (some plans)' },
      },
    },
    {
      title: 'Downloads leave Dropbox',
      badge: 'documented',
      body: [
        'Before the password was added, Carol downloaded the report. That copy is now a file on her phone, outside Dropbox.',
        'No setting on the link can reach it. Even disabling downloads, Dropbox says, only stops downloads through Dropbox, not saving content by other methods.',
      ],
      scene: {
        show: all,
        dim: ['laptop', 'meta', 'dave'],
        links: [...serve!, { from: 'carol', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 'd', at: 'outside', text: 'report.pdf, downloaded', flow: 'danger' }],
        animate: [{ chip: 'd', path: ['carol', 'outside'] }],
        metrics: { 'WHO CAN OPEN': 'Carol, offline', 'NEEDS AN ACCOUNT': 'no', LIMITS: 'don’t apply' },
      },
    },
    {
      title: 'Turning a link off',
      badge: 'model',
      body: [
        'Alice deletes the link. In this model the record is removed, so the next tap on that token, by Carol, Dave or anyone, finds nothing.',
        'The file itself is untouched, and so is Carol’s download.',
      ],
      keyIdea: 'Deleting a link stops new opens, not old copies.',
      scene: {
        show: all,
        dim: ['meta', 'blocks'],
        links: [{ from: 'laptop', to: 'api', flow: 'danger', dashed: true }, { from: 'api', to: 'links' }, { from: 'carol', to: 'outside', dashed: true }],
        chips: [
          { id: 'x', at: 'links', text: 'x7Qp… deleted', flow: 'danger', erased: true },
          { id: 'o', at: 'outside', text: 'report.pdf, still here', flow: 'danger' },
        ],
        animate: [{ chip: 'x', path: ['laptop', 'api', 'links'] }],
        bubbles: { dave: { text: 'Link not found', muted: true } },
        metrics: { 'WHO CAN OPEN': 'no one, via the link', 'NEEDS AN ACCOUNT': '—', LIMITS: '—' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['A shared link is a record that points to a file; its settings are checked on every open.'],
      table: {
        head: ['Question', 'Answer'],
        rows: [
          ['Who can open it?', 'anyone who has the link'],
          ['Is the file copied?', 'no, the link points to it'],
          ['Password or expiry?', 'on Professional and team plans (Dropbox)'],
          ['Does deleting it reach downloads?', 'no'],
        ],
      },
      keyIdea: 'Links share with whoever holds them, not with a person.',
      scene: {
        show: all,
        links: [...serve!, { from: 'laptop', to: 'api', dashed: true }, { from: 'carol', to: 'outside', dashed: true }],
        metrics: { 'WHO CAN OPEN': 'link holders', 'NEEDS AN ACCOUNT': 'no', LIMITS: 'set on the link' },
      },
    },
  ],
}
