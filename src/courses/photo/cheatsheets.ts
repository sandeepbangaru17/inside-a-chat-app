import type { Cheatsheet } from '../kit'

/** Printable reference cards (plan §8). Every fact here is taught, with its source, in the lessons listed. */
export const cheatsheets: Cheatsheet[] = [
  {
    id: 'datamap',
    title: 'The data map',
    intro: 'Where each kind of thing you create lives in this course’s model, who sees it, and how long it lasts. The real backend is many services; the boxes are a simplification.',
    table: {
      head: ['Data', 'Where (model)', 'Who sees it', 'How long'],
      rows: [
        ['Account', 'accounts database', 'profile: others; details: you', 'while the account exists'],
        ['Follows, lists, blocks', 'social graph', 'mostly you', 'while the account exists'],
        ['Post or Reel', 'post record + media store', 'followers, or anyone if public', 'until deleted, then 30 days'],
        ['Story', 'Story store', 'followers, Close Friends or fewer', '24 hours, then your archive'],
        ['Message', 'Direct chat history', 'the chat, and Instagram’s systems', 'until unsent; deleting a chat clears only your copy'],
        ['Likes, comments, views', 'activity records', 'some public, some private', 'used for ranking'],
      ],
    },
    lessons: ['7.1', '2.1', '4.1', '6.1'],
    badge: 'model',
    verified: '2026-12-04',
  },
  {
    id: 'limits',
    title: 'Time limits',
    intro: 'The numbers Instagram gives for how long things last or take.',
    table: {
      head: ['What', 'Limit'],
      rows: [
        ['Story', 'shown for 24 hours, unless in a Highlight'],
        ['Recently Deleted: posts', '30 days, then removed'],
        ['Recently Deleted: Stories not in your archive', 'up to 24 hours'],
        ['Editing a message', 'within 15 minutes, up to five times'],
        ['Vanish mode', 'until someone leaves the chat or turns it off'],
        ['Reels recommended to new audiences', 'up to 3 minutes long (Reels can be 20)'],
        ['Following feed', 'the last 30 days, newest first'],
        ['Download your information', 'link within 30 days; 4 days to download'],
        ['Deleting your account', 'permanent after 30 days; up to 90 days to finish'],
        ['Teen sleep mode', '10 PM to 7 AM'],
      ],
    },
    lessons: ['4.1', '2.4', '6.3', '6.4', '5.1', '3.3', '9.2', '9.3', '8.3'],
    badge: 'documented',
    verified: '2026-12-04',
  },
  {
    id: 'whosees',
    title: 'Who sees what',
    intro: 'Each setting is a rule the servers check against the social graph on every request. Changing one changes the next answer; it doesn’t move data.',
    table: {
      head: ['Alice’s setting', 'Bob, who follows her', 'Carol, who doesn’t'],
      rows: [
        ['Public account', 'posts and Stories', 'posts'],
        ['Private account', 'posts and Stories, if approved', 'name and photo; can send a request'],
        ['Close Friends Story', 'only if he’s on the list', 'no'],
        ['Story hidden from Bob', 'no', '—'],
        ['Bob blocked', 'nothing, and he isn’t told', '—'],
        ['Bob restricted', 'his new comments seen only by him', '—'],
        ['Alice has a Teen Account', 'can message her only if she follows him', 'can’t message, tag or mention her'],
      ],
    },
    lessons: ['8.1', '4.2', '8.2', '8.3'],
    badge: 'documented',
    verified: '2026-12-04',
  },
  {
    id: 'delete',
    title: 'Every way to delete',
    intro: 'What each action removes, and what it can’t. Nothing on this list reaches a screenshot or a copy someone made outside the app.',
    table: {
      head: ['Action', 'What happens', 'Undo'],
      rows: [
        ['Archive a post', 'hidden from everyone but you', 'show it again'],
        ['Delete a post', 'Recently Deleted for 30 days, then removed', 'restore within 30 days'],
        ['Unsend a message', 'removed from the chat; may already be seen', 'no'],
        ['Vanish mode', 'gone when someone leaves the chat', 'no'],
        ['Hide like counts', 'count hidden; likes still stored', 'show again'],
        ['Deactivate', 'hidden until you log back in', 'log in'],
        ['Delete account', 'permanent after 30 days; backups may remain', 'cancel in a window that varies by region'],
      ],
    },
    lessons: ['2.4', '6.3', '6.4', '3.4', '9.3'],
    badge: 'documented',
    verified: '2026-12-04',
  },
]
