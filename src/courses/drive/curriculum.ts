import type { Plan } from '../kit'

/** Every module and lesson from the plan (docs/drive-course-plan.md §5). Titles and step counts must match the lesson files. */
export const plan: Plan = [
  {
    id: '01',
    title: 'Foundations',
    lessons: [
      ['1.1', 'The Big Picture', 7],
      ['1.2', 'Accounts and Devices', 6],
      ['1.3', 'The Dropbox Folder', 6],
    ],
  },
  {
    id: '02',
    title: 'Uploading a File',
    lessons: [
      ['2.1', 'Blocks and Hashes', 7],
      ['2.2', 'Commit and “Need Blocks”', 6],
      ['2.3', 'Only What Changed', 6],
      ['2.4', 'Namespaces and the Journal', 6],
      ['2.5', 'When You’re Out of Space', 5],
    ],
  },
  {
    id: '03',
    title: 'Sync',
    lessons: [
      ['3.1', 'Telling Other Devices', 6],
      ['3.2', 'Downloading Changes', 6],
      ['3.3', 'The Sync Engine', 7],
      ['3.4', 'Conflicted Copies', 6],
      ['3.5', 'Selective Sync and Online-only Files', 6],
    ],
  },
  {
    id: '04',
    title: 'Phones, Web and Previews',
    lessons: [
      ['4.1', 'The Mobile App', 5],
      ['4.2', 'Camera Uploads', 5],
      ['4.3', 'Previews and Search', 6],
    ],
  },
  {
    id: '05',
    title: 'Sharing',
    lessons: [
      ['5.1', 'Shared Links', 7],
      ['5.2', 'Shared Folders', 7],
      ['5.3', 'Removing People', 5],
      ['5.4', 'File Requests and Transfer', 5],
    ],
  },
  {
    id: '06',
    title: 'Versions and Deleting',
    lessons: [
      ['6.1', 'Version History', 6],
      ['6.2', 'Deleting and Restoring', 6],
      ['6.3', 'Rewind', 5],
      ['6.4', 'What Deleting Can’t Reach', 5],
    ],
  },
  {
    id: '07',
    title: 'Where Data Lives',
    lessons: [
      ['7.1', 'The Data Map', 7],
      ['7.2', 'Magic Pocket', 7],
      ['7.3', 'Metadata at Scale', 6],
    ],
  },
  {
    id: '08',
    title: 'Security and Privacy',
    lessons: [
      ['8.1', 'Encryption', 7],
      ['8.2', 'Who Can See Your Files', 6],
      ['8.3', 'Protecting Your Account', 6],
    ],
  },
  {
    id: '09',
    title: 'Your Data',
    lessons: [
      ['9.1', 'What Dropbox Uses', 6],
      ['9.2', 'Government Requests', 5],
      ['9.3', 'Leaving Dropbox', 6],
    ],
  },
  {
    id: '10',
    title: 'Scale and the Whole System',
    lessons: [
      ['10.1', 'Numbers that Matter', 6],
      ['10.2', 'Design It in an Interview', 12],
    ],
  },
]
