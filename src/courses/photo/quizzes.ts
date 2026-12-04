import type { Question } from '../kit'

/** Practice quizzes: five questions per module (plan §7). Modules are added as their lessons are built. */
export const quizzes: Record<string, Question[]> = {
  '01': [
    {
      q: 'Why is a photo app called “write once, read many”?',
      options: ['Photos can only be posted once a day', 'A post is stored once but can be viewed by huge numbers of people', 'Each viewer gets their own upload', 'Photos are deleted after one view'],
      answer: 1,
      why: 'A post is uploaded and stored once, then read by every follower (or everyone, if public). The design is built around that imbalance.',
      lesson: '1.1',
    },
    {
      q: 'How wide does Instagram keep a photo that Alice uploads at 4,000 pixels wide?',
      options: ['4,000 pixels', '2,048 pixels', '1,080 pixels', '320 pixels'],
      answer: 2,
      why: 'Instagram says it keeps photos up to 1,080 pixels wide; wider photos are scaled down.',
      lesson: '1.1',
    },
    {
      q: 'Bob follows Alice, who has a public account. What changes in the social graph?',
      options: ['Alice automatically follows Bob back', 'One arrow is added: Bob → Alice', 'Nothing until Alice approves', 'Bob is added to Close Friends'],
      answer: 1,
      why: 'Following is one-way. A public account needs no approval, and Alice doesn’t have to follow back.',
      lesson: '1.2',
    },
    {
      q: 'A 15-year-old signs up. What is the account’s default?',
      options: ['Public', 'Private', 'Business', 'Hidden from search'],
      answer: 1,
      why: 'Instagram makes accounts of people under 18 private by default; Teen Accounts must accept new followers.',
      lesson: '1.2',
    },
    {
      q: 'Bob opens the app. What does the feed reply mostly contain?',
      options: ['Every photo at full size', 'A ranked list of posts with links to each image', 'Only Stories', 'A copy of each follower’s phone'],
      answer: 1,
      why: 'The reply is small: post IDs, captions, counts and image links. The phone then fetches the images from a nearby cache.',
      lesson: '1.3',
    },
  ],
}
