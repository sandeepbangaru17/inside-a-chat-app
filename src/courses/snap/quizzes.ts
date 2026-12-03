import type { Question } from '../kit'

/** Practice quizzes: five questions per module (plan §7). Modules are added as their lessons are built. */
export const quizzes: Record<string, Question[]> = {
  '01': [
    {
      q: 'Bob opens Alice’s snap. What happens to the copy on Snap’s servers?',
      options: ['It is kept for a year', 'It is deleted by default, within 24 hours of being opened by everyone', 'It moves to Bob’s Memories', 'It is kept until Alice deletes her account'],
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
  '02': [
    {
      q: 'Alice sends Bob a snap. What travels through Snap’s servers to tell Bob about it?',
      options: ['The full photo, every time', 'A small message pointing to the photo, which was uploaded to media storage', 'Nothing: phones send snaps directly', 'A link to Alice’s camera roll'],
      answer: 1,
      why: 'Heavy media is uploaded to storage first; a small message carrying who, to whom and a pointer goes through the servers. Bob’s phone follows the pointer to fetch the photo.',
      lesson: '2.1',
    },
    {
      q: 'Bob never opens Alice’s snap. What happens to it on Snap’s servers?',
      options: ['It is kept forever', 'It is deleted after 24 hours', 'It is deleted after 31 days', 'It moves to Alice’s Memories'],
      answer: 2,
      why: 'Snap says its servers are designed to delete unopened snaps after 31 days.',
      lesson: '2.3',
    },
    {
      q: 'When can Bob replay a snap?',
      options: ['Any time within 24 hours', 'Only right after viewing it, before leaving the Chat screen', 'Never', 'Only if Alice allows it in settings'],
      answer: 1,
      why: 'A replay is only possible straight after viewing; once Bob leaves the Chat screen the chance is gone. Alice sees a replay icon.',
      lesson: '2.2',
    },
    {
      q: 'Bob films Alice’s snap with a second phone. What does Alice see?',
      options: ['A screenshot notice', 'A replay icon', 'Nothing: Bob’s app can’t detect another camera', 'The snap is deleted from the second phone'],
      answer: 2,
      why: 'The app can only report what it can observe on its own phone. Snap itself says people can always capture content, for example with a second camera.',
      lesson: '2.4',
    },
    {
      q: 'Why is a streak counter kept on Snap’s servers rather than on each phone?',
      options: ['Phones don’t have enough storage', 'The servers see every snap go by, and one shared counter means both phones show the same number', 'So it can be deleted after viewing', 'Because streaks are end-to-end encrypted'],
      answer: 1,
      why: 'Every snap passes through the servers, so they can count days in a row for each pair. Two separate counts on two phones could drift apart.',
      lesson: '2.5',
    },
  ],
  '03': [
    {
      q: 'What is the default delete setting for a one-to-one chat?',
      options: ['After viewing', '24 hours after viewing', '7 days after viewing', 'Never'],
      answer: 1,
      why: 'By default chats are deleted 24 hours after everyone in the conversation has viewed them (or 31 days after sending if not everyone views them).',
      lesson: '3.1',
    },
    {
      q: 'Bob saves a message in his chat with Alice. Who can tell?',
      options: ['Nobody', 'Only Bob', 'Everyone in the chat: saved messages are marked for all', 'Only Snap'],
      answer: 2,
      why: 'Saving is visible: the message is marked as saved for everyone in the chat, and it stays while it is saved.',
      lesson: '3.2',
    },
    {
      q: 'Alice deletes a chat Bob already saved. What happens?',
      options: ['Nothing: saved messages can’t be deleted', 'It is removed, and Bob can see that a message was deleted', 'It is removed silently', 'It moves to Bob’s Memories'],
      answer: 1,
      why: 'You can always delete a message you sent, even one someone saved. Your friends can see that a message was deleted.',
      lesson: '3.3',
    },
    {
      q: 'Carol leaves a group chat. What happens to the messages she sent there?',
      options: ['They stay for everyone', 'They are cleared from the group, even ones someone saved', 'They become anonymous', 'They move to her Memories'],
      answer: 1,
      why: 'Snap says the snaps and chats you sent are cleared from a group when you leave, even if someone saved them in the chat.',
      lesson: '3.4',
    },
    {
      q: 'In a call, what goes through Snap’s servers when the phones can reach each other directly?',
      options: ['All the audio and video', 'The setup messages (signalling) that ring the other phone and help the phones find each other', 'Nothing at all', 'A recording of the call'],
      answer: 1,
      why: 'Signalling goes through the servers. The audio and video then take the shortest path: phone to phone if possible, through a relay if not.',
      lesson: '3.5',
    },
  ],
}
