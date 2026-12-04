import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, groupLinks as G, groupStage as S } from './cast'

const settings = cast.meta(0, 0.2, { label: 'Account & settings', sub: 'privacy choices', glyph: 'shield' })
const stranger = { ...S.dave, label: 'Unknown number' }
const links: Scene['links'] = [G.alice, G.members[0], G.members[2], { from: 'edge', to: 'meta_db' }]
const all = ['meta_db', 'alice', 'edge', 'bob', 'dave']

export const privacyControls: Lesson = {
  id: '9.2',
  title: 'Privacy Controls',
  summary: 'Privacy settings decide what the service shares about you. Encryption protects what you say.',
  minutes: 7,
  level: 'Beginner',
  metrics: ['SETTING', 'BOB (CONTACT)', 'UNKNOWN NUMBER'],
  youWillLearn: [
    'What last seen, profile and read-receipt settings control',
    'Who can add you to groups',
    'What blocking and reporting actually do',
  ],
  actors: [settings, S.alice, S.edge, S.bob, stranger],
  steps: [
    {
      title: 'Last seen and online',
      badge: 'documented',
      body: [
        'Alice chooses who can see her last seen: everyone, her contacts, her contacts except some, or nobody. Online can follow the same choice.',
        'The service holds her presence and only shares it with people her setting allows.',
      ],
      table: {
        head: ['Choice', 'Who sees'],
        rows: [
          ['Everyone', 'contacts + people she’s messaged or called'],
          ['My contacts', 'saved contacts'],
          ['…except', 'contacts minus some'],
          ['Nobody', 'no one'],
        ],
      },
      scene: {
        show: all,
        links,
        focus: [{ id: 'meta_db', note: 'last seen: my contacts' }],
        chips: [{ id: 'b', at: 'bob', text: 'last seen 18:02', flow: 'control' }],
        animate: [{ chip: 'b', path: ['edge', 'bob'] }],
        bubbles: { dave: { text: 'Alice · no last seen', muted: true } },
        metrics: { SETTING: 'last seen', 'BOB (CONTACT)': 'sees it', 'UNKNOWN NUMBER': 'doesn’t' },
      },
    },
    {
      title: 'Profile photo and About',
      badge: 'documented',
      body: [
        'The same choices apply to Alice’s profile photo and About. Someone outside the audience sees a blank photo.',
      ],
      scene: {
        show: all,
        links,
        chips: [{ id: 'b', at: 'bob', text: 'Alice’s photo', flow: 'request' }],
        animate: [{ chip: 'b', path: ['meta_db', 'edge', 'bob'] }],
        bubbles: { dave: { text: 'no photo', muted: true } },
        metrics: { SETTING: 'profile photo', 'BOB (CONTACT)': 'sees it', 'UNKNOWN NUMBER': 'blank' },
      },
    },
    {
      title: 'Read receipts',
      badge: 'documented',
      body: [
        'If Alice turns read receipts off, her phone stops sending blue-tick receipts in 1:1 chats, and she can’t see other people’s either. Group chats always send read receipts.',
        'This is enforced by her phone simply not sending the receipt.',
      ],
      scene: {
        show: all,
        links,
        focus: [{ id: 'alice', note: 'read receipts: off' }],
        chips: [{ id: 'r', at: 'alice', text: 'read receipt', flow: 'read', erased: true }],
        bubbles: { bob: { text: 'Hi Alice', ticks: 'delivered' } },
        metrics: { SETTING: 'read receipts off', 'BOB (CONTACT)': 'grey ticks only', 'UNKNOWN NUMBER': '—' },
      },
    },
    {
      title: 'Who can add me to groups',
      badge: 'documented',
      body: [
        'Alice can limit who may add her to groups: everyone, her contacts, or her contacts except some. If someone isn’t allowed, they can only send her a private invite, which she can accept within three days or ignore.',
      ],
      scene: {
        show: all,
        links,
        chips: [
          { id: 'x', at: 'meta_db', text: 'add Alice to “Deals”', flow: 'danger', erased: true },
          enc('i', 'alice', { text: 'group invite' }),
        ],
        animate: [{ chip: 'x', path: ['dave', 'edge', 'meta_db'] }, { chip: 'i', path: ['dave', 'edge', 'alice'] }],
        metrics: { SETTING: 'groups: my contacts', 'BOB (CONTACT)': 'can add', 'UNKNOWN NUMBER': 'invite only' },
      },
    },
    {
      title: 'Blocking',
      badge: 'documented',
      body: [
        'When Alice blocks a number, messages, calls and status updates from it are no longer delivered to her. The blocked person also stops seeing her last seen, online and profile updates.',
      ],
      keyIdea: 'Once blocked, nothing from that number gets through.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'edge', note: 'blocked: not delivered' }],
        chips: [enc('m', 'edge', { text: 'message', flow: 'danger' })],
        animate: [{ chip: 'm', path: ['dave', 'edge'] }],
        bubbles: { dave: { text: 'Hello?', ticks: 'sent' } },
        metrics: { SETTING: 'blocked', 'BOB (CONTACT)': 'unaffected', 'UNKNOWN NUMBER': 'nothing delivered' },
      },
    },
    {
      title: 'Reporting',
      badge: 'documented',
      body: [
        'If Alice reports the chat, her app sends the most recent messages from it to the service for review. Her phone can do this because it already has them decrypted.',
        'Nothing is reported unless a participant chooses to.',
      ],
      scene: {
        show: all,
        links,
        chips: [{ id: 'r', at: 'meta_db', text: 'report: up to 5 msgs', flow: 'danger' }],
        animate: [{ chip: 'r', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { SETTING: 'report', 'BOB (CONTACT)': '—', 'UNKNOWN NUMBER': 'reported' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Two layers protect Alice. Privacy settings control what the service shares about her; end-to-end encryption protects what she says.', 'Where each control is applied is our model of how it must work.'],
      table: {
        head: ['Control', 'Enforced by'],
        rows: [
          ['Last seen, online', 'server'],
          ['Photo, About', 'server'],
          ['Read receipts', 'her phone'],
          ['Group adds', 'server'],
          ['Block', 'server'],
          ['Report', 'her choice'],
        ],
      },
      keyIdea: 'Privacy settings filter the envelope; encryption seals the letter.',
      scene: {
        show: all,
        links,
        focus: [{ id: 'meta_db' }],
        metrics: { SETTING: 'all of them', 'BOB (CONTACT)': 'what you allow', 'UNKNOWN NUMBER': 'as little as possible' },
      },
    },
  ],
}
