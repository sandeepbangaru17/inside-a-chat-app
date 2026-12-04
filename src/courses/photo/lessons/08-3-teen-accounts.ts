import type { Lesson, Scene } from '../../../engine/types'
import { cast } from './cast'

const all = ['carol', 'ig', 'account', 'graph', 'push', 'bob', 'alice']
const base: Scene['links'] = [
  { from: 'carol', to: 'ig', flow: 'request', dashed: true },
  { from: 'ig', to: 'account' },
  { from: 'ig', to: 'graph', flow: 'control', dashed: true },
]

export const teenAccounts: Lesson = {
  id: '8.3',
  title: 'Teen Accounts',
  summary: 'Since 2024, Instagram puts teens into accounts with stricter built-in settings. What they are, who can loosen them, and how Meta tries to spot teens who claim to be adults.',
  minutes: 6,
  level: 'Beginner',
  metrics: ['CAROL', 'SETTING', 'WHO CAN CHANGE IT'],
  youWillLearn: [
    'The protections Teen Accounts turn on',
    'What parents can and can’t see',
    'How Meta estimates age',
  ],
  actors: [
    cast.account(-2.4, 0.2),
    cast.graph(0, -0.2),
    cast.push(2.4, 0.2),
    cast.carol(-3, 3.6, { label: 'Carol’s phone · age 14' }),
    cast.ig(-0.4, 3.2),
    cast.bob(2.6, 3.6, { label: 'Parent’s phone' }),
    cast.alice(-0.4, 6.8, { label: 'Stranger’s phone', tone: 'secondary' }),
  ],
  steps: [
    {
      title: 'Built-in protections',
      badge: 'documented',
      body: [
        'Carol is 14. Meta introduced Teen Accounts in September 2024 and says it has rolled them out in every country where Instagram is available.',
        'Her account is private by default, and she is placed in the most restrictive setting of the sensitive content control.',
      ],
      scene: {
        show: all,
        dim: ['push', 'bob', 'alice'],
        links: base,
        chips: [{ id: 't', at: 'account', text: 'Teen Account · private', flow: 'control' }],
        animate: [{ chip: 't', path: ['carol', 'ig', 'account'] }],
        metrics: { CAROL: 'teen', SETTING: 'private · strictest content', 'WHO CAN CHANGE IT': '—' },
      },
    },
    {
      title: 'Who can reach her',
      badge: 'documented',
      body: [
        'Meta says teens can only be messaged by people they follow or are already connected to, and only tagged or mentioned by people they follow.',
        'A stranger’s message or tag is checked against Carol’s graph and stopped.',
      ],
      keyIdea: 'Strangers are filtered at the graph.',
      scene: {
        show: all,
        dim: ['push', 'bob', 'account'],
        links: [{ from: 'alice', to: 'ig', flow: 'request', dashed: true }, { from: 'ig', to: 'graph', flow: 'control', dashed: true }],
        chips: [{ id: 'x', at: 'ig', text: 'message to Carol', flow: 'danger', erased: true }],
        focus: [{ id: 'graph', note: 'Does Carol follow them?' }],
        metrics: { CAROL: 'teen', SETTING: 'connections only', 'WHO CAN CHANGE IT': '—' },
      },
    },
    {
      title: 'Time and sleep',
      badge: 'documented',
      body: [
        'Meta says teens get a reminder to leave the app after 60 minutes each day, and sleep mode between 10 PM and 7 AM mutes notifications and sends auto-replies to messages.',
        'In system terms, sleep mode is a rule checked against the clock before a notification is sent.',
      ],
      scene: {
        show: all,
        dim: ['bob', 'alice', 'graph'],
        links: [{ from: 'ig', to: 'push', dashed: true }, { from: 'ig', to: 'account' }],
        chips: [{ id: 's', at: 'push', text: '23:00 · held', flow: 'control' }],
        animate: [{ chip: 's', path: ['account', 'ig', 'push'] }],
        bubbles: { carol: { text: 'Sleep mode', muted: true } },
        metrics: { CAROL: 'teen', SETTING: 'sleep 10 PM–7 AM', 'WHO CAN CHANGE IT': '—' },
      },
    },
    {
      title: 'Parents and permission',
      badge: 'documented',
      body: [
        'Meta says teens under 16 need a parent’s permission to make these protections less strict.',
        'With supervision, a parent can see who their teen has messaged in the past seven days but can’t read the messages.',
      ],
      scene: {
        show: all,
        dim: ['alice', 'push'],
        links: [...base!, { from: 'bob', to: 'ig', flow: 'control', dashed: true }],
        chips: [{ id: 'p', at: 'bob', text: 'approve change?', flow: 'control' }],
        animate: [{ chip: 'p', path: ['carol', 'ig', 'bob'] }],
        focus: [{ id: 'bob', note: 'Sees who, not what' }],
        metrics: { CAROL: 'teen', SETTING: 'locked', 'WHO CAN CHANGE IT': 'a parent (under 16)' },
      },
    },
    {
      title: '13+ content',
      badge: 'documented',
      body: [
        'In October 2025 Meta said under-18s would be placed in an updated “13+” content setting, guided by the film industry’s public guidelines (it says it isn’t rating content), and can’t opt out without a parent’s permission.',
        'A stricter “Limited Content” option filters more and turns off comments. The rollout started in the US, UK, Australia and Canada, with more countries planned.',
      ],
      scene: {
        show: all,
        dim: ['push', 'alice', 'graph'],
        links: base,
        chips: [{ id: 'c', at: 'account', text: 'content: 13+', flow: 'control' }],
        animate: [{ chip: 'c', path: ['ig', 'account'] }],
        metrics: { CAROL: 'teen', SETTING: '13+ content', 'WHO CAN CHANGE IT': 'a parent' },
      },
    },
    {
      title: 'Teens who say they’re adults',
      badge: 'documented',
      body: [
        'All this depends on knowing a user’s age. In November 2026 Meta said it is expanding AI age estimation globally, to find people it suspects are teens even if they gave an adult birthday, and to apply teen protections anyway.',
        'So the birthday typed at sign-up (lesson 1.2) is one signal among several, not the final word.',
      ],
      keyIdea: 'Age is estimated, not just entered.',
      scene: {
        show: all,
        dim: ['alice', 'push', 'bob'],
        links: base,
        chips: [{ id: 'a', at: 'account', text: 'adult? → likely teen', flow: 'control' }],
        animate: [{ chip: 'a', path: ['ig', 'account'] }],
        focus: [{ id: 'account', note: 'Age estimated by AI' }],
        metrics: { CAROL: 'likely teen', SETTING: 'Teen Account', 'WHO CAN CHANGE IT': '—' },
      },
    },
  ],
}
