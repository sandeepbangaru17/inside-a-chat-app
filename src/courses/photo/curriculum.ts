import type { Plan } from '../kit'

/** Every module and lesson from the plan (docs/photo-course-plan.md §5). Titles and step counts must match the lesson files. */
export const plan: Plan = [
  {
    id: '01',
    title: 'Foundations',
    lessons: [
      ['1.1', 'The Big Picture', 7],
      ['1.2', 'Signing Up and Following', 7],
      ['1.3', 'Opening the App', 6],
    ],
  },
  {
    id: '02',
    title: 'Posting a Photo',
    lessons: [
      ['2.1', 'From Camera to Server', 8],
      ['2.2', 'Many Sizes, One Photo', 6],
      ['2.3', 'Captions, Tags and Alt Text', 6],
      ['2.4', 'Edit, Archive, Delete', 7],
      ['2.5', 'Carousels and Video Posts', 5],
    ],
  },
  {
    id: '03',
    title: 'The Feed',
    lessons: [
      ['3.1', 'Fan-out', 8],
      ['3.2', 'How the Feed Is Ranked', 7],
      ['3.3', 'Following and Favorites', 5],
      ['3.4', 'Likes and Comments', 6],
      ['3.5', 'Explore and Suggested Posts', 6],
    ],
  },
  {
    id: '04',
    title: 'Stories',
    lessons: [
      ['4.1', 'Posting a Story', 6],
      ['4.2', 'Who Sees Your Story', 6],
      ['4.3', 'Viewers, Replies and Highlights', 6],
    ],
  },
  {
    id: '05',
    title: 'Reels and Video',
    lessons: [
      ['5.1', 'Posting a Reel', 6],
      ['5.2', 'Serving Video', 6],
      ['5.3', 'Recommending Reels', 5],
    ],
  },
  {
    id: '06',
    title: 'Direct Messages',
    lessons: [
      ['6.1', 'Sending a Message', 7],
      ['6.2', 'Seen and Typing', 5],
      ['6.3', 'Unsend and Edit', 5],
      ['6.4', 'Vanish Mode and Disappearing Messages', 6],
      ['6.5', 'Encryption, Then and Now', 6],
    ],
  },
  {
    id: '07',
    title: 'Where Data Lives',
    lessons: [
      ['7.1', 'The Data Map', 8],
      ['7.2', 'Inside the Servers', 8],
    ],
  },
  {
    id: '08',
    title: 'Privacy and Safety',
    lessons: [
      ['8.1', 'Public, Private and Who Can Interact', 6],
      ['8.2', 'Block, Restrict, Hidden Words', 6],
      ['8.3', 'Teen Accounts', 6],
    ],
  },
  {
    id: '09',
    title: 'Your Data',
    lessons: [
      ['9.1', 'What Meta Uses', 6],
      ['9.2', 'Download Your Information', 5],
      ['9.3', 'Deactivate or Delete', 6],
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
