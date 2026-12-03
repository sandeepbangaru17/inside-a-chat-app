/**
 * Phase 8 fact check: the official sources each claim was checked against,
 * and the result of every check. Filled in from the verification pass.
 */
export interface Source {
  id: string
  title: string
  publisher: string
  url: string
}

export type Verdict = 'confirmed' | 'corrected' | 'unverified'

export interface Check {
  claim: string
  verdict: Verdict
  /** What the source says, briefly. */
  note: string
  source?: string
  lessons: string[]
}

/** Date of the last full verification pass (ISO). */
export const VERIFIED_ON = '2026-12-03'

const FAQ = 'https://faq.whatsapp.com/'

export const sources: Source[] = [
  { id: 'wp', title: 'WhatsApp Encryption Overview (whitepaper v10, Oct 2026)', publisher: 'WhatsApp', url: 'https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf' },
  { id: 'privacy', title: 'Privacy Policy', publisher: 'WhatsApp', url: 'https://www.whatsapp.com/legal/privacy-policy' },
  { id: 'faq-delete', title: 'How to delete messages', publisher: 'Help Center', url: FAQ + '1370476507114859' },
  { id: 'faq-edit', title: 'How to edit messages', publisher: 'Help Center', url: FAQ + '6614640168569481' },
  { id: 'faq-viewonce', title: 'About view once', publisher: 'Help Center', url: FAQ + '1077018839582332' },
  { id: 'faq-status', title: 'About status', publisher: 'Help Center', url: FAQ + '454876960047011' },
  { id: 'faq-disappearing', title: 'About disappearing messages', publisher: 'Help Center', url: FAQ + '673193694148537' },
  { id: 'channels-pp', title: 'Channels Privacy Policy', publisher: 'WhatsApp', url: 'https://www.whatsapp.com/legal/channels-privacy-policy-uk' },
  { id: 'blog-channels', title: 'Introducing WhatsApp Channels', publisher: 'WhatsApp blog', url: 'https://blog.whatsapp.com/introducing-whatsapp-channels-a-private-way-to-follow-what-matters' },
  { id: 'faq-delete-account', title: 'How to delete your account', publisher: 'Help Center', url: FAQ + 'en/iphone/21325453' },
  { id: 'faq-groups', title: 'How to create a group', publisher: 'Help Center', url: FAQ + '3242937609289432' },
  { id: 'faq-broadcast', title: 'How to use broadcast lists', publisher: 'Help Center', url: FAQ + '861663048350950' },
  { id: 'faq-docs', title: 'About sending documents', publisher: 'Help Center', url: FAQ + '641217966682199' },
  { id: 'faq-forward', title: 'About forwarding limits', publisher: 'Help Center', url: FAQ + '1053543185312573' },
  { id: 'faq-pin', title: 'How to pin a message', publisher: 'Help Center', url: FAQ + '294619079641794' },
  { id: 'faq-receipts', title: 'About read receipts', publisher: 'Help Center', url: FAQ + '665923838265756' },
  { id: 'faq-block', title: 'How to block and report contacts', publisher: 'Help Center', url: FAQ + '1142481766359885' },
  { id: 'faq-2sv', title: 'About two-step verification', publisher: 'Help Center', url: FAQ + '1920866721452534' },
  { id: 'faq-backup', title: 'About end-to-end encrypted backup', publisher: 'Help Center', url: FAQ + '639067727894647' },
  { id: 'faq-linked', title: 'About linked devices', publisher: 'Help Center', url: FAQ + '378279804439436' },
  { id: 'faq-groupcall', title: 'How to make a group call', publisher: 'Help Center', url: FAQ + '1148204430154253' },
  { id: 'faq-protectip', title: 'About Protect IP address in calls', publisher: 'Help Center', url: FAQ + '2635108359972899' },
  { id: 'faq-location', title: 'How to share live location', publisher: 'Help Center', url: FAQ + '480865177351335' },
  { id: 'eng-rust', title: 'Rust at scale (security post, Jan 2026)', publisher: 'Engineering at Meta', url: 'https://engineering.fb.com/2026/01/27/security/rust-at-scale-security-whatsapp/' },
  { id: 'blog-nye', title: 'Helping billions ring in the New Year (Dec 2025)', publisher: 'WhatsApp blog', url: 'https://blog.whatsapp.com/helping-billions-ring-in-the-new-year-on-whatsapp' },
]

