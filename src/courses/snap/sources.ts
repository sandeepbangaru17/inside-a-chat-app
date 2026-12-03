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
    { id: 'sup-mei', title: 'How does My Eyes Only work?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012317537556-How-does-My-Eyes-Only-work' },
    { id: 'sup-saved-snap', title: 'When I save a Snap in Chat, where is it stored?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012354501524-When-I-save-a-Snap-in-Chat-where-is-it-stored' },
    { id: 'sup-cache', title: 'How do I clear my cache?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012334202516-How-do-I-clear-my-cache-on-Snapchat' },
    { id: 'sup-datasaver', title: 'How do I use Data Saver mode?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012345590548-How-do-I-use-Snapchat-in-Data-Saver-mode' },
    { id: 'sup-backup', title: 'How do I make sure my Memories are backed up?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012349351316-How-do-I-make-sure-my-Memories-are-backed-up' },
    { id: 'sup-story-public', title: 'Posting to My Story · Public vs My Story · Friends', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012338216468-What-s-the-difference-between-posting-to-My-Story-Public-and-My-Story-Friends' },
    { id: 'sup-private-story', title: 'How do Private Stories work?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012308988820-How-do-Private-Stories-on-Snapchat-work' },
    { id: 'sup-story-views', title: 'How can I see who viewed My Story?', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/7012288411796-How-can-I-see-who-viewed-My-Story-on-Snapchat' },
    { id: 'sup-rank', title: 'How we rank content on Spotlight', publisher: 'Snapchat Support', url: 'https://help.snapchat.com/hc/en-us/articles/8961653169940-How-We-Rank-Content-on-Spotlight' },
    { id: 'moderation', title: 'Moderation (Community Guidelines)', publisher: 'Snap', url: 'https://values.snap.com/privacy/transparency/community-guidelines/moderation' },
    { id: 'rec-guidelines', title: 'Content Guidelines for Recommendation Eligibility', publisher: 'Snap', url: 'https://values.snap.com/policy/content-guidelines-recommendation-eligibility' },
    { id: 'news-discover', title: 'Introducing Discover', publisher: 'Snap Newsroom', url: 'https://newsroom.snap.com/introducing-discover' },
    { id: 'eng-quic', title: 'QUIC at Snap', publisher: 'Snap Engineering', url: 'https://eng.snap.com/quic-at-snap' },
    { id: 'gcp-keydb', title: 'Snap deploys KeyDB on Google Cloud', publisher: 'Google Cloud blog', url: 'https://cloud.google.com/blog/products/application-modernization/snap-deploys-keydb-on-google-cloud-to-reduce-cross-cloud-latency' },
    { id: 'aws-case', title: 'Snap case study', publisher: 'AWS', url: 'https://aws.amazon.com/solutions/case-studies/snap-case-study/' },
    { id: 'investor', title: 'Q1 2026 financial results', publisher: 'Snap Investor Relations', url: 'https://investor.snap.com/news/news-details/2026/Snap-Inc--Announces-First-Quarter-2026-Financial-Results/' },
  ],
}
