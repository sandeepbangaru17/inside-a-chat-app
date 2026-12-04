import type { Cheatsheet } from '../kit'

/** Printable reference cards (plan §8). Every fact here is taught, with its source, in the lessons listed. */
export const cheatsheets: Cheatsheet[] = [
  {
    id: 'datamap',
    title: 'The data map',
    intro: 'Where each kind of data lives in this course’s model, and how long it lasts. The real backend is many services; the boxes are a simplification.',
    table: {
      head: ['Data', 'Where', 'How long'],
      rows: [
        ['Account', 'accounts records', 'while the account exists'],
        ['File metadata', 'transactional key-value store, in the US', 'while the file exists'],
        ['File contents', 'encrypted blocks in Magic Pocket or AWS', 'while any version uses them'],
        ['Previews', 'preview servers, in the US', 'derived from the blocks'],
        ['Earlier versions', 'version history', '30, 180 or 365 days by plan'],
        ['Deleted files', 'deleted files', '30, 180 or 365 days by plan'],
        ['Synced copies', 'each linked computer', 'while synced and linked'],
        ['Edge locations', '31 points of presence', 'no user data cached'],
      ],
    },
    lessons: ['7.1', '2.1', '4.3', '6.1', '6.2'],
    badge: 'model',
    verified: '2026-12-04',
  },
  {
    id: 'limits',
    title: 'Limits by plan',
    intro: 'The numbers Dropbox gives for space, devices and how long things can be recovered.',
    table: {
      head: ['What', 'Limit'],
      rows: [
        ['Storage on Basic', '2 GB'],
        ['Devices on Basic', 'up to three at a time; dropbox.com doesn’t count'],
        ['Recovery on Basic, Plus, Family', '30 days of version history and deleted files'],
        ['Recovery on Professional, Essentials, Standard, Business', '180 days'],
        ['Recovery on Advanced, Business Plus, Enterprise', '365 days (Education too, for deleted files)'],
        ['Rewind', 'paid plans and Dropbox Backup; only within version history'],
        ['Link passwords and expiry', 'Professional, Essentials, Standard, Advanced, Business, Business Plus, Enterprise'],
        ['Whole folders offline on mobile', 'Plus, Family, Professional, Standard, Advanced, Enterprise'],
        ['Account deletion', 'Dropbox starts deleting after 30 days'],
      ],
    },
    lessons: ['1.2', '6.1', '6.2', '6.3', '5.1', '4.1', '9.3'],
    badge: 'documented',
    verified: '2026-12-04',
  },
  {
    id: 'sharing',
    title: 'Ways to share',
    intro: 'Four ways to give someone a file, and what each one really hands over, in this course’s model.',
    table: {
      head: ['Way', 'Who gets in', 'What they get', 'To stop it'],
      rows: [
        ['Shared link', 'anyone holding the link', 'the live file', 'delete the link'],
        ['Shared folder', 'invited accounts', 'a synced copy on their devices', 'remove them'],
        ['File request', 'anyone with the link', 'a way to add files, not see them', 'close the request'],
        ['Transfer', 'whoever gets the link', 'the files sent', 'it expires: 7 days on Basic, Plus, Family; 30 by default otherwise'],
      ],
    },
    terms: [
      { term: 'Downloads', meaning: 'Once someone downloads or copies a file, that copy is outside Dropbox: no setting reaches it.' },
      { term: 'Conflicted copy', meaning: 'When two people edit the same file at once, Dropbox keeps both, naming the extra one with the editor’s name, “conflicted copy” and the date.' },
    ],
    lessons: ['5.1', '5.2', '5.3', '5.4', '3.4'],
    badge: 'model',
    verified: '2026-12-04',
  },
  {
    id: 'delete',
    title: 'Every way to delete',
    intro: 'What each action removes, and what it can’t. Nothing on this list reaches a copy someone saved outside Dropbox.',
    table: {
      head: ['Action', 'What happens', 'Undo'],
      rows: [
        ['Delete a file', 'removed from every synced device; kept in deleted files', 'restore within the plan’s window'],
        ['Edit a file', 'earlier version kept in version history', 'restore within the window'],
        ['Rewind', 'many files back to an earlier moment', 'within version history'],
        ['After the window', 'Dropbox says it can’t be recovered', 'no'],
        ['Unlink a computer', 'sign-in data removed; option to delete its local copies when it next comes online', 'link it again'],
        ['Delete the account', 'Dropbox starts deleting after 30 days; deletion from servers and backups may lag', 'no'],
      ],
    },
    lessons: ['6.2', '6.1', '6.3', '6.4', '8.3', '9.3'],
    badge: 'documented',
    verified: '2026-12-04',
  },
]
