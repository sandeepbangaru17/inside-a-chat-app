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
  '02': [
    {
      q: 'Alice posts a photo. What does the post record in the database hold?',
      options: ['The photo itself at full size', 'A small record: ID, author, caption and pointers to the image files', 'Every follower’s copy of the photo', 'Only the hashtags'],
      answer: 1,
      why: 'The record is small and points to the image files in the media store. Feeds, likes and comments refer to the post by its ID.',
      lesson: '2.1',
    },
    {
      q: 'Why does the resizer make several sizes of one photo?',
      options: ['To keep backups in case one is lost', 'So each screen can download the smallest size that still looks sharp', 'Because Instagram stores every upload twice by law', 'To add filters'],
      answer: 1,
      why: 'A grid tile needs far fewer pixels than a full-screen view. Sending the right size saves data, battery and network.',
      lesson: '2.2',
    },
    {
      q: 'Where does automatic alt text come from?',
      options: ['The caption, copied word for word', 'Object recognition that describes what it detects in the image', 'The people tagged in the photo', 'Followers who write descriptions'],
      answer: 1,
      why: 'Instagram says it generates automatic alt text with object recognition. Alice can replace it with her own, before or after posting.',
      lesson: '2.3',
    },
    {
      q: 'Alice archives a post. What happens?',
      options: ['It is deleted after 30 days', 'It is hidden so only she can see it, and nothing is deleted', 'It moves to Recently Deleted', 'It becomes visible only to Close Friends'],
      answer: 1,
      why: 'Archive hides the post from everyone else. Delete is different: the post goes to Recently Deleted for 30 days, then is removed.',
      lesson: '2.4',
    },
    {
      q: 'How many photos and videos can one Instagram post hold?',
      options: ['5', '10', '20', 'No limit'],
      answer: 2,
      why: 'Instagram says a single post can include up to 20 photos and videos.',
      lesson: '2.5',
    },
  ],
  '03': [
    {
      q: 'In fan-out on write, what happens when Alice posts?',
      options: ['Nothing until a follower opens the app', 'The post ID is added to a candidate list for each follower', 'The photo is copied to every follower’s phone', 'The post is sent to Explore'],
      answer: 1,
      why: 'Fan-out on write does the work at posting time, so each follower’s list is ready when they open the app. Only the ID is copied.',
      lesson: '3.1',
    },
    {
      q: 'Why is pure fan-out on write a problem for an account with 100 million followers?',
      options: ['Big accounts can’t post photos', 'One post would mean 100 million list updates, mostly for people who won’t look soon', 'Followers would see the post twice', 'Ranking would stop working'],
      answer: 1,
      why: 'That is the celebrity problem. The usual fix is a hybrid: push for ordinary accounts, pull for the few huge ones.',
      lesson: '3.1',
    },
    {
      q: 'Which is one of the five actions Instagram says it predicts most closely for Feed?',
      options: ['How long you keep the app open today', 'How likely you are to tap the poster’s profile photo', 'Whether you will buy something', 'How many followers you will gain'],
      answer: 1,
      why: 'Instagram lists: spending a few seconds on a post, commenting, liking, sharing, and tapping the profile photo.',
      lesson: '3.2',
    },
    {
      q: 'What does the Following view show?',
      options: ['Ranked posts and suggestions', 'Posts from accounts you follow from the last 30 days, newest first', 'Only your Favorites', 'Posts your friends liked'],
      answer: 1,
      why: 'Instagram says Following shows the last 30 days of posts from accounts you follow, in chronological order.',
      lesson: '3.3',
    },
    {
      q: 'In the Explore funnel Meta described in 2023, what does the second-stage ranker work on?',
      options: ['Every post on Instagram', 'Only posts from accounts you follow', 'The best 100 candidates from the first stage', 'One post at a time, chosen at random'],
      answer: 2,
      why: 'Retrieval narrows billions to hundreds per source, a light model scores thousands, and a heavier model scores the best 100 before final reranking.',
      lesson: '3.5',
    },
  ],
}
