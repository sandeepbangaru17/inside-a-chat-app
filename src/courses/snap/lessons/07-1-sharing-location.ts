import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['alice', 'snap', 'map', 'friends', 'bob', 'carol']
const up = { from: 'alice', to: 'snap', flow: 'control' as const, dashed: true }
const base: Scene['links'] = [up, { from: 'snap', to: 'map' }, { from: 'snap', to: 'friends', dashed: true }]
const view = (id: string, flow: 'request' | 'danger' = 'request') => ({ from: 'map', to: id, flow, dashed: true })

export const sharingLocation: Lesson = {
  id: '7.1',
  title: 'Sharing Your Location',
  summary: 'Off by default. Turned on, your spot on the map is shared with friends you pick, and fades after a day.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['SHARING', 'BOB SEES', 'SNAP GETS'],
  youWillLearn: [
    'When the app sends your location, and to whom',
    'How long your spot stays on the map',
    'What Ghost Mode hides, and from whom',
  ],
  actors: [
    cast.alice(-3, 3.2),
    cast.snap(-0.6, 2.4),
    cast.friends(-1.6, 0),
    cast.map(2.2, 3.2),
    cast.bob(1.2, 6.6, { label: "Bob's phone" }),
    cast.carol(3.8, 6.4, { label: "Carol's phone" }),
  ],
  steps: [
    {
      title: 'Off until you turn it on',
      badge: 'documented',
      body: [
        'Location sharing on Snap Map is off by default, for everyone. Alice turns it on, and gives the app location permission on her phone.',
        'With the “Only while using” permission, the app updates her spot on the map only while she is using Snapchat.',
      ],
      keyIdea: 'Two switches: the app’s setting and the phone’s permission.',
      scene: {
        show: all,
        dim: ['bob', 'carol'],
        links: base,
        chips: [{ id: 'l', at: 'map', text: 'Alice · here · now', flow: 'control' }],
        animate: [{ chip: 'l', path: ['alice', 'snap', 'map'] }],
        metrics: { SHARING: 'on, while using', 'BOB SEES': '—', 'SNAP GETS': 'her location' },
      },
    },
    {
      title: 'Friends she chooses',
      badge: 'documented',
      body: [
        'Alice picks who sees her: My Friends, My Friends Except… (everyone but a few), or Only These Friends… (a short list).',
        'There is no option to share with people who aren’t her friends. The servers check the friend graph and her list before showing her to anyone.',
      ],
      scene: {
        show: all,
        links: [...base!, view('bob'), view('carol', 'danger')],
        chips: [{ id: 'b', at: 'bob', text: 'Alice is at the park', flow: 'request' }],
        animate: [{ chip: 'b', path: ['map', 'bob'] }],
        dim: ['carol'],
        focus: [{ id: 'carol', note: 'Not on her list' }],
        metrics: { SHARING: 'Only These Friends', 'BOB SEES': 'her spot', 'SNAP GETS': 'her location' },
      },
    },
    {
      title: 'It fades after a day',
      badge: 'documented',
      body: [
        'With “Only while using”, Alice’s spot isn’t live. It shows where she was when she last used the app.',
        'Snap says that spot expires after 24 hours. If she doesn’t open the app for a day, she drops off the map.',
      ],
      keyIdea: 'Last seen, not live, and only for a day.',
      scene: {
        show: all,
        dim: ['carol'],
        links: [...base!, view('bob')],
        chips: [{ id: 'l', at: 'map', text: 'Alice · 23 h ago', flow: 'danger', erased: true }],
        metrics: { SHARING: 'on, while using', 'BOB SEES': 'nothing after 24 h', 'SNAP GETS': '—' },
      },
    },
    {
      title: 'Ghost Mode',
      badge: 'documented',
      body: [
        'Alice wants a quiet weekend. She turns on Ghost Mode and picks a timer: 3 hours, 24 hours, or until she turns it off.',
        'While it is on, friends don’t see her on the map at all.',
      ],
      scene: {
        show: all,
        links: [...base!, view('bob', 'danger'), view('carol', 'danger')],
        dim: ['bob', 'carol'],
        focus: [{ id: 'map', note: 'Alice hidden · 24 h' }],
        bubbles: { alice: { text: 'Ghost Mode · 24 hours' } },
        metrics: { SHARING: 'Ghost Mode', 'BOB SEES': 'nothing', 'SNAP GETS': 'her location' },
      },
    },
    {
      title: 'Hidden from friends, not from Snap',
      badge: 'documented',
      body: [
        'Ghost Mode hides Alice from her friends. Snap’s help pages are clear that her location is still shared with Snap.',
        'To stop the phone sending its location at all, she would change the location permission in her phone’s settings.',
      ],
      keyIdea: 'Ghost Mode is about friends, not about Snap.',
      scene: {
        show: all,
        links: [...base!],
        dim: ['bob', 'carol'],
        chips: [{ id: 'l', at: 'snap', text: 'Alice’s location', flow: 'control' }],
        animate: [{ chip: 'l', path: ['alice', 'snap'] }],
        focus: [{ id: 'snap', note: 'Still receives it' }],
        metrics: { SHARING: 'Ghost Mode', 'BOB SEES': 'nothing', 'SNAP GETS': 'still her location' },
      },
    },
    {
      title: 'What Snap keeps',
      badge: 'documented',
      body: [
        'Snap says it stores GPS locations for a while to help improve the Map, and keeps a location attached to a snap for as long as it keeps that snap.',
        'Alice can see the location data Snap holds about her by using Download My Data (lesson 9.3).',
      ],
      scene: {
        show: all,
        dim: ['bob', 'carol', 'friends'],
        links: base,
        chips: [{ id: 'h', at: 'map', text: 'recent locations', flow: 'control' }],
        focus: [{ id: 'map', note: 'Stored for a while' }],
        metrics: { SHARING: 'any', 'BOB SEES': '—', 'SNAP GETS': 'kept for a while' },
      },
    },
    {
      title: 'Recap',
      badge: 'model',
      body: [
        'Location sharing is off until you turn it on. Then the app sends your location while you use it, friends you choose see your last spot for up to 24 hours, and Ghost Mode hides you from them.',
        'Snap itself still receives your location unless the phone’s permission is off.',
      ],
      keyIdea: 'Ask two questions: which friends see it, and does Snap get it?',
      scene: {
        show: all,
        links: [...base!, view('bob'), view('carol')],
        metrics: { SHARING: 'your choice', 'BOB SEES': 'if chosen, ≤ 24 h', 'SNAP GETS': 'while permitted' },
      },
    },
  ],
}
