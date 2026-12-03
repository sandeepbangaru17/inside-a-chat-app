import type { SourcesData } from '../kit'

/**
 * Official sources for the disappearing-photo course (plan §10). The fact check
 * (phase S7) fills in `checks` and sets `verifiedOn`; until then the Sources page
 * lists these and says the facts haven't been checked yet.
 */
export const sourcesData: SourcesData = {
  verifiedOn: null,
  checks: [],
  sources: [
    { id: 'privacy', title: 'Privacy Policy', publisher: 'Snap', url: 'https://values.snap.com/privacy/privacy-policy' },
    { id: 'pbp', title: 'Privacy by Product: Snaps & Chats', publisher: 'Snap', url: 'https://values.snap.com/privacy/privacy-by-product' },
    { id: 'pbp-stories', title: 'Privacy by Product: Stories', publisher: 'Snap', url: 'https://values.snap.com/privacy/privacy-by-product/stories' },
    { id: 'pbp-map', title: 'Privacy by Product: Snap Map', publisher: 'Snap', url: 'https://values.snap.com/privacy/privacy-by-product/snap-map' },
    { id: 'principles', title: 'Privacy Principles', publisher: 'Snap', url: 'https://values.snap.com/privacy/privacy-principles' },
    { id: 'safety', title: 'Safety enforcement and law-enforcement information', publisher: 'Snap', url: 'https://values.snap.com/safety/safety-enforcement' },
    { id: 'news-chats', title: 'New chat deletion options (Mar 2024)', publisher: 'Snap Newsroom', url: 'https://newsroom.snap.com/infinite-retention-mode' },
    { id: 'news-memories', title: 'Introducing Memories Storage Plans (Sept 2025)', publisher: 'Snap Newsroom', url: 'https://newsroom.snap.com/snap-memory-storage' },
    { id: 'support', title: 'Snapchat Support', publisher: 'Snap', url: 'https://help.snapchat.com' },
    { id: 'sup-delete', title: 'When does Snapchat delete Snaps and Chats?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012334940948-When-does-Snapchat-delete-Snaps-and-Chats' },
    { id: 'sup-group-delete', title: 'When are Group Chat messages deleted?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012380245780-When-are-Group-Chat-messages-deleted-on-Snapchat' },
    { id: 'sup-save', title: 'How do I save or delete Chat messages?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012392635156-How-do-I-save-or-delete-Snapchat-Chat-messages' },
    { id: 'sup-delete-snap', title: 'How can I delete a Snap from a Story or Chat?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012277460372-How-can-I-delete-a-Snap-from-a-Story-or-Chat' },
    { id: 'sup-icons', title: 'What do the icons on the Chat screen mean?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-gb/articles/7012315702548-What-do-the-icons-on-the-Chat-screen-mean' },
    { id: 'sup-replay', title: 'How to replay a Snap', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012353175956-How-to-Replay-a-Snap' },
    { id: 'sup-streaks', title: 'How do Streaks work and when do they expire?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012394193684-How-do-Streaks-work-and-when-do-they-expire' },
    { id: 'sup-restore', title: 'I lost my Streak. How do I restore it?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012318024852-I-lost-my-Streak-How-do-I-restore-it' },
    { id: 'sup-group', title: 'How do I create or join a Group Chat?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012348774804-How-do-I-create-or-join-a-Group-Chat-on-Snapchat' },
    { id: 'sup-leave', title: 'How do I leave a Group Chat?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012338682004-How-do-I-leave-a-Group-Chat-on-Snapchat' },
    { id: 'sup-video', title: 'How to start a Video Chat', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012304163988-How-to-Start-a-Video-Chat-on-Snapchat' },
    { id: 'sup-voice', title: 'How to make a Voice Call', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012378465172-How-to-Make-a-Voice-Call-on-Snapchat' },
    { id: 'eng-mesh', title: 'From Monolith to Multicloud Micro-Services: Inside Snap’s Service Mesh', publisher: 'Snap Engineering', url: 'https://eng.snap.com/monolith-to-multicloud-microservices-snap-service-mesh' },
    { id: 'investor', title: 'Q1 2026 financial results', publisher: 'Snap Investor Relations', url: 'https://investor.snap.com/news/news-details/2026/Snap-Inc--Announces-First-Quarter-2026-Financial-Results/' },
  ],
}
