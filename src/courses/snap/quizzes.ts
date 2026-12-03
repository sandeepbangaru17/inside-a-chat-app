import type { Question } from '../kit'

/** Practice quizzes: five questions per module (plan §7). Modules are added as their lessons are built. */
export const quizzes: Record<string, Question[]> = {
  '01': [
    {
      q: 'Bob opens Alice’s snap. What happens to the copy on Snap’s servers?',
      options: ['It is kept for 30 days', 'It is deleted by default, within 24 hours of being opened by everyone', 'It moves to Bob’s Memories', 'It is kept until Alice deletes her account'],
      answer: 1,
      why: 'Snaps and chats are deleted from Snap’s servers by default once every recipient has opened them (within 24 hours), unless they are saved.',
      lesson: '1.1',
    },
    {
      q: 'Which of these is kept until you delete it?',
      options: ['An opened snap', 'A Story', 'A snap saved to Memories', 'A chat set to delete after viewing'],
      answer: 2,
      why: 'Memories is a cloud backup: what you save there stays until you delete it. Opened snaps, Stories and viewed chats are deleted by default.',
      lesson: '1.1',
    },
    {
      q: 'Bob takes a screenshot of Alice’s snap. What can the app do about that copy?',
      options: ['Delete it after 24 hours', 'Nothing: it lives outside the app, though Alice may be told', 'Blur it in Bob’s gallery', 'Move it to Memories'],
      answer: 1,
      why: 'A screenshot is an ordinary image on Bob’s phone. The app can report a screenshot it notices, but it can’t delete copies outside the app.',
      lesson: '1.1',
    },
    {
      q: 'Someone who isn’t Alice’s friend sends her a snap. With default settings, what happens?',
      options: ['It arrives with a warning', 'It waits until Alice adds them', 'It is turned away: by default only friends can send snaps and chats', 'It goes to her Story'],
      answer: 2,
      why: 'By default only friends can contact you. The servers check the friend graph on every send, so a stranger can only send a friend request.',
      lesson: '1.2',
    },
    {
      q: 'Alice takes a photo, adds a lens and a caption, then closes it without sending or saving. Where is it?',
      options: ['On Snap’s servers for 24 hours', 'In the media store until it expires', 'Nowhere: capture, lenses and editing happen on the phone, and nothing was uploaded', 'In the Lens CDN'],
      answer: 2,
      why: 'Lenses are downloaded to the phone and run there. Only sending, posting or saving moves a snap off the phone.',
      lesson: '1.3',
    },
  ],
}
