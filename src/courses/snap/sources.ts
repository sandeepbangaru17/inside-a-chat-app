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
    { id: 'eng-mesh', title: 'From Monolith to Multicloud Micro-Services: Inside Snap’s Service Mesh', publisher: 'Snap Engineering', url: 'https://eng.snap.com/monolith-to-multicloud-microservices-snap-service-mesh' },
    { id: 'investor', title: 'Q1 2026 financial results', publisher: 'Snap Investor Relations', url: 'https://investor.snap.com/news/news-details/2026/Snap-Inc--Announces-First-Quarter-2026-Financial-Results/' },
  ],
}
