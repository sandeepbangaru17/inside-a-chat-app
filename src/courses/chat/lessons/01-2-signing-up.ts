import type { Lesson, Scene } from '../../../engine/types'
import { at, cast } from './cast'

const links: Scene['links'] = [
  { from: 'alice', to: 'alice_db' },
  { from: 'alice', to: 'edge', flow: 'request', dashed: true },
  { from: 'edge', to: 'meta_db' },
  { from: 'edge', to: 'keys' },
]
const withSms: Scene['links'] = [...links!, { from: 'meta_db', to: 'sms', flow: 'control', dashed: true }, { from: 'sms', to: 'alice', flow: 'control', dashed: true }]

export const signingUp: Lesson = {
  id: '1.2',
  title: 'Signing Up',
  summary: 'A phone number becomes an account, and encryption keys are born on the phone.',
  minutes: 7,
  level: 'Beginner',
  metrics: ['ON THE SERVER', 'ONLY ON THE PHONE'],
  youWillLearn: [
    'Why your phone number is your account',
    'Which keys are created and where they stay',
    'What optional data you can choose to share',
  ],
  actors: [
    { id: 'sms', kind: 'cloud', label: 'SMS / voice', sub: 'mobile carrier', glyph: 'chat', ...at(-1.5, 0.4) },
    cast.meta(1.7, 0.4),
    cast.alice(-2.7, 3.6),
    cast.edge(0.4, 3.2),
    cast.keys(2.9, 3.8),
    cast.aliceDb(-2.7, 5.9),
  ],
  steps: [
    {
      title: 'Enter your number',
      badge: 'documented',
      body: [
        'Alice installs the app and types her phone number. It travels over an encrypted connection to the service’s account system.',
        'There is no username or email to pick: the phone number is how other people find and reach her.',
      ],
      keyIdea: 'Your phone number is your identity on the service.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db'],
        links,
        chips: [{ id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' }],
        animate: [{ chip: 'num', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { 'ON THE SERVER': 'phone number', 'ONLY ON THE PHONE': '—' },
      },
    },
    {
      title: 'Prove it’s your number',
      badge: 'documented',
      body: [
        'The service sends a one-time code by SMS or voice call to that number. Alice types the code back into the app.',
        'Only someone who can receive messages for that number can finish registration.',
      ],
      keyIdea: 'Owning the number = owning the account (which is why SIM-swap attacks matter).',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'sms'],
        links: withSms,
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'otp', at: 'alice', text: 'code 482 913', flow: 'control' },
          { id: 'otp2', at: 'meta_db', text: '482 913', flow: 'request' },
        ],
        animate: [
          { chip: 'otp', path: ['meta_db', 'sms', 'alice'] },
          { chip: 'otp2', path: ['alice', 'edge', 'meta_db'] },
        ],
        metrics: { 'ON THE SERVER': 'phone number', 'ONLY ON THE PHONE': '—' },
      },
    },
    {
      title: 'Account created',
      badge: 'documented',
      body: [
        'The code matches, so the account is registered to Alice’s number. Her phone is now the primary device for that account.',
        'If she later registers the same number on another phone, the old phone is signed out.',
      ],
      keyIdea: 'One number, one primary phone.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'sms'],
        links,
        focus: [{ id: 'meta_db', note: 'Account = phone number' }],
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'ok', at: 'alice', text: 'registered', flow: 'response' },
        ],
        animate: [{ chip: 'ok', path: ['meta_db', 'edge', 'alice'] }],
        bubbles: { alice: { text: 'Welcome, Alice' } },
        metrics: { 'ON THE SERVER': 'phone number', 'ONLY ON THE PHONE': '—' },
      },
    },
    {
      title: 'Keys are born on the phone',
      badge: 'documented',
      body: [
        'Right after registering, Alice’s phone generates its encryption keys locally: a long-term identity key pair, a signed pre-key, and a batch of one-time pre-keys.',
        'Each is a pair: a public half that can be shared and a private half that can decrypt.',
      ],
      keyIdea: 'Keys are created on the device, not handed out by the server.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'keys'],
        links,
        focus: [{ id: 'alice', note: 'Identity key, signed pre-key, one-time pre-keys' }],
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'priv', at: 'alice_db', text: 'private keys', flow: 'control' },
          { id: 'pub', at: 'alice', text: 'public keys', flow: 'response' },
        ],
        metrics: { 'ON THE SERVER': 'phone number', 'ONLY ON THE PHONE': 'private keys' },
      },
    },
    {
      title: 'Only public halves are uploaded',
      badge: 'documented',
      body: [
        'Alice’s phone uploads the public identity key, the signed pre-key with its signature, and the one-time pre-keys to the key directory.',
        'Anyone can use them to lock a message for Alice. The private halves never leave her phone, so the server cannot unlock anything.',
      ],
      keyIdea: 'The server stores padlocks, not keys.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'keys'],
        links,
        focus: [{ id: 'keys', note: 'Public keys only' }],
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'priv', at: 'alice_db', text: 'private keys', flow: 'control' },
          { id: 'pub', at: 'keys', text: 'public keys', flow: 'response' },
        ],
        animate: [{ chip: 'pub', path: ['alice', 'edge', 'keys'] }],
        metrics: { 'ON THE SERVER': 'number, public keys', 'ONLY ON THE PHONE': 'private keys' },
      },
    },
    {
      title: 'Profile',
      badge: 'documented',
      body: [
        'Alice adds a name, a photo and an “About” line. These are stored by the service so contacts can see them.',
        'Privacy settings decide who sees her photo and About: Everyone, My contacts, My contacts except…, or Nobody.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'keys'],
        links,
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'prof', at: 'meta_db', text: 'name · photo · about', flow: 'request' },
          { id: 'pub', at: 'keys', text: 'public keys', flow: 'response' },
          { id: 'priv', at: 'alice_db', text: 'private keys', flow: 'control' },
        ],
        animate: [{ chip: 'prof', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { 'ON THE SERVER': 'number, keys, profile', 'ONLY ON THE PHONE': 'private keys' },
      },
    },
    {
      title: 'Two-step verification (optional)',
      badge: 'documented',
      body: [
        'Alice can turn on two-step verification with a PIN (now being upgraded to a password). Anyone who later tries to register her number on a new phone must enter it too, so a stolen SMS code alone isn’t enough.',
        'How the PIN is checked on the servers isn’t public, so we just show it joining the account.',
      ],
      keyIdea: 'A second secret protects against SMS-code theft.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'keys'],
        links,
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'prof', at: 'meta_db', text: 'name · photo · about', flow: 'request' },
          { id: 'pin', at: 'meta_db', text: '2-step PIN', flow: 'control' },
          { id: 'pub', at: 'keys', text: 'public keys', flow: 'response' },
          { id: 'priv', at: 'alice_db', text: 'private keys', flow: 'control' },
        ],
        animate: [{ chip: 'pin', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { 'ON THE SERVER': '+ 2-step PIN', 'ONLY ON THE PHONE': 'private keys' },
      },
    },
    {
      title: 'Contacts (optional)',
      badge: 'documented',
      body: [
        'If Alice allows it, the app regularly shares the phone numbers in her address book so it can show which of her contacts use the service.',
        'Without that permission she can still chat by entering a number manually.',
      ],
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'keys'],
        links,
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'prof', at: 'meta_db', text: 'name · photo · about', flow: 'request' },
          { id: 'pin', at: 'meta_db', text: '2-step PIN', flow: 'control' },
          { id: 'ab', at: 'meta_db', text: 'contacts, if allowed', flow: 'request' },
          { id: 'pub', at: 'keys', text: 'public keys', flow: 'response' },
          { id: 'priv', at: 'alice_db', text: 'private keys', flow: 'control' },
        ],
        animate: [{ chip: 'ab', path: ['alice', 'edge', 'meta_db'] }],
        metrics: { 'ON THE SERVER': '+ contacts (opt-in)', 'ONLY ON THE PHONE': 'private keys' },
      },
    },
    {
      title: 'Recap',
      badge: 'documented',
      body: [
        'The service knows Alice’s number, profile, optional PIN and contacts, plus her public keys. Only her phone holds the private keys.',
        'If she reinstalls or moves to a new phone, new keys are generated. Her contacts then see “security code changed”: a sign the keys were replaced, which is normal after a new install.',
      ],
      keyIdea: 'Account data lives on the server; the keys that unlock messages live on the phone.',
      scene: {
        show: ['alice', 'alice_db', 'edge', 'meta_db', 'keys'],
        links,
        chips: [
          { id: 'num', at: 'meta_db', text: '+1 555 0100', flow: 'request' },
          { id: 'prof', at: 'meta_db', text: 'name · photo · about', flow: 'request' },
          { id: 'pub', at: 'keys', text: 'public keys', flow: 'response' },
          { id: 'priv', at: 'alice_db', text: 'private keys', flow: 'control' },
        ],
        focus: [{ id: 'alice_db', note: 'Private keys stay here' }],
        metrics: { 'ON THE SERVER': 'number, profile, public keys', 'ONLY ON THE PHONE': 'private keys' },
      },
    },
  ],
}
