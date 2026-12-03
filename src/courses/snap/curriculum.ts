import type { Plan } from '../kit'

/** Every module and lesson from the plan (docs/snap-course-plan.md §5). Titles and step counts must match the lesson files. */
export const plan: Plan = [
  {
    id: '01',
    title: 'Foundations',
    lessons: [
      ['1.1', 'The Big Picture', 7],
      ['1.2', 'Signing Up and Adding Friends', 7],
      ['1.3', 'Opening the Camera', 6],
    ],
  },
  {
    id: '02',
    title: 'Sending a Snap',
    lessons: [
      ['2.1', 'Sending a Snap', 10],
      ['2.2', 'Sent, Delivered, Opened, Replayed', 7],
      ['2.3', 'When Bob Never Opens It', 7],
      ['2.4', 'Screenshots and Screen Recordings', 6],
      ['2.5', 'Streaks', 5],
    ],
  },
  {
    id: '03',
    title: 'Chat',
    lessons: [
      ['3.1', 'Sending a Chat', 7],
      ['3.2', 'Saving in Chat', 6],
      ['3.3', 'Unsending a Chat', 6],
      ['3.4', 'Group Chats', 7],
      ['3.5', 'Voice and Video Calls', 6],
    ],
  },
  {
    id: '04',
    title: 'Where data lives',
    lessons: [
      ['4.1', 'The Data Map', 9],
      ['4.2', 'Inside the Phone', 6],
      ['4.3', 'Inside the Servers', 8],
    ],
  },
  {
    id: '05',
    title: 'Stories and Spotlight',
    lessons: [
      ['5.1', 'Posting a Story', 7],
      ['5.2', 'Who Can See Your Story', 6],
      ['5.3', 'Spotlight and Discover', 7],
      ['5.4', 'Serving Video to Millions', 6],
    ],
  },
  {
    id: '06',
    title: 'Memories',
    lessons: [
      ['6.1', 'Saving to Memories', 7],
      ['6.2', 'My Eyes Only', 6],
      ['6.3', 'Storage Limits', 5],
    ],
  },
  {
    id: '07',
    title: 'Snap Map and location',
    lessons: [
      ['7.1', 'Sharing Your Location', 7],
      ['7.2', 'Live Location and Public Snaps', 5],
    ],
  },
  {
    id: '08',
    title: 'Lenses and AI',
    lessons: [
      ['8.1', 'Lenses', 6],
      ['8.2', 'My AI', 5],
    ],
  },
  {
    id: '09',
    title: 'Privacy, safety and your data',
    lessons: [
      ['9.1', 'Who Can Contact You', 6],
      ['9.2', 'What Snap Can and Can’t See', 7],
      ['9.3', 'Download My Data and Delete Account', 6],
    ],
  },
  {
    id: '10',
    title: 'Scale and the whole system',
    lessons: [
      ['10.1', 'Numbers that Matter', 6],
      ['10.2', 'Design It in an Interview', 12],
    ],
  },
]
