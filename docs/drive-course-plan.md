# Inside a Cloud Drive — An Interactive Dropbox System Design Course

> A step-through, animated course on how Dropbox works under the hood: what happens to a file the moment you save it, how it reaches every device, what a "conflicted copy" is, how sharing, version history and deleting really work, and where the bytes end up.
> Same engine and layout as the other courses, themed in **blue**. Lives at `#/drive`, content in `src/courses/drive/`.

Status: **built**. All phases P1–P7 are done. Facts were researched on Dropbox's own pages and checked again in P7 on 2026-12-04: 90 checks, listed on the course's Sources page.

---

## Table of contents

1. [Product overview](#1-product-overview)
2. [Accuracy rules and key facts](#2-accuracy-rules-and-key-facts)
3. [Design (blue theme)](#3-design-blue-theme)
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
| Course name | **Inside a Cloud Drive — How Dropbox Works** |
| Audience | Students, interview candidates, small teams, curious users |
| Lessons | 10 modules, 35 lessons, 5–12 steps each |
| Same as the other courses | Step panel, badges, timeline, ← → keys, search, practice, cheatsheets, sources page, progress per course, What if? playground |
| New for this course | Blocks and hashes, a sync engine with three trees, conflicted copies, version history, a "Where is my file?" playground |

**Learning promise:** after the course you can answer, for any file: *"Which devices have a copy, what does Dropbox keep (and for how long), who else can open it, and what would really make it go away?"*

**The big idea the whole course builds on:** a cloud drive keeps **two different things**: the *file's contents*, cut into blocks and stored by their hash, and the *metadata* that says which blocks make up which file, in which folder, at which version. Syncing, sharing, version history and deleting are mostly changes to the metadata. That is why they are fast, and why "deleted" usually means "not listed any more, kept for a while".

**Branding rule:** generic blue look and our own cloud mark. No Dropbox logo, box glyph or UI copy. The real app is named only descriptively ("modelled on Dropbox"). Independent explainer with a not-affiliated note on every page.

---

## 2. Accuracy rules and key facts

Dropbox publishes a Help Center, a Security page and a detailed **Security Whitepaper** (version V2026.03), its Terms and Privacy Policy, a transparency report, investor releases, and an engineering blog (dropbox.tech). Many engineering posts are years old, so the course says *when* something was described and badges it 🟡.

| Badge | Meaning | Example |
|---|---|---|
| 🟢 **Documented** | Stated by Dropbox (Help Center, Security page, whitepaper, Terms, Privacy Policy, investor releases) | Version history lasts 30 days on Basic |
| 🟡 **Widely reported** | Engineering blog posts and talks, dated | Files split into 4 MB blocks hashed with SHA-256 (2014) |
| ⚪ **Model** | A simplification to teach the idea | "File metadata" box, "Notification server" box |

Rules carried over from the other courses: no claim beyond official sources; **no prices**; encryption described only as Dropbox states it; ≤ 120 words per step.

### Key facts the course relies on

| Fact | Badge | Source |
|---|---|---|
| **700+ million registered users** in about 180 countries; **18.20 million paying users** (Q3 2026). | 🟢 | Q3 2026 results (5 Nov 2026) |
| Basic includes **2 GB**; Basic users can be logged in on **up to three devices**; dropbox.com sign-ins don't count. | 🟢 | Help Center |
| Over quota: syncing stops, "Your account is full and has stopped syncing"; Basic accounts that stay over may have files deleted, after email warnings. | 🟢 | Help Center |
| Files are split into **4 MB blocks**, each hashed with **SHA-256** and addressed by its hash; commit returns "need blocks" for missing ones; the Server File Journal is append-only, one row per file version; namespaces and journal IDs. | 🟡 2014–15 | dropbox.tech |
| Blocks are encrypted and stored in a **content-addressable** system; **only modified blocks sync**; **streaming sync** starts downloading before the upload finishes. | 🟢 | Security Whitepaper |
| Broccoli compression saved about a third of upload bandwidth (2020). LAN sync sends file data, not metadata, over the local network. | 🟡 / 🟢 | dropbox.tech; Help Center |
| Clients hold a **long-poll** connection to the notification service, which signals a change by closing it. | 🟢 | Whitepaper |
| **Nucleus**, the Rust sync engine (2020), tracks three trees: **Remote, Local and Synced**; "Losing data the user intended to sync … must be avoided at all costs." | 🟡 | dropbox.tech |
| **Conflicted copy**: created when people edit the same file at the same time; the editor's name, "conflicted copy" and the date are added to the filename. | 🟢 | Help Center |
| **Selective sync** works on folders, per computer. **Online-only** files live in the cloud and take a small placeholder; **available offline** files take space. On macOS with File Provider the folder moves to ~/Library/CloudStorage. | 🟢 | Help Center |
| Mobile files **aren't offline by default**; whole offline folders only on some paid plans. Camera uploads go to a folder named Camera Uploads. | 🟢 | Help Center |
| **Version history and deleted-file recovery: 30 days** (Basic, Plus, Family), **180** (Professional, Essentials, Business, Standard), **365** (Business Plus, Advanced, Enterprise); after that files can't be recovered. **Rewind** undoes many changes at once, within version history. | 🟢 | Help Center |
| Shared links: passwords and expiry on Professional and team plans. *verify:* disabling downloads doesn't stop other ways of saving; shared folders count against each member's space; a removed member may keep a copy that no longer syncs; file requests and Transfer work without an account; remote wipe on unlink. | 🟢 / *verify* | Help Center |
| Files encrypted at rest with **256-bit AES**; in transit with **TLS** (128-bit AES or higher); **Dropbox manages the keys**. Staff "on rare occasions" need to access content. Terms: Dropbox "accesses, stores, and scans Your Stuff". | 🟢 | Security page; whitepaper; Terms (Jan 2025) |
| **End-to-end encrypted team folders** on Business Plus, Advanced and Enterprise (the features page lists only Advanced): only members hold the key; **metadata stays plain text**. Not the default. | 🟢 | Help Center; features page |
| Blocks are stored in **Magic Pocket** (in-house, since 2015, 90% of data moved off Amazon in 2016, erasure-coded, multi-zone) **or AWS**; durability "at least 99.999999999%"; at least two regions. Extra storage regions: Australia, EU, Japan, UK. **Metadata stays in the US.** 31 PoPs cache no user data. | 🟢 / 🟡 | Whitepaper; dropbox.tech |
| Metadata: Edgestore on MySQL (2016), **Panda**, a petabyte-scale transactional key-value store (2022). 2020: "hundreds of billions of files, trillions of file revisions, and exabytes". | 🟡 | dropbox.tech |
| Privacy Policy effective 30 May 2025 (changing 1 Jan 2027); automated tools detect abusive content; after account deletion, deletion "initiated" after 30 days. *verify:* hash matching for CSAM; Dash doesn't use customer data to train generative models. | 🟢 / *verify* | Privacy Policy; safety and Help Center pages |
| Government requests: a judicial body should sign off on requests for content; no backdoors; transparency reports twice a year (latest July–December 2025). | 🟢 | Transparency page |

**Not found on official pages (lessons use ⚪ Model or leave it out):** cross-user deduplication today; the hash algorithm in current docs (only the 2014–15 posts say SHA-256); the TLS version for normal traffic; a launch date for E2EE team folders; Canada as a storage region; a current exabyte figure.

---

## 3. Design (blue theme)

Already in `styles/theme.css` (`[data-course="drive"]`), checked for contrast in light and dark. Packets: file blocks in purple (media), metadata requests in blue, "something changed" notices in orange (control), deletion in red.

---

## 4. Diagram cast

| Actor | Drawing | Role |
|---|---|---|
| Alice's laptop, Alice's phone, Bob's laptop, Bob's phone, Carol's phone | laptop / phone | Devices running the app |
| Local folder | small database + file glyph | The synced folder on a computer |
| Web browser | laptop | dropbox.com |
| Dropbox servers | server | API: accounts, metadata, sync (⚪ one box for many services) |
| File metadata | database + file glyph | Names, folders, versions, block lists |
| Block storage | blob | Encrypted 4 MB blocks by hash |
| Notification server | server + bell | Tells idle devices "something changed" |
| Sharing, Shared links, Accounts | database + user / link glyph | Who can open what |
| Version history, Deleted files | vault + history / clock glyph | Kept-for-a-while copies |
| Previews, Search index | server | Thumbnails, viewers, search |
| Encryption keys | keys | Managed by Dropbox |
| Shard A / B | database | Metadata spread across servers |
| Outside Dropbox | dashed box | Downloads and copies it can't reach |

**New engine work:** `file`, `link` and `history` glyphs.

---

## 5. Curriculum: all modules and lessons

### Module 01 — Foundations
- **1.1 The Big Picture (7):** one file, every device; contents vs metadata; the cast; recap.
- **1.2 Accounts and Devices (6):** 2 GB Basic, linking devices, the three-device limit, unlinking.
- **1.3 The Dropbox Folder (6):** the desktop app watches a folder; File Provider; web and mobile.

### Module 02 — Uploading a File
- **2.1 Blocks and Hashes (7):** 4 MB blocks, hash addresses, encryption, content-addressable storage. 🟡/🟢
- **2.2 Commit and "Need Blocks" (6):** the commit call, missing blocks, the second commit. 🟡
- **2.3 Only What Changed (6):** delta sync, new block lists, Broccoli compression.
- **2.4 Namespaces and the Journal (6):** the Server File Journal, journal IDs, shared folders as namespaces. 🟡
- **2.5 When You're Out of Space (5):** syncing stops; Basic accounts over the limit.

### Module 03 — Sync
- **3.1 Telling Other Devices (6):** long polling.
- **3.2 Downloading Changes (6):** fetch missing blocks, streaming sync, LAN sync.
- **3.3 The Sync Engine (7):** Nucleus and its three trees. 🟡
- **3.4 Conflicted Copies (6).**
- **3.5 Selective Sync and Online-only Files (6).**

### Module 04 — Phones, Web and Previews
- **4.1 The Mobile App (5):** not offline by default; offline files and folders.
- **4.2 Camera Uploads (5).**
- **4.3 Previews and Search (6):** preview servers read blocks; previews stored in the US.

### Module 05 — Sharing
- **5.1 Shared Links (7)**, **5.2 Shared Folders (7)**, **5.3 Removing People (5)**, **5.4 File Requests and Transfer (5)**.

### Module 06 — Versions and Deleting
- **6.1 Version History (6)**, **6.2 Deleting and Restoring (6)**, **6.3 Rewind (5)**, **6.4 What Deleting Can't Reach (5)**.

### Module 07 — Where Data Lives
- **7.1 The Data Map (7)**, **7.2 Magic Pocket (7)** 🟡/🟢, **7.3 Metadata at Scale (6)** 🟡.

### Module 08 — Security and Privacy
- **8.1 Encryption (7):** TLS, AES-256 at rest, Dropbox-managed keys, E2EE team folders.
- **8.2 Who Can See Your Files (6):** staff access, scanning, abuse detection.
- **8.3 Protecting Your Account (6):** two-step sign-in, devices, unlinking.

### Module 09 — Your Data
- **9.1 What Dropbox Uses (6)**, **9.2 Government Requests (5)**, **9.3 Leaving Dropbox (6)**.

### Module 10 — Scale and the Whole System
- **10.1 Numbers that Matter (6):** 700 M+ registered, 18.2 M paying; napkin math (⚪).
- **10.2 Design a Cloud Drive in an Interview (12, model).**

---

## 6. "What if?" playground

**Where is my file?** Alice saves a file in a folder she shares with Bob. Change one thing and see every copy.

| Control | Options |
|---|---|
| Alice's plan | Basic / Professional / Advanced (30 / 180 / 365 days) |
| Then Alice | Edits it / deletes it / shares a link with Carol / does nothing |
| Bob's laptop | Online / offline, and edits it too |
| Bob also | Nothing / downloads a copy |
| Time | 1 minute / 1 day / 31 days / 200 days / 400 days |

Output: where copies exist (Alice's laptop, servers, version history, deleted files, Bob's laptop, a conflicted copy, Carol, outside), and a "What happened" story.

---

## 7. Practice quizzes

Five questions per module, shuffled, each with an explanation and a lesson link.

## 8. Cheatsheets

- **The data map** (from 7.1)
- **Time limits by plan** (version history, deleted files, device limit, storage), with a last-verified date
- **Sharing at a glance** (link, shared folder, file request, Transfer)
- **Every way to delete** (delete, permanently delete, unlink, remote wipe, delete account)

---

## 9. Build plan

Each design or feature is its own commit, pushed as we go.

| Phase | Scope | Output |
|---|---|---|
| P1 | Glyphs, course wiring, Module 01 | 3 lessons |
| P2 | Modules 02 and 03 (upload, sync) | 10 lessons, the core |
| P3 | Modules 04 and 05 (phones, sharing) | 7 lessons |
| P4 | Modules 06 and 07 (versions, deleting, storage) | 7 lessons |
| P5 | Modules 08 to 10 (security, your data, scale) | 7 lessons |
| P6 | What if? playground, cheatsheets, search suggestions | |
| P7 | Final fact re-check, Sources page checks, last-verified dates | Release |

**Definition of done for every lesson:** all steps animate forwards and back, every step has a badge, ≤ 120 words per step, works on a phone, no *verify* left open.

---

## 10. Sources

Official (🟢):
- Dropbox Help Center — https://help.dropbox.com
- Security — https://www.dropbox.com/security
- Security Whitepaper (V2026.03) — https://aem.dropbox.com/cms/content/dam/dropbox/www/en-us/business/solutions/solutions/dfb_security_whitepaper.pdf
- Terms of Service (effective 7 Jan 2025) — https://www.dropbox.com/terms
- Privacy Policy (effective 30 May 2025) — https://www.dropbox.com/privacy
- Transparency — https://help.dropbox.com/transparency
- End-to-end encryption — https://www.dropbox.com/features/security/end-to-end-encryption
- Q3 2026 results — https://investors.dropbox.com/news-releases/news-release-details/dropbox-announces-third-quarter-2026-results

Engineering (🟡, dated):
- Streaming file synchronization (2014) — https://dropbox.tech/infrastructure/streaming-file-synchronization
- Inside LAN sync (2015) — https://dropbox.tech/infrastructure/inside-lan-sync
- Magic Pocket infrastructure (2016) — https://dropbox.tech/infrastructure/magic-pocket-infrastructure
- Inside the Magic Pocket (2016) — https://dropbox.tech/infrastructure/inside-the-magic-pocket
- Reintroducing Edgestore (2016) — https://dropbox.tech/infrastructure/reintroducing-edgestore
- Rewriting the heart of our sync engine (2020) — https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine
- Testing our new sync engine (2020) — https://dropbox.tech/infrastructure/-testing-our-new-sync-engine
- Broccoli: syncing faster by syncing less (2020) — https://dropbox.tech/infrastructure/-broccoli--syncing-faster-by-syncing-less
- Panda (2022) — https://dropbox.tech/infrastructure/panda-metadata-stack-petabyte-scale-transactional-key-value-store
- Seventh-generation server hardware (2025) — https://dropbox.tech/infrastructure/seventh-generation-server-hardware

*Independent educational project. Not affiliated with or endorsed by Dropbox.*
