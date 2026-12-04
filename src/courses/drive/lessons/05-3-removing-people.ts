import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['sharing', 'meta', 'links', 'laptop', 'api', 'bob', 'outside', 'carol']

export const removingPeople: Lesson = {
  id: '5.3',
  title: 'Removing People',
  summary: 'Taking someone out of a shared folder changes what the servers will give them next. It can’t reach what they already took.',
  minutes: 4,
  level: 'Intermediate',
  metrics: ['BOB CAN OPEN', 'BOB’S LAPTOP', 'OUTSIDE'],
  youWillLearn: [
    'What removing a member changes on the servers',
    'Why copies Bob already made are out of reach',
    'Why shared links have to be turned off separately',
  ],
  actors: [
    cast.sharing(-2.4, 0.2),
    cast.meta(0, -0.2),
    cast.links(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.bob(2.8, 3.6),
    cast.outside(2.6, 6.6),
    cast.carol(0.2, 6.8),
  ],
  steps: [
    {
      title: 'Removing Bob',
      badge: 'model',
      body: [
        'The trip is over and Alice removes Bob from the Trip folder. In this model the servers delete his membership from the sharing record.',
        'From then on, when Bob’s laptop asks for the folder or tries to commit a change to it, the answer is no.',
      ],
      scene: {
        show: all,
        dim: ['links', 'outside', 'carol'],
        links: [{ from: 'laptop', to: 'api', flow: 'control', dashed: true }, { from: 'api', to: 'sharing' }, { from: 'bob', to: 'api', flow: 'danger', dashed: true }],
        chips: [
          { id: 'r', at: 'sharing', text: 'Trip: Alice', flow: 'control' },
          { id: 'n', at: 'bob', text: 'no access', flow: 'danger' },
        ],
        animate: [{ chip: 'r', path: ['laptop', 'api', 'sharing'] }, { chip: 'n', path: ['api', 'bob'] }],
        metrics: { 'BOB CAN OPEN': 'nothing new', 'BOB’S LAPTOP': '—', OUTSIDE: '—' },
      },
    },
    {
      title: 'His laptop stops syncing',
      badge: 'documented',
      body: [
        'Bob’s laptop no longer receives Alice’s changes to the folder, and his changes no longer reach her.',
        'Dropbox says a removed member loses access to the folder and all its files, and that Alice can choose whether to leave him a copy. A copy left behind no longer syncs with other accounts.',
      ],
      scene: {
        show: all,
        dim: ['links', 'outside', 'carol', 'sharing'],
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'v', at: 'meta', text: 'itinerary v3 (Alice)', flow: 'request' }],
        animate: [{ chip: 'v', path: ['laptop', 'api', 'meta'] }],
        focus: [{ id: 'bob', note: 'No more updates' }],
        metrics: { 'BOB CAN OPEN': 'nothing new', 'BOB’S LAPTOP': 'stops updating', OUTSIDE: '—' },
      },
    },
    {
      title: 'What he already took',
      badge: 'model',
      body: [
        'During the trip Bob copied the itinerary to his desktop and emailed a PDF to his sister. Those copies left Dropbox the moment he made them.',
        'Removing him changes what the servers will give him next. It can’t reach copies that are no longer in Dropbox.',
      ],
      keyIdea: 'Access can be taken back; copies can’t.',
      scene: {
        show: all,
        dim: ['links', 'carol', 'sharing', 'meta'],
        links: [{ from: 'bob', to: 'outside', flow: 'danger', dashed: true }],
        chips: [{ id: 'c', at: 'outside', text: 'itinerary.pdf, emailed', flow: 'danger' }],
        animate: [{ chip: 'c', path: ['bob', 'outside'] }],
        metrics: { 'BOB CAN OPEN': 'his own copies', 'BOB’S LAPTOP': '—', OUTSIDE: 'copies Bob made' },
      },
    },
    {
      title: 'Links are separate',
      badge: 'model',
      body: [
        'Earlier, Alice also made a shared link to the itinerary and sent it to Carol. That link is a different record, so removing Bob from the folder doesn’t touch it: Carol, or anyone she forwarded it to, can still open the file.',
        'To cut those people off, Alice has to delete the link too.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'outside', 'sharing'],
        links: [{ from: 'api', to: 'links' }, { from: 'api', to: 'carol', flow: 'response', dashed: true }],
        chips: [{ id: 'l', at: 'carol', text: 'itinerary.docx, via link', flow: 'response' }],
        animate: [{ chip: 'l', path: ['links', 'api', 'carol'] }],
        focus: [{ id: 'links', note: 'Still active' }],
        metrics: { 'BOB CAN OPEN': 'nothing new', 'BOB’S LAPTOP': '—', OUTSIDE: 'copies Bob made' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: ['Each kind of access is a separate record, and each has to be removed on its own.'],
      table: {
        head: ['Alice removes', 'Stops', 'Doesn’t reach'],
        rows: [
          ['Bob from the folder', 'new syncs and opens for Bob', 'copies he made, links'],
          ['The shared link', 'new opens through the link', 'downloads, the folder'],
          ['Both', 'all access through Dropbox', 'copies outside Dropbox'],
        ],
      },
      keyIdea: 'Removing access is per record, and never reaches outside.',
      scene: {
        show: all,
        links: [{ from: 'api', to: 'sharing' }, { from: 'api', to: 'links' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'bob', to: 'outside', dashed: true }],
        metrics: { 'BOB CAN OPEN': 'only his copies', 'BOB’S LAPTOP': 'not syncing', OUTSIDE: 'out of reach' },
      },
    },
  ],
}
