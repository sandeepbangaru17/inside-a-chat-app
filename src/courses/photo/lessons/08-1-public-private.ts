import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'ig', 'graph', 'posts', 'bob', 'carol']
const base: Scene['links'] = [
  { from: 'ig', to: 'graph', flow: 'control', dashed: true },
  { from: 'ig', to: 'posts' },
]

export const publicPrivate: Lesson = {
  id: '8.1',
  title: 'Public, Private and Who Can Interact',
  summary: 'One switch decides who sees your posts; a handful of others decide who can tag, mention and message you. All of them are checks against the social graph.',
  minutes: 5,
  level: 'Beginner',
  metrics: ['ACCOUNT', 'BOB', 'CAROL'],
  youWillLearn: [
    'What switching to private changes, and what it doesn’t',
    'Who gets private by default',
    'How tags and mentions are limited',
  ],
  actors: [
    cast.graph(-2.2, 0.2),
    cast.posts(1.6, 0),
    cast.alice(-3, 3.6),
    cast.ig(-0.4, 3.4),
    cast.bob(2.8, 3.4, { label: 'Bob’s phone · follower' }),
    cast.carol(0.6, 6.8, { label: 'Carol’s phone · stranger' }),
  ],
  steps: [
    {
      title: 'A public account',
      badge: 'documented',
      body: [
        'Alice’s account is public. Anyone can see her posts, including Carol, who doesn’t follow her, and her posts can be recommended to strangers.',
        'Bob follows her with one tap; no approval needed (lesson 1.2).',
      ],
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'bob', flow: 'media', dashed: true }, { from: 'ig', to: 'carol', flow: 'media', dashed: true }],
        chips: [
          { id: 'b', at: 'bob', text: 'posts', flow: 'media' },
          { id: 'c', at: 'carol', text: 'posts', flow: 'media' },
        ],
        animate: [[{ chip: 'b', path: ['posts', 'ig', 'bob'] }, { chip: 'c', path: ['posts', 'ig', 'carol'] }]],
        metrics: { ACCOUNT: 'public', BOB: 'sees posts', CAROL: 'sees posts' },
      },
    },
    {
      title: 'Switching to private',
      badge: 'documented',
      body: [
        'Alice switches to private. Instagram says only followers she approves can then see her posts. Bob already follows her, so he still can; Carol has to send a request.',
        'Nothing is deleted or moved. One setting on her account changes the answer to every “may this person see it?” check.',
      ],
      keyIdea: 'Private is a check, not a copy.',
      scene: {
        show: all,
        links: [{ from: 'alice', to: 'ig', flow: 'control', dashed: true }, ...base!, { from: 'ig', to: 'bob', flow: 'media', dashed: true }],
        chips: [{ id: 'p', at: 'graph', text: 'Alice: private', flow: 'control' }],
        animate: [{ chip: 'p', path: ['alice', 'ig', 'graph'] }],
        bubbles: { carol: { text: 'This account is private', muted: true } },
        metrics: { ACCOUNT: 'private', BOB: 'still sees posts', CAROL: 'must request' },
      },
    },
    {
      title: 'Who starts private',
      badge: 'documented',
      body: [
        'Instagram makes accounts of people under 18 private by default. Business profiles can’t be private at all, because they exist to be found.',
        'Everyone else can switch between public and private in their settings.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'posts'],
        links: [{ from: 'carol', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'graph', flow: 'control', dashed: true }],
        focus: [{ id: 'graph', note: 'Under 18 → private' }],
        metrics: { ACCOUNT: 'by age and type', BOB: '—', CAROL: '—' },
      },
    },
    {
      title: 'What private doesn’t hide',
      badge: 'model',
      body: [
        'Even on a private account, some things stay findable: Alice’s username, profile photo and name, so people can find her to send a request.',
        'And anything her approved followers do with what they see, like a screenshot, is outside Instagram’s control.',
      ],
      scene: {
        show: all,
        dim: ['posts'],
        links: [{ from: 'carol', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'graph', flow: 'control', dashed: true }],
        chips: [{ id: 'f', at: 'carol', text: 'name · photo only', flow: 'response' }],
        animate: [{ chip: 'f', path: ['ig', 'carol'] }],
        metrics: { ACCOUNT: 'private', BOB: 'sees posts', CAROL: 'profile only' },
      },
    },
    {
      title: 'Tags and mentions',
      badge: 'documented',
      body: [
        'Seeing isn’t the only kind of access. Tagging or mentioning someone puts their name on your post and notifies them.',
        'Instagram has settings for who can tag and mention you. For Teen Accounts it says teens can only be tagged or mentioned by people they follow (lesson 8.3).',
      ],
      scene: {
        show: all,
        dim: ['bob'],
        links: [{ from: 'carol', to: 'ig', flow: 'request', dashed: true }, ...base!],
        chips: [{ id: 't', at: 'graph', text: 'tag Alice?', flow: 'control' }],
        animate: [{ chip: 't', path: ['carol', 'ig', 'graph'] }],
        focus: [{ id: 'graph', note: 'Is Carol allowed to tag her?' }],
        metrics: { ACCOUNT: 'private', BOB: '—', CAROL: 'checked first' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Public or private, who may tag, who may message: each is a rule stored with an account and checked against the social graph on every request. Changing a setting doesn’t move any data; it changes the answer to the next check.',
      ],
      keyIdea: 'Settings are rules the servers check.',
      scene: {
        show: all,
        links: [...base!, { from: 'ig', to: 'bob', flow: 'media', dashed: true }, { from: 'carol', to: 'ig', flow: 'request', dashed: true }],
        metrics: { ACCOUNT: 'public or private', BOB: 'follower', CAROL: 'request first' },
      },
    },
  ],
}
