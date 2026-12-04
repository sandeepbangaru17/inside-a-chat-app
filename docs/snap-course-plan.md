# Inside a Disappearing-Photo App — An Interactive Snapchat System Design Course

> A step-through, animated course on how Snapchat works under the hood: where a snap goes, who keeps a copy, what "opened", "saved" and "deleted" really mean, and how one app serves hundreds of millions of people a day.
> Same engine and layout as the chat course, re-themed in **yellow**. Lives at `#/snap`, content in `src/courses/snap/`.

Status: **built and live** (phases S1–S7 done, 2026-12-03). All 32 lessons, the What if? playground, practice, cheatsheets and search are on the site. Every *verify* item was re-checked against Snap's own pages in S7; the results are on the course's Sources page. The lesson outlines below are the original plan; where a check changed a fact, the lesson text and the key-facts table are the reference.

---

## Table of contents

1. [Product overview](#1-product-overview)
2. [Accuracy rules and key facts](#2-accuracy-rules-and-key-facts)
3. [Design (yellow theme)](#3-design-yellow-theme)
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
| Course name | **Inside a Disappearing-Photo App — How Snapchat Works** |
| Audience | Students, interview candidates, parents, curious users |
| Lessons | 10 modules, 32 lessons, 5–10 steps each |
| Same as chat course | Step panel, badges, timeline, ← → keys, search, practice, cheatsheets, sources page, progress per course |
| New for this course | "Where does it go?" playground, a status-icon cheatsheet, Snap Map and Memories lessons |

**Learning promise:** after the course you can answer, for any snap, chat or story: *"Who has a copy right now, for how long, and what would make it disappear — or not?"*

**The big idea the whole course builds on:** Snapchat deletes **by default**, but "deleted" means *deleted from Snap's servers and the app*, not *gone from the world*. Saving, Memories, screenshots and other cameras all create copies the timer cannot reach.

**Branding rule:** generic yellow look and our own timer mark. No ghost logo, no copy of Snapchat's UI. Independent explainer with a not-affiliated note on every page.

---

## 2. Accuracy rules and key facts

Snap publishes much less than WhatsApp: there is **no public encryption whitepaper**. What Snap does publish: the Privacy Policy, the "Privacy by Product" pages, the Support site, the Law Enforcement guide on its Values site, Newsroom posts, the engineering blog and investor reports. So this course will carry more ⚪ **Model** badges than the chat course, and says so up front.

| Badge | Meaning | Example |
|---|---|---|
| 🟢 **Documented** | Stated by Snap (privacy policy, support, newsroom, law-enforcement guide, investor reports) | Stories are available for 24 hours |
| 🟡 **Widely reported** | Engineering blog/talks, cloud-vendor case studies, reputable reporting | Snap runs on both Google Cloud and AWS |
| ⚪ **Model** | A simplification to teach the idea | "Snap router" box, "media store" box |

### Key facts the course relies on

| Fact | Badge | Source | Note |
|---|---|---|---|
| Snaps and Chats are deleted **by default** from Snap's servers within 24 hours after all recipients have opened them, or after they expire. | 🟢 | Privacy Policy | Policy also says deletion timing can't be guaranteed. |
| Chats: delete **after viewing**, **24 hours after viewing** (the default), **7 days after viewing**, or **never**. Unviewed chats go after 31 days. | 🟢 | Support; Newsroom, Mar 2024 | Checked 2026-12-03: anyone in the chat can change it; an in-chat notice shows the change. |
| **Unopened** Snaps are deleted from servers after **31 days**. | 🟢 | Support: When does Snapchat delete Snaps and Chats | Checked 2026-12-03 (the draft said 30). |
| **Group Chat** messages are deleted by default 24 hours after everyone has viewed them. No separate limit for *unopened* group Snaps is published. | 🟢 | Support: When are Group Chat messages deleted | Checked 2026-12-03: the course doesn't claim a group-specific unopened timer. |
| **Saved** chats stay in the chat while saved. | 🟢 | Support | Checked 2026-12-03: may be removed over time if the two people stop being friends. Snaps saved in chat are stored on Snap's servers. |
| Most **Stories** are set to expire after **24 hours**, then deleted from servers, unless saved (Public Profile, auto-save to Memories, or saved in chat by you or a friend). | 🟢 | Support; Privacy by Product | Checked 2026-12-03 (S7): no official page gives a 30-day figure for public Stories, so the course doesn't state one. |
| **Spotlight** posts are stored until you delete them. | 🟢 | Privacy by Product | |
| **Memories** is Snap's cloud backup; Snap keeps it "as long as you need it" and erases deleted items as soon as possible. | 🟢 | Privacy Policy; Support | Checked 2026-12-03. |
| **My Eyes Only** content is encrypted and "cannot be decrypted by Snap"; resetting a forgotten passcode deletes the contents. | 🟢 | Law Enforcement guide; Support | Checked 2026-12-03: Snap doesn't say how the passcode is used for the encryption. |
| Memories storage: **5 GB free**; plans of 100 GB, 250 GB (Snapchat+) and 5 TB (Platinum); 12 months of temporary storage, then older Memories beyond 5 GB may be archived (not deleted), none before January 2027 and with notice in the app. | 🟢 | Newsroom, Sept 2025; Support | Checked 2026-12-03. Don't quote prices. |
| **Ghost Mode** hides you on the Map from friends; timers 3 h / 24 h / until turned off. Your location is still shared with Snap. Live Location friends still see you. | 🟢 | Support; Privacy by Product | Checked 2026-12-03: whether friends are notified isn't stated. With "Only while using", your spot expires after 24 hours. |
| **My AI** content is stored until you delete it and used to improve Snap's products; replies use only the last 24 hours. | 🟢 | Privacy by Product | Checked 2026-12-03. |
| **Contact Me** offers Friends, or Friends and Contacts; Everyone is no longer available except for creator and business accounts. | 🟢 | Support | Checked 2026-12-03. |
| **Family Center** shows a teen's friends, new friends, and who they talked to in the last 7 days, not message contents. | 🟢 | Family Center | Checked 2026-12-03. |
| Private snaps and chats aren't scanned to personalise recommendations or ads. No official page describes E2EE or TLS for snaps and chats. | 🟢 | Privacy by Product | Checked 2026-12-03: the course makes no encryption claim beyond My Eyes Only. |
| **Delete account**: deactivated 30 days (log in to reactivate), then permanently deleted over up to 30 more days (180 in India); some data retained for legal, security and business needs. | 🟢 | Support | Checked 2026-12-03. |
| **Scale**: DAU 495 M, MAU 977 M (Q3 2026); nearly 2 trillion snaps in 2025. | 🟢 | Investor Relations; Newsroom | Checked 2026-12-03. |
| Snap's backend moved from a monolith on Google App Engine to microservices on Kubernetes across **Google Cloud and AWS**, connected by an **Envoy** service mesh. | 🟡 | Snap engineering blog | |
| Snap uses managed databases across both clouds (DynamoDB; Spanner, Firestore, Bigtable). The mesh is configured with an internal tool called Switchboard. | 🟡 | Google Cloud blog; AWS case study; Snap engineering blog | Checked 2026-12-03. |
| **End-to-end encryption scope** | ⚪ resolved | — | Snap's current pages don't describe E2EE or TLS for snaps and chats. The course states only what Snap says (My Eyes Only can't be decrypted by Snap) and makes no other encryption claim (lesson 9.2). |

> Every time limit gets a "last verified" date on the Sources page, like the chat course.

---

## 3. Design (yellow theme)

Already built in step 1 (`[data-course="snap"]` in `styles/theme.css`):

- Bright yellow `#FFFC00` only as a **fill** with near-black text (buttons, current step, selected toggles). Never yellow text on a light background.
- Links and small text in dark gold (`#6f5d00`), which passes 4.5:1 contrast.
- Message packets: gold. Receipts: blue. Control (screenshot, save, delete signals): orange. Danger (deletion): red. Media: purple.
- Dark mode: near-black with warm yellow accents.

---

## 4. Diagram cast

Most actors reuse the existing engine drawings. New ones are marked **new**.

| Actor | Drawing | Role |
|---|---|---|
| Alice's phone, Bob's phone, Carol's phone | phone | Camera, local cache, chat list |
| Snap servers | server | Receives snaps and chats, routes them, tracks opened/expired (⚪ one box for many services) |
| Media store | blob | Holds the uploaded photo/video until it's opened or expires |
| Delivery queue | queue | Unopened snaps waiting for the recipient (up to 31 days) |
| Push service | push | Wakes Bob's phone |
| Friend graph | database | Who is friends with whom; who may send to whom |
| Story store | database + clock glyph | Stories with a 24-hour timer |
| CDN edge | cloud | Serves Stories and Spotlight video near the viewer |
| Memories | vault | Cloud backup of saved snaps |
| My Eyes Only | vault + lock glyph | Passcode-encrypted part of Memories |
| Snap Map | **new**: map tile + pin glyph | Location of friends who share |
| Lens CDN | cloud + **new** sparkle glyph | Delivers lenses that then run on the phone |
| Ranking & moderation | server + shield glyph | Spotlight/Discover ranking and review |
| "Outside the app" | **new**: dashed box | Screenshots, another phone's camera: copies the app can't delete |

**New engine work:** 2 glyphs (pin, sparkle) and one dashed "outside" box. Everything else exists.

---

## 5. Curriculum: all modules and lessons

### Module 01 — Foundations

#### 1.1 The Big Picture (7 steps)
1. A camera that sends: the app opens on the camera, not a chat list. 🟢
2. The cast: phones, Snap servers, media store, friend graph. ⚪
3. Two kinds of message: **Snaps** (photo/video) and **Chats** (text, voice notes). 🟢
4. The promise: delete by default, from the servers once opened. 🟢
5. Where things are kept for longer: Memories, Spotlight, saved chats, My AI. 🟢
6. What deleting can't reach: screenshots and other cameras. ⚪
7. Recap. *Key idea: ephemeral by default, permanent by choice.*

#### 1.2 Signing Up and Adding Friends (7 steps)
1. Create an account: username, birthday, phone or email. 🟢
2. Verification code. ⚪
3. The friend graph: adding someone is a request; both sides are friends once accepted. 🟢
4. Ways to add: username, Snapcode/QR, contacts, Quick Add suggestions. 🟢
5. Who can contact you: Friends, or Friends and Contacts; Everyone no longer offered to most accounts (stricter for teens). 🟢 checked
6. The graph is checked on every send. ⚪
7. Recap.

#### 1.3 Opening the Camera (6 steps)
1. Capture happens on the phone; nothing uploads yet. 🟢
2. Lenses: downloaded from a CDN, run on the phone's own processor. 🟡
3. Captions, stickers, drawing: layers on top of the photo. ⚪
4. Send to friends, post to a Story, or save to Memories: three different paths. 🟢
5. Discard: no copy anywhere. ⚪
6. Recap.

### Module 02 — Sending a Snap

#### 2.1 Sending a Snap (10 steps)
1. Alice taps send to Bob.
2. The phone uploads the photo to the media store. ⚪
3. A small message goes to Snap servers: "a snap for Bob, here is where the media is". ⚪
4. Friend check: can Alice send to Bob? ⚪
5. Push notification wakes Bob's phone. 🟢
6. Bob's phone downloads the snap. ⚪
7. Bob opens it; Alice sees **Opened**. 🟢
8. Snap servers record "opened by all recipients". ⚪
9. The server copy is deleted (within 24 hours of being opened). 🟢
10. Recap. Metric chips: *server copies*, *status*, *timer*.

#### 2.2 Sent, Delivered, Opened, Replayed (7 steps)
1. Status icons: filled arrow = sent, outline = opened. 🟡 checked: Snap's guide confirms grey, replay and screenshot icons; shapes are widely described
2. Colours: red = snap without sound, purple = snap with sound, blue = chat. 🟡 checked: widely described, not on Snap's guide
3. Delivered vs Opened: two receipts travelling back. ⚪
4. Replay: only before leaving the Chat screen; the sender is told; the paid plan has Replay Again. 🟢 checked
5. Receipts are tiny control messages. ⚪
6. Group snaps: a status per person. 🟢
7. Recap → links to the status-icon cheatsheet.

#### 2.3 When Bob Never Opens It (7 steps)
1. Bob's phone is off for a week.
2. The snap waits on the server. 🟢
3. Bob comes back: it's delivered and opened like normal.
4. Bob never opens it: after **31 days** the server deletes it. 🟢
5. Chats Bob never views are also deleted after 31 days. 🟢
6. Alice's status shows it was never opened. ⚪
7. Recap: timeline with both timers.

#### 2.4 Screenshots and Screen Recordings (6 steps)
1. Bob takes a screenshot of a snap.
2. Bob's app notices and sends a control message; Alice sees a screenshot icon. 🟢
3. The screenshot is a normal image on Bob's phone, outside the app's control. ⚪
4. What the app can't see: another phone's camera, some screen-capture tools. ⚪
5. So a notification is a courtesy, not protection. ⚪
6. Recap. *Key idea: the app can only report what it can detect.*

#### 2.5 Streaks (5 steps)
1. A streak counts days in a row you and a friend both sent snaps. 🟢
2. The counter lives on Snap's servers, not on either phone. ⚪
3. The hourglass warning before it ends. 🟢 checked
4. Restoring a lost streak: only recently expired ones; no price rules quoted. 🟢 checked (rules change)
5. Recap: why a "counter on the server" design.

### Module 03 — Chat

#### 3.1 Sending a Chat (7 steps)
1. Text, voice notes and stickers go through the same servers as snaps. ⚪
2. Bob reads it; it's marked viewed.
3. Delete setting **after viewing**: gone when you leave the chat. 🟢
4. **24 hours after viewing**. 🟢
5. **7 days after viewing** (2024). 🟢
6. Changing the setting: anyone in the chat can change it, and the change is announced. 🟢 checked
7. Recap: one chat, four timers.

#### 3.2 Saving in Chat (6 steps)
1. Bob long-presses a message → **Save in Chat**.
2. A save is a control message; everyone in the chat sees the grey background. 🟢 checked
3. A saved message ignores the delete timer. 🟢
4. Unsave: you can unsave your own saves. 🟢
5. Saving a snap into chat keeps the media too. 🟢
6. Recap.

#### 3.3 Unsending (Delete for everyone) (6 steps)
1. Alice deletes a chat she sent.
2. A delete request travels like a message. ⚪
3. Bob's app removes it and shows that something was deleted. 🟢 checked
4. If Bob already read it, saved it or took a screenshot: copies outside the timer. ⚪
5. Server copy removed. ⚪
6. Recap: compare with WhatsApp's Delete for everyone (link to chat course 5.2).

#### 3.4 Group Chats (7 steps)
1. A group of you plus up to 200 friends. 🟢
2. One send, a copy for each member (fan-out). ⚪
3. Opened status per member.
4. Delete timer starts once **everyone** has viewed. 🟢 checked
5. Who saved what: saves are visible to everyone in the group. 🟢
6. Leaving a group clears what you sent there, even saved items. 🟢
7. Recap.

#### 3.5 Voice and Video Calls (6 steps)
1. Call request through Snap servers (signalling). ⚪
2. Media flows phone to phone, or via a relay when networks block it. ⚪
3. Calls aren't recorded or stored by default. ⚪ Model in the lesson: Snap publishes nothing on call storage
4. Group calls: one stream up, a relay sends it to everyone. ⚪
5. Bad network: lower quality instead of dropping. ⚪
6. Recap (links to the chat course's calls module).

### Module 04 — Where data lives

#### 4.1 The Data Map (9 steps)
One step per row, building this table:

| Content | Where it lives | How long | Who can see it |
|---|---|---|---|
| Opened Snap | nowhere on servers | deleted within 24 h of being opened | sender & recipients, while open |
| Unopened Snap | server | up to 31 days | nobody yet |
| Chat | server + phones | by setting: after viewing / 24 h / 7 days | people in the chat |
| Saved chat | server + phones | until unsaved | people in the chat |
| Story | server + CDN | 24 hours | your audience |
| Spotlight | server + CDN | until you delete it | anyone |
| Memories | Snap's cloud | until you delete it | you |
| My Eyes Only | Snap's cloud, encrypted | until you delete it | only you (passcode) |
| My AI chats | server | until you delete them | you (and used by Snap) |

#### 4.2 Inside the Phone (6 steps)
1. Cache: copies kept to run faster; Data Saver loads on tap. ⚪
2. Opened content is cleared from the app. 🟢
3. "Clear Cache" in settings: won't delete Memories, snaps or chats. 🟢
4. Camera Roll is separate and isn't backed up to Memories. 🟢
5. A new phone: backed-up Memories return; un-backed-up ones can't be recovered. 🟢
6. Recap.

#### 4.3 Inside the Servers (8 steps) — 🟡/⚪
1. From one App Engine monolith to many microservices. 🟡
2. Two clouds: Google Cloud and AWS. 🟡
3. Envoy service mesh: every service talks through a proxy. 🟡
4. Databases chosen per job (key-value, global SQL, wide-column). 🟡
5. Media storage and lifecycle rules (auto-delete). ⚪
6. Caching close to users. 🟡
7. Why two clouds: reliability and cost. 🟡
8. Recap.

### Module 05 — Stories and Spotlight

#### 5.1 Posting a Story (7 steps)
1. Alice adds a snap to her Story: uploaded once. ⚪
2. Friends' phones fetch it when they open Stories. ⚪
3. The CDN serves it near each viewer. 🟡
4. View list: who watched. 🟢
5. 24 hours later it expires. 🟢
6. Unless saved: Memories, Public Profile, or a friend saved it in chat. 🟢
7. Recap. *Key idea: send once, fetch many.*

#### 5.2 Who Can See Your Story (6 steps)
1. My Story · Friends. 🟢
2. Custom (hide from friends) and Private Stories (a picked list). 🟢
3. My Story · Public and Public Profile. 🟢
4. The audience is checked when a viewer asks for the Story. ⚪
5. Screenshots of Stories are shown to the poster. 🟢
6. Recap.

#### 5.3 Spotlight and Discover (7 steps)
1. Spotlight: short public videos, kept until deleted. 🟢
2. Automated review first. 🟢
3. Ranking picks what each person sees. 🟢 (high level only)
4. Signals Snap publishes: watch time, completion, favourite, subscribe, share, comment, hide/report. 🟢
5. Human review once a video reaches a certain number of views. 🟢
6. Discover: content from publishers and creators. 🟢
7. Recap.

#### 5.4 Serving Video to Millions (6 steps) — ⚪ napkin math
1. One upload, many encoded sizes (renditions). ⚪
2. CDN caches popular videos close to people. 🟡
3. Prefetching the next video while you watch. ⚪
4. Cache hit vs miss. ⚪
5. Napkin math: views per day × average size. ⚪
6. Recap.

### Module 06 — Memories

#### 6.1 Saving to Memories (7 steps)
1. Save a snap or Story to Memories: uploaded to Snap's cloud. 🟢
2. Kept until you delete it. 🟢
3. Search and "On this day" flashbacks. 🟢
4. A new phone: Memories sync back down. 🟢
5. Exporting to your camera roll creates a copy outside Snap. 🟢
6. Deleting from Memories removes the cloud copy (not exported copies). ⚪
7. Recap.

#### 6.2 My Eyes Only (6 steps)
1. Move a snap to My Eyes Only.
2. Stored encrypted. 🟢
3. Snap says it can't decrypt it. 🟢
4. Forget the passcode: you can reset it, but the old items are deleted. 🟢
5. Compare: regular Memories (Snap can access) vs My Eyes Only. 🟢
6. Recap. *Key idea: whoever holds the key holds the data.*

#### 6.3 Storage Limits (5 steps)
1. 5 GB free. 🟢
2. Paid plans for more. 🟢 (no prices in the lesson)
3. Over the limit: 12 months of temporary storage, and you can export. 🟢
4. What uses space: video far more than photos. ⚪
5. Recap.

### Module 07 — Snap Map and location

#### 7.1 Sharing Your Location (7 steps)
1. The app reports your location while you use it (with permission). 🟢
2. Friends you've chosen see you on the map. 🟢
3. With "Only while using", your spot expires after 24 hours. 🟢
4. Ghost Mode: 3 h, 24 h or until off; friends aren't told. 🟢
5. Ghost Mode hides you from friends; Snap still receives your location. 🟢
6. Phone settings: turning off location permission stops sending. 🟢
7. Recap.

#### 7.2 Live Location and Public Snaps (5 steps)
1. Share live location with a friend for a limited time, even with the app closed. 🟢 (no durations published)
2. Public snaps submitted to the map appear on it regardless of Ghost Mode. 🟢
3. Usernames on map posts: adults by default, never for under-18s. 🟢
4. (merged into recap table) ⚪
5. Recap.

### Module 08 — Lenses and AI

#### 8.1 Lenses (6 steps)
1. Pick a lens: downloaded and cached. 🟡
2. Face tracking runs on the phone; lenses detect a face but don't identify whose. ⚪ model + 🟢 (Privacy by Product)
3. Nothing from the camera leaves until you send, post or save. ⚪
4. Creators build lenses with Lens Studio; three-stage review (validation, automated testing, content review). 🟢
5. Generative AI lenses: Snap may use inputs and outputs to improve products; which lenses run on servers isn't published, so the course hedges. ⚪
6. Recap.

#### 8.2 My AI (5 steps)
1. A chatbot in the chat list. 🟢
2. Unlike chats with friends, stored until you delete it. 🟢
3. Used to improve products and personalise experience, including ads; replies use the last 24 hours. 🟢
4. Delete My AI Data (up to 30 days to remove); Snap advises not sharing confidential info. 🟢
5. Recap.

### Module 09 — Privacy, safety and your data

#### 9.1 Who Can Contact You (6 steps)
1. Contact Me: Friends, or Friends and Contacts; Everyone removed except creator/business accounts. 🟢
2. Teens: messaging limited to friends and contacts, limited Find Friends suggestions, location off by default, Public Profile only at 16–17 and off by default. 🟢
3. Family Center: friend list, new friends, who they talked to in the last 7 days; not contents. 🟢
4. Blocking: no snaps or chats, Stories and Map hidden; no notification. 🟢
5. Reporting: reviewed; reporter's identity not shared. 🟢
6. Recap.

#### 9.2 What Snap Can and Can't See (7 steps)
1. Account data and logs (metadata). 🟢 (Law Enforcement Guide)
2. Private snaps and chats aren't scanned to personalise recommendations or ads. 🟢
3. Public content reviewed; known CSAM found by hash matching (PhotoDNA, CSAI Match) and reported. 🟢
4. Encryption: Snap's pages describe it only for My Eyes Only; the course makes **no** E2EE or TLS claim. ⚪
5. Legal requests: subscriber info by subpoena, logs by court order, content by warrant "to the extent available". 🟢
6. Most content is deleted by default; Memories may be available until deleted. 🟢
7. Recap.

#### 9.3 Download My Data and Delete Account (6 steps)
1. Request from Settings > My Data or the accounts site; pick categories and dates; email when ready, usually within 7 days. 🟢
2. Categories table. 🟢
3. Deactivated for 30 days; log in to reactivate. 🟢
4. Then permanently deleted over up to 30 more days (180 in India); some data retained for legal, security and business needs. 🟢
5. Copies outside Snap (screenshots, exports) aren't reached. ⚪
6. Recap: comparison table of every way content disappears.

### Module 10 — Scale and the whole system

#### 10.1 Numbers that Matter (6 steps) — napkin math
1. DAU 495 M, MAU 977 M (Q3 2026). 🟢
2. Nearly 2 trillion snaps in 2025 ≈ 5.5 billion a day. 🟢
3. Bytes per day ≈ 5.5 PB at an assumed 1 MB. ⚪
4. Why deleting is cheaper; AWS: more than 2 EB moved to Glacier Instant Retrieval (2022). 🟡
5. ≈ 64 k snaps a second on average; peaks higher. ⚪
6. Recap.

#### 10.2 Design Snapchat in an Interview (12 steps, all model)
1. Requirements. 2. Back-of-envelope. 3. API. 4. Media path (direct upload + pointer). 5. One row per recipient. 6. Friend check. 7. Push, then fetch. 8. Delete on open + sweeper. 9. Stories via CDN. 10. When things go wrong. 11. Privacy by design. 12. Recap: the whole diagram.

---

## 6. "What if?" playground

Same idea as the chat course: change one thing, see where every copy ends up.

| Control | Options |
|---|---|
| Alice sends | Snap (photo) / Snap (video) / Chat / Story |
| To | Bob / group (Bob + Carol) / Story audience |
| Bob | never opens / opens / opens and replays |
| Bob also | nothing / takes a screenshot / saves in chat / films it with another phone |
| Chat delete setting | after viewing / 24 h after viewing / 7 days after viewing |
| Alice saves to | nothing / Memories / My Eyes Only |
| Time since sending | 1 min / 1 h / 25 h / 2 days / 10 days / 32 days |

**Output:**
- a "where copies exist" table: Alice's phone, Snap servers, media store, Bob's phone, Carol's phone, Memories, My Eyes Only, outside the app;
- what Alice is told (Opened / Screenshot / Saved);
- a "What happened" story, line by line.

**Preset cards:**
- "Bob never opens it for a month"
- "Opened, then a screenshot"
- "Saved in chat, then the timer runs"
- "A Story 25 hours later"
- "Filmed with another phone" (no notification)
- "Kept in My Eyes Only" (the story notes that resetting a forgotten passcode deletes it)
- "Group snap, one never opens"

Built in S6. Account deletion was left out of the playground: Snap doesn't say what happens to copies already saved in other people's chats, so the course covers deletion in lesson 9.3 and the cheatsheets instead. Server copies show as *stored*, never *encrypted*, because Snap doesn't describe encryption for snaps and chats.

---

## 7. Practice quizzes

Five questions per module, shuffled on every attempt, each with an explanation and a lesson link. Samples:

1. **Bob opens Alice's snap. Where is it a day later?** → Not on Snap's servers; only copies someone saved, exported or screenshotted.
2. **Bob never opens a snap. What happens?** → Deleted from the servers after 31 days.
3. **What makes a chat ignore its delete timer?** → Saving it in chat.
4. **Who can read My Eyes Only content?** → Only someone with the passcode; Snap can't decrypt it.
5. **Ghost Mode hides you from whom?** → From friends on the Map.

---

## 8. Cheatsheets

- **Status icons**: arrows, colours, opened, screenshot, replayed.
- **Every way content disappears**: table from 9.3 (Snap, Chat, saved chat, Story, Spotlight, Memories, My Eyes Only, account deletion).
- **Data map**: table from 4.1.
- **Time limits**: 24 h after opened, 31 days unopened, 24 h group chats after all viewed, 24 h Story, chat timers, 30-day account deactivation, 5 GB Memories, each with a "last verified" date.
- **Privacy settings**: who can contact me, Ghost Mode, Quick Add, Family Center.

---

## 9. Build plan

Each phase: lessons + their quizzes and sources entries. Each design or feature is its own commit, pushed as we go.

| Phase | Scope | Output |
|---|---|---|
| S1 | Engine extras (pin and sparkle glyphs, "outside the app" box), course wiring (`src/courses/snap/`, picker shows it as available), Module 01 | 3 lessons |
| S2 | Modules 02 and 03 (Snaps and Chat) | 10 lessons, the core |
| S3 | Modules 04 and 05 (Data, Stories and Spotlight) | 7 lessons |
| S4 | Modules 06 and 07 (Memories, Snap Map) | 5 lessons |
| S5 | Modules 08 to 10 (Lenses and AI, Privacy, Scale) | 7 lessons |
| S6 | What if? playground, quizzes, cheatsheets, search | Done 2026-12-03 |
| S7 | Fact re-check of every *verify* item against official Snap pages, badges, Sources page, last-verified dates | Done 2026-12-03: 68 checks, 14 corrected or unverified and fixed in the lessons |

**Engine change needed first:** the shared pages (lesson view, practice, search, cheatsheets, sources) currently import the chat course's content directly. S1 turns each course folder into a self-contained package (curriculum, lessons, quizzes, cheatsheets, sources, what-if) that the shared pages load for the current course. This is the main technical step, and it makes the Instagram and Dropbox courses plug in the same way.

**Definition of done for every lesson:** same as the chat course (all steps animate forwards and back, every step has a badge, ≤ 120 words per step, works on a phone, reduced motion tested), plus no *verify* left open at release.

---

## 10. Sources

Official (🟢):
- Snap Privacy Policy — https://values.snap.com/privacy/privacy-policy
- Privacy by Product: Snaps & Chats — https://values.snap.com/privacy/privacy-by-product
- Privacy by Product: Stories — https://values.snap.com/privacy/privacy-by-product/stories
- Privacy by Product: Snap Map — https://values.snap.com/privacy/privacy-by-product/snap-map
- Privacy Principles — https://values.snap.com/privacy/privacy-principles
- Safety enforcement and law-enforcement information — https://values.snap.com/safety/safety-enforcement
- Newsroom: new chat deletion options (Mar 2024) — https://newsroom.snap.com/infinite-retention-mode
- Newsroom: Memories storage plans (Sept 2025) — https://newsroom.snap.com/snap-memory-storage
- Investor relations, Q1 2026 results — https://investor.snap.com/news/news-details/2026/Snap-Inc--Announces-First-Quarter-2026-Financial-Results/
- Snapchat Support — https://help.snapchat.com (*every* verify item is checked here; the support article copy found so far is an archived PDF)

Engineering (🟡):
- Snap Engineering: From Monolith to Multicloud Micro-Services — https://eng.snap.com/monolith-to-multicloud-microservices-snap-service-mesh
- Google Cloud blog: Snap deploys KeyDB on Google Cloud — https://cloud.google.com/blog/products/application-modernization/snap-deploys-keydb-on-google-cloud-to-reduce-cross-cloud-latency

*Independent educational project. Not affiliated with or endorsed by Snap Inc.*
