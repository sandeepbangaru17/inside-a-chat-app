import type { Question } from '../kit'

/** Practice quizzes: five questions per module (plan §7). Modules are added as their lessons are built. */
export const quizzes: Record<string, Question[]> = {
  '01': [
    {
      q: 'Which two kinds of data does a cloud drive keep for every file?',
      options: ['Thumbnails and passwords', 'The contents, and metadata that describes the file', 'A copy per device and a backup', 'Only the file name'],
      answer: 1,
      why: 'The bytes are stored as blocks; the metadata (name, folder, version, which blocks) is stored separately. Most actions only change the metadata.',
      lesson: '1.1',
    },
    {
      q: 'How does Alice’s phone learn that the laptop changed a file?',
      options: ['It downloads every file every minute', 'A notification service closes the connection the phone keeps open, and the phone then asks what changed', 'The laptop emails the phone', 'It doesn’t; she must refresh by hand'],
      answer: 1,
      why: 'Dropbox says each device holds a long-poll connection to a notification service, which signals a change by closing it.',
      lesson: '1.1',
    },
    {
      q: 'How many devices can a Dropbox Basic user be logged in on at a time?',
      options: ['One', 'Three', 'Five', 'Unlimited'],
      answer: 1,
      why: 'Dropbox says Basic users can be logged in on up to three devices at a time. Signing in on dropbox.com doesn’t count.',
      lesson: '1.2',
    },
    {
      q: 'What is an online-only file on a computer?',
      options: ['A file that was deleted', 'A file stored in the cloud that takes only a small placeholder on the computer', 'A file that can only be opened in a browser', 'A file shared with someone else'],
      answer: 1,
      why: 'Dropbox says an online-only file is stored in the cloud and won’t take up space on the computer, apart from a small placeholder.',
      lesson: '1.3',
    },
    {
      q: 'Alice deletes a file on a Basic account. What happens first?',
      options: ['Every block is erased at once', 'It stops being listed, and can be recovered for 30 days', 'It moves to her phone', 'Nothing until she empties a trash folder on each device'],
      answer: 1,
      why: 'Deleting first changes the metadata. Dropbox says Basic, Plus and Family accounts can recover deleted files for 30 days; after the recovery period they can’t be recovered.',
      lesson: '1.1',
    },
  ],
}
