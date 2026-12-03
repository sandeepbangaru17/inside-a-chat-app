import type { Badge } from '../../engine/types'

/** One printable reference card (spec §11). */
export interface Cheatsheet {
  id: string
  title: string
  intro: string
  table?: { head: string[]; rows: string[][] }
  terms?: { term: string; meaning: string }[]
  /** Lessons that teach this card's content. */
  lessons: string[]
  badge: Badge
  /** ISO date the facts were last re-checked against official sources; null = not yet. */
  verified: string | null
}

export const cheatsheets: Cheatsheet[] = [
  {
    id: 'ticks',
    title: 'Ticks & receipts',
    intro: 'What each tick means, and who sends it.',
    table: {
      head: ['You see', 'Meaning', 'Sent by'],
      rows: [
        ['🕓 clock', 'not yet sent (no connection)', '—'],
        ['✓ one grey tick', 'reached the server', 'server'],
        ['✓✓ two grey ticks', 'delivered to the phone', 'recipient’s phone'],
        ['✓✓ two blue ticks', 'read (opened)', 'recipient’s phone'],
        ['🎤 blue mic', 'voice message played', 'recipient’s phone'],
        ['Groups', 'blue once every member has read', 'each member'],
        ['Read receipts off', 'no blue ticks either way (1:1 only)', '—'],
      ],
    },
    lessons: ['2.3', '6.1'],
    badge: 'documented',
    verified: '2026-12-03',
  },
  {
    id: 'deletes',
    title: 'Every way to delete',
    intro: 'Most deletes are local. Only actions that send a message reach other phones.',
    table: {
      head: ['Action', 'Your phone', 'Recipients', 'Server'],
      rows: [
        ['Delete for me', 'removed', 'unchanged', 'nothing'],
        ['Delete for everyone', 'shows “deleted”', 'shows “deleted”', 'relays revoke'],
        ['Edit (15 min)', 'replaced', 'replaced', 'relays edit'],
        ['Disappearing', 'auto-removed', 'auto-removed', 'nothing'],
        ['View once', '—', 'gone after view', 'blob expires'],
        ['Clear / delete chat', 'removed', 'unchanged', 'nothing'],
        ['Delete account', 'all erased', 'unchanged', 'account removed'],
      ],
    },
    lessons: ['5.1', '5.2', '5.3', '5.4', '5.5', '5.6'],
    badge: 'documented',
    verified: '2026-12-03',
  },
  {
    id: 'datamap',
    title: 'The data map',
    intro: 'Where each kind of data lives. Servers keep the envelope; phones keep the letter.',
    table: {
      head: ['Data', 'Phones', 'Servers', 'Backup'],
      rows: [
        ['Messages', 'yes', 'until delivered', 'if on'],
        ['Media', 'yes', 'encrypted, temporary', 'if included'],
        ['Private keys', 'yes', 'never', 'no'],
        ['Public keys', 'yes', 'yes', '—'],
        ['Profile', 'partly', 'yes', '—'],
        ['Metadata', '—', 'yes', '—'],
        ['Groups', 'yes', 'yes', '—'],
        ['App state', 'yes', 'encrypted', 'yes'],
      ],
    },
    lessons: ['3.1', '3.2', '3.3'],
    badge: 'documented',
    verified: '2026-12-03',
  },
  {
    id: 'crypto',
    title: 'Encryption terms',
    intro: 'The words you’ll meet in the security lessons, in one line each.',
    terms: [
      { term: 'Identity key', meaning: 'A device’s long-term key pair. Its public half identifies the device.' },
      { term: 'Signed pre-key', meaning: 'A medium-term public key, signed by the identity key, rotated periodically.' },
      { term: 'One-time pre-key', meaning: 'Single-use public keys that let others start a session while you’re offline.' },
      { term: 'Session', meaning: 'The shared state two devices set up (X3DH) to encrypt messages to each other.' },
      { term: 'Double Ratchet', meaning: 'Derives a fresh key for every message and deletes old ones (forward secrecy).' },
      { term: 'Sender Key', meaning: 'A per-sender group key, shared once over 1:1 sessions, so group messages are encrypted once.' },
      { term: 'Media key', meaning: 'A one-time key for an attachment; sent inside the E2E message, never with the blob.' },
      { term: 'Security code', meaning: 'A 60-digit number / QR built from both people’s device identity keys, used to verify a chat.' },
      { term: 'Noise', meaning: 'The protocol that encrypts the phone-to-server connection, beneath E2E.' },
    ],
    lessons: ['11.1', '11.2', '6.1', '4.1'],
    badge: 'documented',
    verified: '2026-12-03',
  },
  {
    id: 'limits',
    title: 'Time limits',
    intro: 'The numbers people ask about most. Limits change, so check the date on this card.',
    table: {
      head: ['What', 'Limit'],
      rows: [
        ['Delete for everyone', '2 days after sending'],
        ['Edit a message', '15 minutes'],
        ['Undelivered message on server', 'up to 30 days'],
        ['View once, unopened', 'expires after 14 days'],
        ['Status update', '24 hours'],
        ['Disappearing messages', '24 hours / 7 days / 90 days'],
        ['Channel updates on server', 'up to 30 days'],
        ['Linked devices, unused', 'logged out after 30 days'],
        ['Account deletion completes', 'up to 90 days'],
      ],
    },
    lessons: ['5.2', '5.3', '2.2', '5.5', '9.1', '5.4', '6.4', '7.1', '5.6'],
    badge: 'documented',
    verified: '2026-12-03',
  },
]