export const checks: Check[] = [
  { claim: 'Delete for everyone window', verdict: 'corrected', note: '“Two days” after sending. We said “about 2 days”; now “2 days”.', source: 'faq-delete', lessons: ['5.2'] },
  { claim: 'Edit window: 15 minutes', verdict: 'confirmed', note: '“up to 15 minutes after sending”.', source: 'faq-edit', lessons: ['5.3'] },
  { claim: 'Undelivered messages kept up to 30 days', verdict: 'confirmed', note: 'Kept encrypted “for up to 30 days”, then deleted.', source: 'privacy', lessons: ['2.2', '3.1', '3.3'] },
  { claim: 'Unopened view once expires after 14 days', verdict: 'confirmed', note: 'Must be opened “within 14 days of it being sent”.', source: 'faq-viewonce', lessons: ['5.5'] },
  { claim: 'Status lasts 24 hours', verdict: 'confirmed', note: 'Updates “disappear after 24 hours”.', source: 'faq-status', lessons: ['9.1'] },
  { claim: 'Disappearing: 24 hours / 7 days / 90 days', verdict: 'confirmed', note: '“24 hours, 7 days, or 90 days after they’re sent”.', source: 'faq-disappearing', lessons: ['5.4'] },
  { claim: 'Channel updates kept up to 30 days', verdict: 'confirmed', note: 'Stored “on our servers for up to 30 days”.', source: 'channels-pp', lessons: ['6.4'] },
  { claim: 'Channels are not end-to-end encrypted', verdict: 'confirmed', note: '“not end-to-end encrypted by default”.', source: 'blog-channels', lessons: ['6.4'] },
  { claim: 'Account deletion takes up to 90 days', verdict: 'confirmed', note: '“up to 90 days from the beginning of the deletion process”.', source: 'faq-delete-account', lessons: ['5.6'] },
  { claim: 'Groups up to 1,024 members', verdict: 'confirmed', note: '“up to 1024 members”.', source: 'faq-groups', lessons: ['6.2', '6.4'] },
  { claim: 'Broadcast lists: 256 contacts, saved contacts only', verdict: 'confirmed', note: 'Up to 256 contacts; only people who saved your number receive it. Some countries may also see a monthly limit.', source: 'faq-broadcast', lessons: ['6.5'] },
  { claim: 'Documents up to 2 GB', verdict: 'confirmed', note: '“the maximum file size allowed is 2 GB”.', source: 'faq-docs', lessons: ['4.3'] },
  { claim: 'Forwarding limits', verdict: 'corrected', note: 'Up to five chats at once; “Forwarded many times” after five or more chats, then only one more chat. We said “one chat at a time”.', source: 'faq-forward', lessons: ['2.6', '4.2'] },
  { claim: 'Live location durations', verdict: 'unverified', note: 'The Help Center lists no fixed durations, so we removed “15 min / 1 h / 8 h”.', source: 'faq-location', lessons: ['4.3'] },
  { claim: 'Pinned message durations', verdict: 'corrected', note: '24 hours, 7 days or always, up to four pins. We said 30 days.', source: 'faq-pin', lessons: ['2.6'] },
  { claim: 'Read receipts are reciprocal; groups always send them', verdict: 'confirmed', note: 'Turning them off hides others’ receipts; group receipts can’t be turned off.', source: 'faq-receipts', lessons: ['2.3', '9.2'] },
  { claim: 'Blocked contacts can’t message you', verdict: 'confirmed', note: 'Blocked contacts “will no longer be able to call you or send you messages”.', source: 'faq-block', lessons: ['9.2'] },
  { claim: 'Media encryption: AES-256-CBC + HMAC-SHA256, key in the message', verdict: 'confirmed', note: 'Ephemeral 32-byte keys; key, HMAC key, hash and pointer sent in the encrypted message.', source: 'wp', lessons: ['4.1'] },
  { claim: 'Groups use Sender Keys, encrypted once, server fan-out', verdict: 'confirmed', note: 'AES256-CBC, signed, “server-side fan-out”.', source: 'wp', lessons: ['6.1'] },
  { claim: 'Transport uses Noise Pipes', verdict: 'confirmed', note: '“Noise Pipes with Curve25519, AES-GCM, and SHA256”.', source: 'wp', lessons: ['11.1'] },
  { claim: 'Registration uploads public keys only', verdict: 'confirmed', note: 'Identity key, signed pre-key and one-time pre-keys; the server has no access to private keys.', source: 'wp', lessons: ['1.2'] },
  { claim: 'Security code: 60 digits / QR', verdict: 'corrected', note: 'Built from the identity keys of all of each user’s devices; we said “both identity keys”.', source: 'wp', lessons: ['11.2'] },
  { claim: 'Two-step verification PIN', verdict: 'corrected', note: 'The 6-digit PIN is being upgraded to a password.', source: 'faq-2sv', lessons: ['1.2', '11.3'] },
  { claim: 'Encrypted backup: password or 64-digit key', verdict: 'confirmed', note: '“a password or 64-digit encryption key” (passkeys also supported).', source: 'faq-backup', lessons: ['10.1'] },
  { claim: 'Up to four linked devices', verdict: 'confirmed', note: '“linking up to four devices at a time”.', source: 'faq-linked', lessons: ['7.1'] },
  { claim: 'Linked device auto-logout', verdict: 'corrected', note: 'After 30 days of inactivity. We said 14 days.', source: 'faq-linked', lessons: ['7.1'] },
  { claim: 'Group calls up to 32 people, end-to-end encrypted', verdict: 'confirmed', note: '“Up to 32 people can join”; group calls are end-to-end encrypted.', source: 'faq-groupcall', lessons: ['8.2'] },
  { claim: 'When calls use relays', verdict: 'corrected', note: 'Group calls are always relayed; 1:1 calls are relayed when Protect IP address is on. Direct 1:1 media is widely reported, not stated.', source: 'faq-protectip', lessons: ['8.1', '8.2'] },
  { claim: 'Status is end-to-end encrypted', verdict: 'confirmed', note: 'Statuses use the same protocol as group messages.', source: 'wp', lessons: ['9.1'] },
  { claim: 'Over 3 billion users', verdict: 'corrected', note: '“over 3 billion people” (Jan 2026). We said over 2 billion.', source: 'eng-rust', lessons: ['12.1'] },
  { claim: 'Over 100 billion messages a day', verdict: 'confirmed', note: '“over 100 billion messages and 2 billion calls” on a regular day (Dec 2025).', source: 'blog-nye', lessons: ['12.1'] },
  { claim: 'History sync to a new linked device', verdict: 'confirmed', note: 'The primary device end-to-end encrypts recent chats for the new device.', source: 'wp', lessons: ['7.1'] },
  { claim: 'App state sync is end-to-end encrypted', verdict: 'confirmed', note: 'Chat properties such as muted and pinned sync end-to-end encrypted.', source: 'wp', lessons: ['7.3'] },
]

export const sourceById = (id: string) => sources.find((s) => s.id === id)

/** Checks and distinct sources that touch one lesson. */
export function lessonChecks(lessonId: string) {
  const own = checks.filter((c) => c.lessons.includes(lessonId))
  const ids = [...new Set(own.map((c) => c.source).filter((s): s is string => !!s))]
  return { checks: own, sources: ids.map(sourceById).filter((s): s is Source => !!s) }
}
