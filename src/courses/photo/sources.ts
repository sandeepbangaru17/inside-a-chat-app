import type { SourcesData } from '../kit'

/**
 * Official sources for the photo course (plan §10). The final fact check
 * (phase P7) fills in `checks` and sets `verifiedOn`; until then the Sources page
 * lists these and says the facts haven't been checked yet.
 */
export const sourcesData: SourcesData = {
  verifiedOn: null,
  checks: [],
  sources: [
    { id: 'privacy', title: 'Instagram Privacy Policy', publisher: 'Meta', url: 'https://privacycenter.instagram.com/policy' },
    { id: 'ranking', title: 'Instagram Ranking Explained (May 2023)', publisher: 'Instagram', url: 'https://about.instagram.com/blog/announcements/instagram-ranking-explained' },
    { id: 'help-size', title: 'Photo resolution and aspect ratios', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/1631821640426723' },
    { id: 'help-carousel', title: 'Sharing several photos and videos in one post', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/269314186824048' },
    { id: 'help-alt', title: 'Alt text on photos', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/503708446705527' },
    { id: 'help-caption', title: 'Editing a caption', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/1490745927855762' },
    { id: 'help-deleted', title: 'Recently Deleted', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/711062676142607' },
    { id: 'help-stories', title: 'Stories', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/1662869217365427' },
    { id: 'help-close-friends', title: 'Close Friends', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/476003390920140' },
    { id: 'help-reels', title: 'Reels length and recommendations', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/225190788256708' },
    { id: 'help-private', title: 'Public and private accounts', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/517073653436611' },
    { id: 'help-e2ee', title: 'End-to-end encrypted messaging on Instagram', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/491565145294150' },
    { id: 'help-edit-msg', title: 'Editing a message', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/2619186038229847' },
    { id: 'help-unsend', title: 'Unsending a message', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/491370017690934' },
    { id: 'help-vanish', title: 'Vanish mode', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/888592124998543' },
    { id: 'help-block', title: 'Blocking people', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/447613741984126' },
    { id: 'help-restrict', title: 'Restricting people', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/2638385956221960' },
    { id: 'help-export', title: 'Download your information', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/181231772500920' },
    { id: 'help-delete', title: 'Deleting your account', publisher: 'Instagram Help Center', url: 'https://help.instagram.com/139886812848894' },
    { id: 'teen-accounts', title: 'Introducing Teen Accounts (Sept 2024)', publisher: 'Meta Newsroom', url: 'https://about.fb.com/news/2024/09/instagram-teen-accounts/' },
    { id: 'teen-13', title: 'Teen Accounts and 13+ content settings (Oct 2025)', publisher: 'Meta Newsroom', url: 'https://about.fb.com/news/2025/10/instagram-teen-accounts-13-movie-ratings/' },
    { id: 'teen-age', title: 'Expanding Teen Account protections (Nov 2026)', publisher: 'Meta Newsroom', url: 'https://about.fb.com/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/' },
    { id: 'ai-recs', title: 'Improving your recommendations with AI (Oct 2025)', publisher: 'Meta Newsroom', url: 'https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/' },
    { id: 'law', title: 'Information for law enforcement', publisher: 'Meta', url: 'https://www.meta.com/safety/communities/law/guidelines/' },
    { id: 'earnings-q3-2025', title: 'Q3 2025 earnings call', publisher: 'Meta Investor Relations', url: 'https://s21.q4cdn.com/399680738/files/doc_financials/2025/q3/META-Q3-2025-Earnings-Call-Transcript.pdf' },
    { id: 'earnings-q2-2026', title: 'Q2 2026 earnings call', publisher: 'Meta Investor Relations', url: 'https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/META-Q2-2026-Earnings-Call-Transcript.pdf' },
    { id: 'eng-infra', title: 'Meta’s infrastructure evolution (2025)', publisher: 'Meta Engineering', url: 'https://engineering.fb.com/2025/09/29/data-infrastructure/metas-infrastructure-evolution-and-the-advent-of-ai/' },
    { id: 'eng-photo-cache', title: 'An analysis of Facebook photo caching (2014)', publisher: 'Meta Engineering', url: 'https://engineering.fb.com/2014/02/27/web/an-analysis-of-facebook-photo-caching-2/' },
    { id: 'eng-video', title: 'Instagram video processing and encoding (2022)', publisher: 'Meta Engineering', url: 'https://engineering.fb.com/2022/11/04/video-engineering/instagram-video-processing-encoding-reduction/' },
    { id: 'eng-av1', title: 'AV1 for Reels (2023)', publisher: 'Meta Engineering', url: 'https://engineering.fb.com/2023/02/21/video-engineering/av1-codec-facebook-instagram-reels/' },
    { id: 'explore-2019', title: 'Instagram’s Explore recommender system (2019)', publisher: 'Meta AI', url: 'https://ai.meta.com/blog/powered-by-ai-instagrams-explore-recommender-system/' },
    { id: 'explore-2023', title: 'Scaling the Instagram Explore recommendations system (2023)', publisher: 'Meta Engineering', url: 'https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/' },
    { id: 'eng-cinder', title: 'Cinder and Django at Instagram (2022)', publisher: 'Meta Engineering', url: 'https://engineering.fb.com/2022/05/02/open-source/cinder-jits-instagram/' },
    { id: 'eng-mqtt', title: 'Launching Instagram messaging on desktop (2022)', publisher: 'Meta Engineering', url: 'https://engineering.fb.com/2022/07/26/web/launching-instagram-messaging-on-desktop/' },
    { id: 'eng-sharding', title: 'Sharding and IDs at Instagram (2012)', publisher: 'Instagram Engineering', url: 'https://instagram-engineering.com/sharding-ids-at-instagram-1cf5a71e5a5c' },
    { id: 'eng-migration', title: 'Migrating from AWS to Facebook data centers (2014)', publisher: 'Instagram Engineering', url: 'https://instagram-engineering.com/migrating-from-aws-to-fb-86b16f6766e2' },
  ],
}
