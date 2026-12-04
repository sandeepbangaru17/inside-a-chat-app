# Inside a Photo App — An Interactive Instagram System Design Course

> A step-through, animated course on how Instagram works under the hood: what happens to a photo from the moment you post it, how one post reaches millions of feeds, how the feed is ranked, where Stories, Reels and messages live, and what deleting really does.
> Same engine and layout as the other courses, themed in **pink**. Lives at `#/photo`, content in `src/courses/photo/`.

Status: **built**. All phases (P1–P7) are live. Facts were checked against Meta's own pages on 2026-12-04; the results are on the course's Sources page. Where this plan's research differs from the checked lessons, the lessons are right.

---

## Table of contents

1. [Product overview](#1-product-overview)
2. [Accuracy rules and key facts](#2-accuracy-rules-and-key-facts)
3. [Design (pink theme)](#3-design-pink-theme)
4. [Diagram cast](#4-diagram-cast)
5. [Curriculum: all modules and lessons](#5-curriculum-all-modules-and-lessons)
6. ["What if?" playground](#6-what-if-playground)
7. [Practice quizzes](#7-practice-quizzes)
8. [Cheatsheets](#8-cheatsheets)
9. [Build plan](#9-build-plan)
10. [Sources](#10-sources)

---

## 1. Product overview

| Item | Value |
|---|---|
| Course name | **Inside a Photo App — How Instagram Works** |
| Audience | Students, interview candidates, parents, curious users |
| Lessons | 10 modules, 34 lessons, 5–12 steps each |
| Same as the other courses | Step panel, badges, timeline, ← → keys, search, practice, cheatsheets, sources page, progress per course, What if? playground |
| New for this course | Feed fan-out and ranking lessons, an image-and-video pipeline, a "Who can see my post?" playground |

**Learning promise:** after the course you can answer, for any post, Story, Reel or message: *"Who can see it, where are the copies, how did it reach them, and what would make it go away?"*

**The big idea the whole course builds on:** a photo app is a **write-once, read-millions** system. A post is stored once, copied into several sizes, cached near viewers all over the world, and pointed to from many feeds. That design makes it fast, and it is also why deleting is a process, not a single click.

**Branding rule:** generic pink look and our own camera mark. No Instagram logo, gradient or UI copy. The real app is named only descriptively ("modelled on Instagram"). Independent explainer with a not-affiliated note on every page.

---

## 2. Accuracy rules and key facts

Meta publishes a lot: the Instagram Help Center, the Privacy Center and Privacy Policy, "how ranking works" explainers, the Transparency Center, law-enforcement information, and engineering posts (Instagram Engineering, Meta Engineering). Many engineering posts are years old, so the course says *when* something was described and badges it 🟡 rather than presenting it as today's design.

| Badge | Meaning | Example |
|---|---|---|
| 🟢 **Documented** | Stated by Meta/Instagram (Help Center, Privacy Center, policy, official posts) | Stories disappear after 24 hours |
| 🟡 **Widely reported** | Engineering blog posts and talks, possibly dated | Instagram's 2012 post on sharded IDs |
| ⚪ **Model** | A simplification to teach the idea | "Feed service" box, "media store" box |

Rules carried over from the other courses: no claim beyond official sources; no prices; encryption described only as Meta states it, for the exact chats it covers; ≤ 120 words per step.

### Key facts the course relies on

Researched 2026-12-04 on Meta's own pages. Help Center articles are cited at help.instagram.com/<id> (Meta's mirror at facebook.com/help/instagram/<id> was used to read them).

| Fact | Badge | Source |
|---|---|---|
| Instagram has **3 billion monthly** users (Q3 2025) and **2 billion daily** users (Q2 2026). | 🟢 | Meta earnings calls |
| A post holds **up to 20** photos and videos. | 🟢 | Help Center |
| Photos are kept **up to 1,080 px wide**; narrower than 320 px is enlarged; ratios between 1.91:1 and 3:4 keep their resolution, others are cropped. | 🟢 | Help Center |
| Automatic alt text uses object recognition; you can replace it before or after posting. Captions can be edited after posting. | 🟢 | Help Center |
| **Archive** hides posts so only you can see them. **Recently Deleted** keeps deleted items **30 days** (Stories not in your archive: up to 24 hours), then removes them; you can restore before that. | 🟢 | Help Center; 2021 launch post |
| Each surface (Feed, Stories, Explore, Reels) has its own ranking, using "thousands of signals": your activity, the post, the poster, and your history with them. | 🟢 | "Instagram Ranking Explained" (May 2023, newest official version found) |
| **Following** shows posts from accounts you follow from the past 30 days in time order; **Favorites** puts chosen accounts higher. | 🟢 | Ranking Explained |
| Stories **disappear after 24 hours** unless added to Highlights; the poster can see who viewed; Close Friends members aren't notified when added or removed. | 🟢 | Help Center |
| Archived Stories that were shared publicly are used to improve AI at Meta unless deleted or the account goes private. | 🟢 | Help Center (recent) |
| **Reels** can be up to 20 minutes; Reels over 3 minutes aren't recommended to new audiences. | 🟢 | Help Center; creators FAQ |
| Public accounts' reels, videos and photos can be remixed unless you turn it off. | 🟢 | Help Center |
| You can hide like counts; turn comments off per post; Hidden Words hides unwanted comments by default, and the sender isn't told. | 🟢 | Help Center |
| Private accounts: only approved followers see posts. **Under-18s are private by default**; business profiles can't be private. | 🟢 | Help Center |
| **Teen Accounts** (Sept 2024): private by default, strictest messaging and content settings, sleep mode 10 PM–7 AM, parent permission under 16; 13+ content settings rolling out from the US, UK, Australia and Canada; AI age estimation expanding (Nov 2026). | 🟢 | Meta newsroom |
| **End-to-end encryption for Instagram DMs is no longer supported as of 8 May 2026.** It was only ever an opt-in test. | 🟢 | Help Center; 2022 newsroom post |
| **Edit** a message within 15 minutes, up to 5 times ("Edited" label). **Unsend** removes it from the chat, but people may already have seen it. | 🟢 | Help Center |
| Read receipts can be turned off for all chats or one chat. Activity status is shared with people you follow and message; turning it off hides others' too. | 🟢 | Help Center |
| **Vanish mode**: content disappears when someone leaves the chat; screenshot notice if detected; 1:1 only; may be unavailable in Europe and Japan. **Disappearing messages**: a separate timed option. Screenshots of disappearing photos and videos are now blocked. | 🟢 | Help Center |
| Message requests from people you don't follow wait in a requests folder; groups hold **up to 250** people. | 🟢 | Help Center |
| **Block**: not notified; messages not delivered, even after unblocking; their likes and comments removed. **Restrict**: they can't see when you're online or have read their messages. | 🟢 | Help Center |
| **Download your information**: from Accounts Centre; the link can take up to 30 days and lasts four days. | 🟢 | Help Center |
| **Delete account**: permanently deleted after 30 days (varies by region), up to 90 days to complete; copies may remain in backups; some data kept for legal reasons. Deactivating hides everything until you log back in. | 🟢 | Help Center |
| Meta AI interactions personalise content and ads from 16 Dec 2025 (sensitive topics excluded). Whether DM content is used for ads: **no official statement found**, so the course doesn't claim either way. | 🟢 / ⚪ | Privacy Policy; Meta newsroom |
| Law enforcement: subscriber records by subpoena, non-content records by 2703(d) order, contents by search warrant; preservation for 90 days. | 🟢 | Meta law-enforcement guidelines |
| Two kinds of video encoding (“minimum functionality” and “advanced”); AV1 for Reels; Explore narrowed 500 → 150 → 50 → 25 candidates (2019). | 🟡 | Meta Engineering; Meta AI blog |
| Early stack: Django, PostgreSQL shards with 64-bit IDs (time + shard + sequence), Cassandra, a move into Facebook data centers starting April 2013; Direct uses MQTT. | 🟡 dated | Instagram Engineering (2012–2019); Meta Engineering (2022) |

**Not found on official pages (lessons use ⚪ Model or leave it out):** how today's feed fan-out works; which storage system holds Instagram media; that the photo itself can't be changed after posting; a 48-hour viewer-list window; who sees Notes; whether post or Story screenshots notify the poster; the current hashtag limit (one help page says 5, another 30).

---

## 3. Design (pink theme)

Already in `styles/theme.css` (`[data-course="photo"]`), checked for contrast in light and dark modes.

- Pink as a **fill** with dark text for buttons, current step and selected toggles; links and small text in a darker pink that passes 4.5:1.
- Packets: post/media in purple, requests in pink, receipts in blue, control (like, follow, block) in orange, deletion in red.

---

## 4. Diagram cast

| Actor | Drawing | Role |
|---|---|---|
| Alice's phone, Bob's phone, Carol's phone | phone | Camera, editor, feed cache |
| Instagram servers | server | API: posts, follows, likes, comments (⚪ one box for many services) |
| Media store | blob | The original photo and its resized copies (⚪) |
| Resizer / encoder | server + image glyph | Makes the sizes and video renditions |
| CDN edge | cloud | Serves images and video near the viewer |
| Social graph | database + user glyph | Who follows whom, blocks, Close Friends |
| Post metadata | database | Captions, IDs, likes and comment counts |
| Feed store | queue | Each follower's list of candidate posts (fan-out) |
| Ranking | server + sparkle glyph | Orders the feed, Explore and Reels |
| Story store | database + clock glyph | Stories with a 24-hour timer |
| Direct | server + chat glyph | Message delivery, seen receipts |
| Push service | push | Notifications |
| Archive / Recently Deleted | vault | Hidden-but-kept and about-to-be-deleted content |
| Outside the app | dashed box | Screenshots, downloads, reposts elsewhere |

**New engine work:** a **heart** glyph for likes. Everything else exists.

---

## 5. Curriculum: all modules and lessons

Badges here are the plan; each fact is confirmed (or downgraded) in the research pass and again in the final check.

### Module 01 — Foundations
- **1.1 The Big Picture (7 steps):** write once, read millions; the cast; posts, Stories, Reels, messages; public vs private; recap.
- **1.2 Signing Up and Following (7 steps):** account, follow vs follow request, the social graph, suggested accounts, recap.
- **1.3 Opening the App (6 steps):** the feed request, what comes from the cache, what comes from the CDN, prefetching.

### Module 02 — Posting a Photo
- **2.1 From Camera to Server (8 steps):** edit and filters on the phone, upload, the post ID, metadata row; kept up to 1,080 px wide.
- **2.2 Many Sizes, One Photo (6 steps):** resizing, formats, storage, why sizes matter. 🟡
- **2.3 Captions, Tags and Alt Text (6 steps):** what is stored with a post; automatic and custom alt text.
- **2.4 Edit, Archive, Delete (7 steps):** caption and alt-text edits, Archive (hidden, kept), Recently Deleted (30 days), CDN copies and screenshots.
- **2.5 Carousels and Video Posts (5 steps):** up to 20 items in one post; two video encodings per upload (🟡).

### Module 03 — The Feed
- **3.1 Fan-out (8 steps):** push vs pull, the celebrity problem, hybrid. ⚪/🟡
- **3.2 How the Feed Is Ranked (7 steps):** candidate posts, signals Meta lists, predictions. 🟢 from Meta's ranking explainers
- **3.3 Following and Favorites (5 steps):** the 30-day chronological feed and Favorites.
- **3.4 Likes and Comments (6 steps):** counters at scale, hiding like counts, comment controls, Hidden Words.
- **3.5 Explore and Suggested Posts (6 steps):** recommendations from accounts you don't follow.

### Module 04 — Stories
- **4.1 Posting a Story (6 steps):** 24 hours, Story archive, and public archived Stories used for AI.
- **4.2 Who Sees Your Story (6 steps):** Close Friends, hiding from people, private accounts.
- **4.3 Viewers, Replies and Highlights (6 steps):** viewer list, replies go to messages, Highlights keep Stories.

### Module 05 — Reels and Video
- **5.1 Posting a Reel (6 steps):** up to 20 minutes, 3 minutes for recommendations, remix.
- **5.2 Serving Video (6 steps):** renditions, adaptive bitrate, the CDN. 🟡
- **5.3 Recommending Reels (5 steps):** signals Meta lists for Reels.

### Module 06 — Direct Messages
- **6.1 Sending a Message (7 steps):** requests vs chats, delivery, push.
- **6.2 Seen and Typing (5 steps):** real-time updates over MQTT (🟡), read receipts per chat, activity status. 🟢
- **6.3 Unsend and Edit (5 steps):** 15-minute, five-edit limit; unsend can't undo what was seen. 🟢
- **6.4 Vanish Mode and Disappearing Messages (6 steps):** vanish mode, timed disappearing messages, view-once media with screenshots blocked.
- **6.5 Encryption, Then and Now (6 steps):** the opt-in test, the end of E2EE on 8 May 2026, and what that means: the servers can read messages, and legal requests can reach them. 🟢

### Module 07 — Where Data Lives
- **7.1 The Data Map (8 steps):** every kind of content, where it lives and for how long.
- **7.2 Inside the Servers (8 steps):** web app, sharded database, IDs, caches, the social graph. 🟡 dated posts

### Module 08 — Privacy and Safety
- **8.1 Public, Private and Who Can Interact (6 steps):** defaults, follow requests, mentions and tags.
- **8.2 Block, Restrict, Hidden Words (6 steps):** what each person sees and isn't told.
- **8.3 Teen Accounts (6 steps):** defaults, 13+ content, sleep mode, supervision, age estimation.

### Module 09 — Your Data
- **9.1 What Meta Uses (6 steps):** ads and personalisation, Meta AI chats, AI training; no claim about DMs and ads.
- **9.2 Download Your Information (5 steps):** up to 30 days for the link, four days to download.
- **9.3 Deactivate or Delete (6 steps):** 30 days to cancel (varies by region), up to 90 to finish, backups, legal holds.

### Module 10 — Scale and the Whole System
- **10.1 Numbers that Matter (6 steps):** 3 B monthly / 2 B daily users; napkin math for photos and bytes (⚪, no official per-day photo count).
- **10.2 Design Instagram in an Interview (12 steps, model):** requirements, API, upload path, fan-out, ranking, CDN, Stories, deletion, recap.

---

## 6. "What if?" playground

**Who can see my post?** Change one thing and see who can see it, where the copies are, and what happens over time.

| Control | Options |
|---|---|
| Alice posts | Photo post / Story / Story to Close Friends / Reel / Message |
| Her account | Public / Private |
| Viewer | A follower / a non-follower / someone she blocked |
| Then Alice | Nothing / archives it / deletes it / edits the caption |
| Viewer also | Nothing / screenshots it / shares it in a message |
| Time | 1 minute / 1 hour / 25 hours / 10 days / 31 days |

Output: who can see it, a "where copies exist" table (her phone, servers, CDN, Archive, Recently Deleted, viewer's phone, outside the app), and a "What happened" story.

---

## 7. Practice quizzes

Five questions per module, shuffled, each with an explanation and a lesson link.

## 8. Cheatsheets

- **The data map** (from 7.1)
- **Time limits** (Stories, Recently Deleted, vanish mode, account deletion), each with a last-verified date
- **Who sees what** (public, private, Close Friends, blocked, restricted)
- **Every way to delete** (archive, delete, unsend, vanish, deactivate, delete account)

---

## 9. Build plan

Each design or feature is its own commit, pushed as we go.

| Phase | Scope | Output |
|---|---|---|
| P1 | Heart glyph, course wiring (`src/courses/photo/`, picker shows it as available), Module 01 | 3 lessons |
| P2 | Modules 02 and 03 (Posting, the Feed) | 10 lessons, the core |
| P3 | Modules 04 and 05 (Stories, Reels and video) | 6 lessons |
| P4 | Modules 06 and 07 (Direct, data map, servers) | 7 lessons |
| P5 | Modules 08 to 10 (Privacy, your data, scale) | 8 lessons |
| P6 | What if? playground, cheatsheets, search suggestions | |
| P7 | Final fact re-check, Sources page checks, last-verified dates | Release |

**Definition of done for every lesson:** all steps animate forwards and back, every step has a badge, ≤ 120 words per step, works on a phone, reduced motion tested, no *verify* left open.

---

## 10. Sources

Official (🟢):
- Instagram Help Center — https://help.instagram.com (articles cited by ID in each lesson's sources)
- Instagram Privacy Center and Privacy Policy (effective 23 July 2026) — https://privacycenter.instagram.com/policy
- Instagram Ranking Explained (May 2023) — https://about.instagram.com/blog/announcements/instagram-ranking-explained
- Introducing Teen Accounts (Sept 2024) — https://about.fb.com/news/2024/09/instagram-teen-accounts/
- Teen Accounts 13+ content settings (Oct 2025; rollout began in the US, UK, Australia and Canada) — https://about.fb.com/news/2025/10/instagram-teen-accounts-13-movie-ratings/
- Expanding Teen Account protections (Nov 2026) — https://about.fb.com/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/
- Recommendations and AI at Meta (Oct 2025) — https://about.fb.com/news/2025/10/improving-your-recommendations-apps-ai-meta/
- Meta law-enforcement guidelines — https://www.meta.com/safety/communities/law/guidelines/
- Meta earnings calls (Q3 2025, Q2 2026) — https://investor.atmeta.com

Engineering (🟡, dated where old):
- Instagram video processing and encoding (2022) — https://engineering.fb.com/2022/11/04/video-engineering/instagram-video-processing-encoding-reduction/
- AV1 for Reels (2023) — https://engineering.fb.com/2023/02/21/video-engineering/av1-codec-facebook-instagram-reels/
- Instagram's Explore recommender system (2019) — https://ai.meta.com/blog/powered-by-ai-instagrams-explore-recommender-system/
- Scaling Instagram Explore (2023) — https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/
- Cinder and Django at Instagram (2022) — https://engineering.fb.com/2022/05/02/open-source/cinder-jits-instagram/
- Instagram messaging on desktop, MQTT (2022) — https://engineering.fb.com/2022/07/26/web/launching-instagram-messaging-on-desktop/
- Sharding and IDs at Instagram (2012) — https://instagram-engineering.com/sharding-ids-at-instagram-1cf5a71e5a5c
- Migrating from AWS to Facebook data centers (2014) — https://instagram-engineering.com/migrating-from-aws-to-fb-86b16f6766e2

*Independent educational project. Not affiliated with or endorsed by Instagram or Meta.*
