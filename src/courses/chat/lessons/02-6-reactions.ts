import type { Lesson, Scene } from '../../../engine/types'
import { cast, enc, stage, stageLinks as L } from './cast'

const links: Scene['links'] = [...L.dbs, L.alice, L.bob]
const withCarol: Scene['links'] = [...links!, { from: 'edge', to: 'carol', flow: 'request', dashed: true }]
const base = ['alice', 'alice_db', 'edge', 'bob', 'bob_db']

export const reactions: Lesson = {
  id: '2.6',
  title: 'Replies, Reactions & Forwarding',
  summary: 'Most chat features are a tiny message that points at another message, or a setting that never leaves your phone.',
  minutes: 8,
  level: 'Beginner',
  metrics: ['SENT OVER THE NETWORK', 'POINTS AT', 'STAYS LOCAL'],
  youWillLearn: [
    'How replies and reactions refer to earlier messages',
    'What “Forwarded many times” means and why limits exist',
    'Which features never leave your phone',
  ],
  actors: [cast.carol(2.4, 0.2), stage.alice, stage.aliceDb, stage.edge, stage.bob, stage.bobDb],
  steps: [
    {
      title: 'Reply: a message that quotes another',
      badge: 'model',
      body: [
        'Bob swipes to reply to Alice’s “On my way”. His reply is a new, normal encrypted message that also carries a reference to the original message’s ID.',
        'Alice’s phone looks up that ID in her own database to show the quoted bubble above the reply.',
      ],
      keyIdea: 'A reply is a new message plus a pointer.',
      scene: {
        show: base,
        links,
        bubbles: { alice: { text: '↪ On my way · Great, see you!' } },
        chips: [enc('r', 'alice', { text: 'reply → 7C2' })],
        animate: [{ chip: 'r', path: ['bob', 'edge', 'alice'] }],
        metrics: { 'SENT OVER THE NETWORK': '1 message', 'POINTS AT': '7C2', 'STAYS LOCAL': '—' },
      },
    },
    {
      title: 'Reaction: an emoji pointed at a message',
      badge: 'model',
      body: [
        'Alice reacts with 👍. That’s another small encrypted message: “👍 on message 7D0”.',
        'Changing the emoji or removing it sends one more small message that replaces the first.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { bob: { text: 'Great, see you! 👍' } },
        chips: [enc('re', 'bob', { text: '👍 → 7D0' })],
        animate: [{ chip: 're', path: ['alice', 'edge', 'bob'] }],
        metrics: { 'SENT OVER THE NETWORK': '1 message', 'POINTS AT': '7D0', 'STAYS LOCAL': '—' },
      },
    },
    {
      title: 'Forwarding: re-encrypted for someone new',
      badge: 'documented',
      body: [
        'Bob forwards Alice’s message to Carol. The server never had a readable copy to pass along, so Bob’s phone encrypts the content again in his session with Carol and sends it as a new message.',
        'Carol sees a “Forwarded” label on it.',
      ],
      keyIdea: 'Forwarding is sending again, from the forwarder’s phone.',
      scene: {
        show: [...base, 'carol'],
        links: withCarol,
        bubbles: { carol: { text: 'Forwarded · On my way', muted: true } },
        chips: [enc('f', 'carol', { text: 'fwd ×1' })],
        animate: [{ chip: 'f', path: ['bob', 'edge', 'carol'] }],
        metrics: { 'SENT OVER THE NETWORK': '1 new message', 'POINTS AT': '—', 'STAYS LOCAL': '—' },
      },
    },
    {
      title: '“Forwarded many times” and limits',
      badge: 'documented',
      body: [
        'Each message carries a forward counter inside the encryption. Once a message has been forwarded through a chain of five or more chats, it’s labelled “Forwarded many times”.',
        'You can forward to up to five people or groups at a time, and a message forwarded to you can only be shared with one additional group chat. It helps curb spam and misinformation without reading content.',
      ],
      keyIdea: 'Limits can work on a counter, without reading the message.',
      scene: {
        show: [...base, 'carol'],
        links: withCarol,
        bubbles: { carol: { text: '» Forwarded many times', muted: true } },
        chips: [enc('f', 'carol', { text: 'fwd ×5' })],
        animate: [{ chip: 'f', path: ['bob', 'edge', 'carol'] }],
        focus: [{ id: 'carol', note: 'Re-forward: 1 more group chat' }],
        metrics: { 'SENT OVER THE NETWORK': '1 new message', 'POINTS AT': '—', 'STAYS LOCAL': 'counter is encrypted' },
      },
    },
    {
      title: 'Star: a bookmark on your phone',
      badge: 'model',
      body: [
        'Alice stars a message to find it later. That’s just a flag in her own database. Nothing is sent to Bob, who never knows.',
        'Like other personal settings, it can sync to Alice’s own linked devices.',
      ],
      scene: {
        show: base,
        links,
        chips: [{ id: 's', at: 'alice_db', text: '★ 7C2', flow: 'control' }],
        animate: [{ chip: 's', path: ['alice', 'alice_db'] }],
        metrics: { 'SENT OVER THE NETWORK': 'nothing to Bob', 'POINTS AT': '7C2', 'STAYS LOCAL': 'yes' },
      },
    },
    {
      title: 'Pin a message in the chat',
      badge: 'documented',
      body: [
        'Pinning a message to the top of the chat is visible to everyone in it, so it is sent as a small control message with a duration: 24 hours, 7 days or always. Up to four messages can be pinned.',
        'When the time runs out, each phone unpins it by itself.',
      ],
      scene: {
        show: base,
        links,
        bubbles: { bob: { text: '📌 On my way', muted: true } },
        chips: [enc('p', 'bob', { text: 'pin 7C2 · 7d', flow: 'control' })],
        animate: [{ chip: 'p', path: ['alice', 'edge', 'bob'] }],
        metrics: { 'SENT OVER THE NETWORK': '1 control message', 'POINTS AT': '7C2', 'STAYS LOCAL': '—' },
      },
    },
    {
      title: 'Archive, mute, pin a chat: just for you',
      badge: 'model',
      body: [
        'Archiving, muting or pinning a whole chat only changes how your app looks. Bob isn’t told.',
        'These settings are stored on Alice’s phone and synced, encrypted, to her own linked devices. Module 07 covers that sync.',
      ],
      keyIdea: 'Personal settings stay with you.',
      scene: {
        show: base,
        links,
        chips: [
          { id: 'a1', at: 'alice_db', text: 'archived: Bob', flow: 'control' },
          { id: 'a2', at: 'alice_db', text: 'muted: Family', flow: 'control' },
        ],
        animate: [{ chip: 'a1', path: ['alice', 'alice_db'] }, { chip: 'a2', path: ['alice', 'alice_db'] }],
        metrics: { 'SENT OVER THE NETWORK': 'nothing to Bob', 'POINTS AT': 'chats', 'STAYS LOCAL': 'yes' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Replies, reactions and pins are tiny encrypted messages that point at an existing message ID. Forwards are brand-new messages sent from the forwarder’s phone. Stars, archive and mute never reach the other person.',
      ],
      keyIdea: 'Most features are “a tiny message that points at another message.”',
      scene: {
        show: [...base, 'carol'],
        links: withCarol,
        chips: [
          { id: 's', at: 'alice_db', text: '★ 7C2', flow: 'control' },
          enc('r', 'alice', { text: 'reply → 7C2' }),
          enc('re', 'bob', { text: '👍 → 7D0' }),
          enc('f', 'carol', { text: 'fwd ×1' }),
        ],
        metrics: { 'SENT OVER THE NETWORK': 'pointers', 'POINTS AT': 'message IDs', 'STAYS LOCAL': 'stars, archive' },
      },
    },
  ],
}
