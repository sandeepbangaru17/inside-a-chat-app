# Inside a Chat App — An Interactive WhatsApp System Design Course

> A step-through, animated course that shows how WhatsApp works under the hood: where data lives, how messages travel, how they are stored and deleted, and what every major feature does to the system.
> Visual style inspired by *Designed to Scale* (isometric diagrams, step-through lessons), re-themed in **green**.

---

## Table of contents

1. [Product overview](#1-product-overview)
2. [Accuracy rules](#2-accuracy-rules)
3. [Design system (green theme)](#3-design-system-green-theme)
4. [Screen layout](#4-screen-layout)
5. [Diagram cast: the actors](#5-diagram-cast-the-actors)
6. [Animation primitives](#6-animation-primitives)
7. [Lesson data format](#7-lesson-data-format)
8. [Curriculum: all modules and lessons](#8-curriculum-all-modules-and-lessons)
   - [Module 01 — Foundations](#module-01--foundations)
   - [Module 02 — Messaging core](#module-02--messaging-core)
   - [Module 03 — Where data lives](#module-03--where-data-lives)
   - [Module 04 — Media](#module-04--media)
   - [Module 05 — Deleting & editing](#module-05--deleting--editing)
   - [Module 06 — Groups, Communities & Channels](#module-06--groups-communities--channels)
   - [Module 07 — Multi-device](#module-07--multi-device)
   - [Module 08 — Calls](#module-08--calls)
   - [Module 09 — Status, presence & privacy](#module-09--status-presence--privacy)
   - [Module 10 — Backups & restore](#module-10--backups--restore)
   - [Module 11 — Security & trust](#module-11--security--trust)
   - [Module 12 — Scale & the whole system](#module-12--scale--the-whole-system)
9. [Interactive "What if?" playground](#9-interactive-what-if-playground)
10. [Practice quizzes](#10-practice-quizzes)
11. [Cheatsheets](#11-cheatsheets)
12. [Tech stack & file structure](#12-tech-stack--file-structure)
13. [Build plan](#13-build-plan)
14. [Sources](#14-sources)

---

## 1. Product overview

| Item | Value |
|---|---|
| Working title | **Inside a Chat App — How WhatsApp Works** |
| Audience | Students, interview candidates, curious users |
| Format | Single-page web app, each lesson = animated diagram + step panel |
| Lessons | 12 modules, ~45 lessons, 6–12 steps each |
| Lesson length | 5–10 minutes |
| Controls | Next / Back, ← → keys, `R` replay, `Space` pause, step timeline |
| Progress | Saved locally (per browser), "X / 45 lessons" |
| Extras | "What if?" playground, quizzes, cheatsheets, search (Ctrl+K), dark mode |

**Learning promise:** After the course you can draw WhatsApp's architecture from memory and answer *"where is my message right now, who can read it, and what happens when I delete it?"* for any feature.

**Branding rule:** Use a generic green chat-app look. Do **not** use the WhatsApp logo, wordmark, or copy its exact UI. The page says clearly it is an independent educational explainer.

---

## 2. Accuracy rules

WhatsApp publishes its encryption design (the *WhatsApp Encryption Overview* whitepaper) and some data-handling facts (privacy policy, Help Center). Most of its internal server design is **not public**.

Every step in the course carries one of three badges:

| Badge | Meaning | Example |
|---|---|---|
| 🟢 **Documented** | Stated by WhatsApp (whitepaper, privacy policy, Help Center) | Delivered messages are not kept on WhatsApp's servers |
| 🟡 **Widely reported** | From engineering talks, research papers, reputable reporting | WhatsApp's backend historically ran on Erlang |
| ⚪ **Model** | A reasonable simplification to teach the idea | "Message router" box, "offline queue" box |

Key facts the course relies on (all 🟢 unless noted):

- Messages and calls are end-to-end encrypted using the **Signal Protocol**.
- **Delivered** messages are deleted from WhatsApp's servers; messages live on the user's devices.
- **Undelivered** messages are held on servers in encrypted form for up to **30 days**, then dropped.
- **Media** is encrypted on the sender's phone, uploaded as an encrypted blob, and the chat message carries the key + pointer. Forwarded media may be held encrypted on servers for up to 30 days to speed up re-delivery.
- **Delete for everyone** is available for about **2 days** after sending (Help Center; the exact limit has changed over the years: 7 min → ~68 min → ~2 days).
- **Unopened view-once** media expires after **14 days**.
- Group messages use **Sender Keys** (sender encrypts once, then server fans out). Multi-device: each linked device has its own identity key.
- WhatsApp **can** see metadata such as account info, last-seen, timestamps, connection/device info.
- Optional **end-to-end encrypted backups** (password or 64-digit key) for Google Drive / iCloud.

> Facts that change (time limits, retention windows, feature names) must be re-checked against the Help Center before each release and shown with a "last verified" date.

---

## 3. Design system (green theme)

### 3.1 Colour tokens

```css
:root {
  /* Surfaces */
  --bg:            #eef5ee;   /* page background, soft mint paper */
  --bg-grid:       #dbe9dc;   /* isometric grid lines */
  --surface:       #f7fbf6;   /* cards, panels */
  --surface-2:     #e4f0e3;   /* raised chips, tiles */
  --border:        #c4d9c3;

  /* Text */
  --ink:           #13281a;   /* headings */
  --ink-2:         #3c5544;   /* body */
  --ink-3:         #6f8a76;   /* captions */

  /* Brand greens */
  --green-900:     #0b3d2a;
  --green-700:     #0f6b45;   /* primary buttons, active tab */
  --green-500:     #1fa463;   /* accents, progress */
  --green-300:     #7fd3a3;   /* highlights */
  --green-100:     #d4f3e0;   /* key-idea boxes */

  /* Semantic flow colours (diagram arrows & packets) */
  --flow-request:  #1fa463;   /* outgoing message */
  --flow-response: #2f80ed;   /* ack / delivery receipt */
  --flow-read:     #34b7f1;   /* blue ticks */
  --flow-control:  #f2994a;   /* control msgs: revoke, edit, key change */
  --flow-danger:   #eb5757;   /* failure, expired, deleted */
  --flow-media:    #9b51e0;   /* encrypted media blob */

  /* Lock/encryption tint */
  --cipher:        #0b3d2a;   /* scrambled payload chip */
}

[data-theme="dark"] {
  --bg:        #0d1712;
  --bg-grid:   #16261d;
  --surface:   #12201a;
  --surface-2: #1a2c23;
  --border:    #24392d;
  --ink:       #e6f4ea;
  --ink-2:     #b5ccbc;
  --ink-3:     #7f998a;
  --green-100: #143826;
}
```

### 3.2 Typography

| Use | Font | Size |
|---|---|---|
| Headings, labels, chips | `JetBrains Mono` / `IBM Plex Mono` | 28 / 14 / 11 px |
| Body text in step panel | `Inter` | 14–15 px, 1.55 line height |
| Diagram labels | Mono, uppercase for metrics | 11 px |

### 3.3 Visual language

- **Isometric** 3D boxes on a faint grid (30° axes).
- Phones = rounded isometric slabs with a tiny chat screen.
- Servers = stacked hexagonal pucks; storage = cylinders.
- Packets = small rounded chips that travel along paths. **Plaintext** chips show text; **encrypted** chips show `▒▒▒ 🔒`.
- Soft shadows, 10–14 px corner radius, 1 px borders.
- Motion: 400–900 ms ease-in-out per hop; respect `prefers-reduced-motion` (skip to final state).

---

## 4. Screen layout

```
┌───────────────────────────────────────────────────────────────────────────┐
│ 💬 Inside a Chat App   [Learn] [What if?] [Practice] [Cheatsheets]  🔍  🌙 │
├──────────────┬──────────────────────────────────────────┬─────────────────┤
│ COURSE       │ 02. Messaging core / Lesson 3 of 5        │ STEP 4 / 9      │
│ ▸ 01 Found.  │ Two Ticks, Blue Ticks      ⏱8m  Beginner │ [DOCUMENTED]    │
│ ▾ 02 Messag. │ ┌ metrics ─────────────────────────────┐ │ Delivered ≠ Read│
│   • Send     │ │ SENT ✓  DELIVERED ✓✓  READ ✓✓(blue)   │ │ body text…      │
│   • Offline  │ └──────────────────────────────────────┘ │ ┌ KEY IDEA ────┐│
│   • Ticks ◀  │                                          │ │ Receipts are  ││
│ ▸ 03 Data    │        [ animated isometric diagram ]    │ │ messages too. ││
│ ...          │                                          │ └──────────────┘│
│              │  ● message ● receipt ● control ● media   │ [← Back][Next →]│
│ PROGRESS 6/45│ ①──②──③──④──⑤──⑥──⑦──⑧──⑨  step timeline │ YOU'LL LEARN ☐☐ │
└──────────────┴──────────────────────────────────────────┴─────────────────┘
```

- **Left:** module tree with lesson counts (`3/5`) and progress bar.
- **Centre:** breadcrumb, title, duration, level, step count; metric chips; diagram canvas; legend; step timeline.
- **Right:** step title, accuracy badge, explanation (2–4 short paragraphs), **Key idea** box, Back/Next, "You'll learn" checklist.
- **Mobile:** diagram on top, step panel as a bottom sheet, module tree in a drawer.

---

## 5. Diagram cast: the actors

| ID | Actor | Drawn as | Notes |
|---|---|---|---|
| `alice` | Alice's phone (primary) | green phone slab | Usually the sender |
| `bob` | Bob's phone | grey-green slab | Usually the receiver |
| `bob_web` | Bob's laptop (linked device) | isometric laptop | Multi-device lessons |
| `carol`, `dave` | Group members | small phones | Group lessons |
| `edge` | Edge / chat servers | hex puck cluster | Hold the persistent connection |
| `router` | Message router | hex puck | ⚪ Model: finds where recipient is connected |
| `offline_q` | Offline queue | cylinder w/ clock | Undelivered messages, ≤30 days, encrypted |
| `keys` | Key server / directory | cylinder w/ key | Public identity keys, pre-keys |
| `blob` | Media blob store | stacked crates | Encrypted media only |
| `push` | Push service (APNs / FCM) | bell icon cloud | Wakes sleeping phones, no message content |
| `relay` | Call relay (TURN-style) | antenna puck | Calls when direct path fails |
| `meta_db` | Account & metadata store | cylinder | Phone number, profile, last seen, groups list |
| `backup` | Cloud backup (Google Drive / iCloud) | cloud w/ disk | Optional, optionally E2E encrypted |
| `hsm` | Backup key vault (HSM) | vault box | E2E-encrypted backup with password |
| `local_db` | On-phone database | small cylinder under each phone | Where chats actually live |

---

## 6. Animation primitives

All lessons are built from a small set of reusable animations:

| Primitive | What it shows | Params |
|---|---|---|
| `send(from, to, chip, color)` | Packet travels along a path | path, duration, label |
| `encrypt(actor, text)` | Plain chip morphs into `▒▒▒🔒` | key label |
| `decrypt(actor)` | Reverse morph | — |
| `store(actor, item)` | Chip drops into a cylinder, counter +1 | ttl label |
| `erase(actor, item)` | Chip dissolves (red flash), counter −1 | reason |
| `queue(actor, item, ttl)` | Chip waits in queue with countdown ring | `30d` |
| `fanout(from, [to...])` | One chip splits into N copies | — |
| `tick(actor, state)` | Shows ✓ / ✓✓ / blue ✓✓ on sender's bubble | sent/delivered/read |
| `offline(actor)` / `online(actor)` | Phone dims, Wi-Fi icon crosses out | — |
| `wake(push, actor)` | Bell pulse then phone lights up | — |
| `highlight(actor, note)` | Glow + callout bubble | text |
| `timer(label, from, to)` | Metric chip counting (e.g. 2 days) | — |
| `swap_bubble(actor, text)` | Bubble text changes ("This message was deleted") | — |

Each step in a lesson declares its **end state** (which actors, which chips, where) plus the **primitives** that animate into it. "Back" jumps to the previous end state instantly; "Replay" re-runs the current step's animation.

---

## 7. Lesson data format

```jsonc
{
  "id": "delete-for-everyone",
  "module": "05",
  "title": "Delete for Everyone",
  "summary": "Recalling a sent message is just another message — a revoke.",
  "minutes": 9,
  "level": "Intermediate",
  "metrics": ["TIME LEFT", "COPIES", "REVOKES SENT", "REVOKES APPLIED"],
  "youWillLearn": [
    "Why deleting is a new message, not a server erase",
    "What happens if the receiver is offline",
    "Where copies can survive a delete"
  ],
  "actors": ["alice", "bob", "bob_web", "edge", "offline_q", "local_db", "backup"],
  "steps": [
    {
      "title": "A mistake",
      "badge": "model",
      "state": { "chips": [{ "id": "m1", "at": "bob.local_db", "text": "wrong msg" }] },
      "animate": [{ "send": ["alice", "bob", "m1", "request"] }, { "tick": ["alice", "read"] }],
      "body": "Alice sent a message to the wrong chat. Bob already has it on his phone…",
      "keyIdea": "Once delivered, the only copies are on devices."
    }
  ]
}
```

---

## 8. Curriculum: all modules and lessons

> Format for each lesson: **Goal**, **Steps** (title → what the animation shows → key idea), **Edge cases**.

---

### Module 01 — Foundations

#### 1.1 The Big Picture (8 steps)
**Goal:** See every box once before zooming in.
1. **Two phones** — Alice and Bob, each with a chat app and a local database. *Key idea: chats live on phones.*
2. **The middleman** — A server cluster in between; phones never talk directly for messages.
3. **Always connected** — Each phone keeps one long-lived encrypted connection to an edge server.
4. **The key directory** — Public keys are published so others can encrypt to you.
5. **The media store** — Big files go to a separate blob store.
6. **Push** — Sleeping phones are woken by Apple/Google push, carrying no message text.
7. **What the server knows** — Highlight `meta_db`: phone number, profile, contacts (if shared), timestamps, IP/device info. 🟢
8. **Recap** — Full map with legend.

#### 1.2 Signing Up (9 steps)
1. **Enter number** → request goes to `meta_db`.
2. **OTP code** → server sends SMS/voice code; Alice types it back.
3. **Account created** — phone number becomes the account ID.
4. **Keys born on the phone** — Identity Key pair, Signed Pre-Key, batch of One-Time Pre-Keys generated **locally**. 🟢
5. **Only public halves uploaded** — private keys never leave the phone. *Key idea: the server stores locks, not keys.*
6. **Profile** — name, photo, about stored server-side (visibility controlled by privacy settings).
7. **Two-step verification PIN** (optional) — protects re-registration.
8. **Contacts** — optional address-book upload to find who is on WhatsApp.
9. **Recap.**

**Edge cases:** re-installing on a new phone → new keys → contacts see "security code changed".

#### 1.3 The Always-On Connection (7 steps)
1. App opens → TLS-like **Noise Protocol** handshake with edge server. 🟢
2. Connection stays open; heartbeats keep it alive.
3. Server marks Alice **online** in presence.
4. App backgrounded → OS may kill the socket.
5. New message for a sleeping phone → `push` wakes it → app reconnects → pulls messages.
6. Bad network → reconnect with backoff.
7. Recap. *Key idea: one connection carries messages, receipts, typing, presence.*

---

### Module 02 — Messaging core

#### 2.1 Sending a Message (10 steps)
1. **Type & tap send** — bubble appears with a clock icon (pending).
2. **Saved locally first** — row written to Alice's `local_db` (status = pending).
3. **First message ever? Build a session** — Alice fetches Bob's public key bundle from `keys` (X3DH-style setup). 🟢
4. **Encrypt** — plaintext morphs into ciphertext with a per-message key (Double Ratchet). 🟢
5. **Upload over the connection** — ciphertext chip goes to `edge`.
6. **Server ack → single ✓** — server confirms receipt. 🟢 (tick meaning)
7. **Route** — `router` looks up which edge server Bob is connected to.
8. **Deliver** — chip reaches Bob; Bob decrypts and saves to his `local_db`.
9. **Server copy erased** — chip on server dissolves. *Key idea: delivered = gone from server.* 🟢
10. **Recap** with metric chips: hops, copies (server 0, Alice 1, Bob 1).

#### 2.2 When Bob Is Offline (9 steps)
1. Bob's phone is off (dimmed).
2. Alice sends → ✓ only.
3. Message parked in `offline_q`, encrypted. Countdown ring starts at **30 days**. 🟢
4. Push notification attempt — nothing happens (phone off).
5. **Fast-forward 3 days** — Bob turns on phone.
6. Reconnect → queue drains → message delivered in order.
7. Alice sees ✓✓.
8. **Alternate ending:** Bob never returns within 30 days → chip expires (red) and is deleted. 🟢
9. Recap. *Key idea: the server is a waiting room, not an archive.*

#### 2.3 Ticks: Sent, Delivered, Read (8 steps)
1. ✓ = reached server.
2. ✓✓ grey = reached Bob's device — Bob's phone sends a **delivery receipt** (another small message).
3. Bob opens chat → **read receipt** → ✓✓ blue.
4. Receipts are encrypted messages too.
5. **Read receipts turned off** → Bob sends no read receipt; Alice stays at grey ✓✓ (and Bob can't see Alice's either). Groups always send read receipts.
6. Groups: ✓✓ only when **all** members received; blue when all read; "Message info" shows per-person.
7. Multi-device: delivered when *any* of Bob's devices got it.
8. Recap.

#### 2.4 Typing, Online & Last Seen (6 steps)
1. Typing… indicator = tiny ephemeral signal, not stored.
2. Online status = presence updated by edge server.
3. Last seen = timestamp stored server-side. 🟢
4. Privacy settings filter who receives these.
5. "Hide online" option.
6. Recap. *Key idea: presence is metadata the server must know.*

#### 2.5 Message Ordering & Duplicates (7 steps) — ⚪ Model-heavy
1. Each message has a unique ID made on the phone.
2. Network drops → Alice retries → server sees same ID → no duplicate.
3. Messages can arrive out of order; ratchet handles it. 🟢
4. Chat shows by sender timestamp.
5. Clock skew problem.
6. Retries with backoff.
7. Recap. *Key idea: idempotent IDs make retries safe.*

#### 2.6 Replies, Reactions, Forwarding, Starring, Pinning (8 steps)
1. **Reply** — new message containing a reference to the original message ID.
2. **Reaction** — small message "emoji on msg-ID"; replacing/removing = another message.
3. **Forward** — message re-encrypted for new recipient; "Forwarded" label; "Forwarded many times" after a chain.
4. **Forwarding limits** for viral messages.
5. **Star** — local-only flag in your `local_db`.
6. **Pin message** in chat — synced to others as a control message with a duration.
7. **Archive / mute / pin chat** — local settings, synced across your own devices.
8. Recap. *Key idea: most features are "a tiny message that points at another message."*

---

### Module 03 — Where data lives

#### 3.1 The Data Map (9 steps)
Interactive table that lights up each store:

| Data | Alice's phone | WhatsApp servers | Bob's phone | Cloud backup |
|---|---|---|---|---|
| Message text | ✅ | ⏳ only until delivered (≤30 days) | ✅ | ✅ if backup on |
| Photos / videos | ✅ | 🔒 encrypted blob, temporary | ✅ | ✅ if included |
| Encryption private keys | ✅ | ❌ never | ✅ | ❌ (backup has own key) |
| Public keys | ✅ | ✅ | ✅ | — |
| Phone number, profile | ✅ | ✅ | partially | — |
| Who you message / when | — | ✅ metadata | — | — |
| Group membership | ✅ | ✅ | ✅ | — |
| Last seen / online | — | ✅ | shown if allowed | — |
| Starred, archived, muted | ✅ (synced to linked devices) | 🔒 encrypted app-state sync | — | ✅ |

Steps walk through each row with a highlight and a 🟢/🟡/⚪ badge.

#### 3.2 Inside the Phone (7 steps)
1. Local SQLite-style database: chats, messages, receipts.
2. Media folder on the device.
3. Database encrypted at rest by the OS / app.
4. "Clear chat" vs "Delete chat" → rows removed locally.
5. Storage manager — large files list.
6. Uninstall without backup = history gone.
7. Recap. *Key idea: your phone is the source of truth.*

#### 3.3 Inside the Servers (8 steps) — 🟡/⚪
1. Edge/chat servers hold connections (historically Erlang-based, very high connections per server). 🟡
2. Router & session tables (who is connected where). ⚪
3. Offline queue (encrypted, temporary). 🟢
4. Account/metadata store. 🟢
5. Key directory. 🟢
6. Media blob store + CDN. 🟢 (blob store) / ⚪ (CDN details)
7. Logs & abuse signals (metadata-based spam detection). 🟡
8. Recap.

---

### Module 04 — Media

#### 4.1 Sending a Photo (10 steps)
1. Pick photo → compressed on phone.
2. Random **media key** generated. 🟢
3. Photo encrypted (AES-CBC + HMAC) on the phone. 🟢
4. Encrypted blob uploaded to `blob` store (purple chip).
5. Blob store returns a pointer/URL.
6. Alice sends a normal E2E message containing: **key + hash + pointer**. 🟢
7. Bob receives the message, downloads the blob.
8. Bob verifies hash & MAC, decrypts, shows photo. 🟢
9. Server only ever saw scrambled bytes.
10. Recap. *Key idea: the server stores a locked box; the key travels inside the encrypted chat.*

#### 4.2 Forwarding & Popular Media (6 steps)
1. Bob forwards the photo to Carol.
2. No re-upload needed — the same encrypted blob is reused; a new message carries the key. 🟡
3. Blob kept encrypted for up to **30 days** to help forwards. 🟢
4. Expiry → re-upload needed for very old media.
5. "Media no longer available" when the sender's copy is gone.
6. Recap.

#### 4.3 Voice Notes, Documents, Stickers, Location (7 steps)
1. Voice note = audio blob (same flow).
2. Documents = same flow, larger limit.
3. Stickers = image blobs, often cached.
4. **Location** = coordinates inside an E2E message.
5. **Live location** = repeated encrypted updates for a set time. 🟢
6. Link previews generated on the sender's phone.
7. Recap.

#### 4.4 HD vs Standard, Auto-Download (5 steps)
1. Quality choice → different compression.
2. Auto-download rules (Wi-Fi / mobile data).
3. Thumbnail arrives first inside the message.
4. Full blob fetched on tap.
5. Recap.

---

### Module 05 — Deleting & editing

#### 5.1 Delete for Me (8 steps)
1. Alice long-presses → **Delete for me**.
2. Row removed from Alice's `local_db` (red dissolve).
3. **Nothing is sent** to the server or Bob.
4. Bob's copy is untouched.
5. Linked devices: deletion syncs to Alice's other devices via app-state sync. 🟢
6. Media file may stay in the gallery unless "Delete media" is checked.
7. Existing cloud backup still has it until the next backup runs.
8. Recap. *Key idea: local action, local effect.*

**Bonus:** "Undo" toast for a few seconds after Delete for me.

#### 5.2 Delete for Everyone (12 steps)
1. **A mistake** — message already on Bob's phone (blue ticks).
2. **Time window** — metric chip shows *about 2 days remaining*. 🟢 (Help Center)
3. **Tap Delete for everyone.**
4. **A revoke is a message** — Alice's phone sends an encrypted control message: *"revoke msg-ID 123"* (orange chip). ⚪ simplified
5. **Server routes it like any message** — server never had the original, so there's nothing to erase there.
6. **Bob's phone applies it** — finds msg-ID 123 in `local_db`, deletes content, bubble becomes *"This message was deleted."*
7. **Alice's side** — bubble shows *"You deleted this message."*
8. **Bob offline** — revoke waits in `offline_q` just behind the original; when Bob reconnects both arrive → Bob likely never sees the text.
9. **Bob on old app / failure** — revoke not applied; Alice is **not** told it failed. 🟢
10. **What it can't undo** — notification already shown, screenshots, copies in Bob's earlier backup, a forwarded copy to someone else, a quoted reply. 🟡
11. **Groups** — revoke fans out to every member (and admins can delete others' messages → "Deleted by admin").
12. **Recap** — counters: revokes sent / applied.

**Edge cases panel:**
- Time limit passed → only "Delete for me" shows.
- Deleting media for everyone also deletes it from recipients' chat (gallery copies may stay on some phones).
- Delete for me *by mistake* instead of everyone → can't upgrade it.

#### 5.3 Editing a Message (7 steps)
1. Long-press → Edit (time-limited, ~15 minutes). 🟢 verify
2. Phone sends an **edit message**: "msg-ID 123 → new text", encrypted.
3. Bob's phone replaces text, shows *"Edited"*.
4. Old text is not shown, but can't be pulled from notifications already displayed.
5. Offline recipient gets original + edit together.
6. Edit history not visible to recipients.
7. Recap. *Key idea: edit = revoke + replace, in one message.*

#### 5.4 Disappearing Messages (8 steps)
1. Chat setting: off / 24 hours / 7 days / 90 days. 🟢
2. Setting change is announced in chat (control message).
3. Each phone runs its own **timer** and deletes locally.
4. Server never stored them after delivery anyway.
5. Offline recipient: timer starts per device rules.
6. Kept messages ("Keep in chat") option.
7. What survives: screenshots, forwards, backups taken before expiry, quoted replies.
8. Recap. *Key idea: disappearing = scheduled Delete-for-everyone on every device.*

#### 5.5 View Once (7 steps)
1. Photo/video/voice marked view-once.
2. Same encrypted blob upload.
3. Bob opens once → media deleted from his device; can't forward/save/screenshot (screenshot blocked on supported devices). 🟢
4. Alice sees "Opened".
5. Unopened → expires after **14 days**. 🟢
6. Not included in backups.
7. Recap.

#### 5.6 Clear Chat, Delete Chat, Delete Account (8 steps)
1. **Clear chat** — all messages removed locally, chat stays.
2. **Delete chat** — chat removed locally.
3. Neither affects the other person.
4. **Delete account** — account info, profile, groups membership removed from servers; message history on your phone erased; not undoable. 🟢
5. Others keep their copies of your past messages.
6. Backups in your cloud are yours to delete.
7. Some data may be retained for legal/safety reasons. 🟢
8. Recap: comparison table of all delete types.

| Action | Your phone | Recipients | Server | Your backup |
|---|---|---|---|---|
| Delete for me | 🗑️ | unchanged | nothing to delete | until next backup |
| Delete for everyone | 🗑️ placeholder | 🗑️ placeholder (if applied) | routes revoke | until next backup |
| Edit | replaced | replaced | routes edit | updated next backup |
| Disappearing | auto 🗑️ | auto 🗑️ | — | not kept after expiry |
| View once | — | 🗑️ after open | blob expires | not backed up |
| Clear / Delete chat | 🗑️ | unchanged | — | until next backup |
| Delete account | 🗑️ all | unchanged | account removed | you delete it |

---

### Module 06 — Groups, Communities & Channels

#### 6.1 Group Messages with Sender Keys (10 steps)
1. Group of 4: Alice, Bob, Carol, Dave.
2. Naive way: encrypt 3 times (pairwise) — expensive for big groups.
3. **Sender Key**: Alice creates a group sending key, sends it once to each member over pairwise E2E sessions. 🟢
4. Now Alice encrypts each group message **once**.
5. Server does the **fan-out** — copies the ciphertext to each member. 🟢
6. Each member decrypts with Alice's sender key.
7. Offline member → their copy waits in queue.
8. Member leaves → keys rotated so they can't read new messages. 🟢
9. Ticks: per-member delivery & read in Message info.
10. Recap.

#### 6.2 Group Admin & Settings (7 steps)
1. Group metadata (name, members, admins) stored server-side. 🟢
2. Add/remove members → server updates list + system message.
3. Admin-only messages, admin approval to join.
4. Invite links (revocable).
5. Admin delete for everyone.
6. Group size limits.
7. Recap.

#### 6.3 Communities (5 steps)
1. Community = container of groups + announcement group.
2. Announcement fan-out to many members.
3. Members in different groups can't see each other's numbers in announcements.
4. Admin controls.
5. Recap.

#### 6.4 Channels (6 steps)
1. One-to-many broadcast, followers' numbers hidden.
2. **Not end-to-end encrypted** (public content). 🟢
3. Stored on servers for a limited time.
4. Reactions & polls counts.
5. Contrast with groups.
6. Recap.

#### 6.5 Broadcast Lists & Polls (5 steps)
1. Broadcast list = Alice's phone sends separate 1:1 messages.
2. Only people who saved Alice's number receive them.
3. Poll = special message; votes are encrypted messages back.
4. Results tallied on each phone.
5. Recap.

---

### Module 07 — Multi-device

#### 7.1 Linking a Device (9 steps)
1. Open WhatsApp Web → QR code.
2. Phone scans QR → link established.
3. Laptop gets **its own identity key**. 🟢
4. Phone signs the new device → contacts' phones trust it.
5. Recent history copied phone → laptop, end-to-end encrypted. 🟢
6. Phone can now go offline; laptop works independently.
7. Up to 4 linked devices (+ phone).
8. Unlinking / auto-unlink after inactivity.
9. Recap.

#### 7.2 Sending to Someone with 3 Devices (7 steps)
1. Bob has phone + laptop + tablet.
2. Alice's phone encrypts the message **once per device** ("client fan-out"). 🟢
3. Alice's own other devices also get a copy (so her laptop shows what she sent).
4. Server delivers each copy to its device.
5. Ticks: delivered when one device got it.
6. Deleting for everyone reaches all devices.
7. Recap. *Key idea: in E2E, every device is a separate recipient.*

#### 7.3 App-State Sync (5 steps)
1. Archived, muted, pinned, starred, contact names.
2. Encrypted "app state" patches synced between your devices. 🟢
3. Conflict resolution (last writer wins). ⚪
4. Server stores only encrypted blobs.
5. Recap.

---

### Module 08 — Calls

#### 8.1 Voice Call Setup (9 steps)
1. Alice taps call → call offer is an E2E message. 🟢
2. Push wakes Bob's phone; it rings.
3. Phones exchange network info (ICE-style candidates). ⚪
4. **Direct peer-to-peer path** if possible.
5. Otherwise via **relay** server.
6. Media encrypted with SRTP using a key from the E2E session. 🟢
7. Relay sees only encrypted packets.
8. Call ends → call log on phones; server keeps call metadata (time, duration). 🟢
9. Recap.

#### 8.2 Video, Group Calls & Bad Networks (7 steps)
1. Video = higher bitrate stream.
2. Adaptive bitrate on weak networks.
3. Group calls: streams through servers that forward packets (SFU-like). ⚪
4. Screen sharing.
5. "Silence unknown callers" & "Protect IP address in calls" (always relay). 🟢
6. Missed call → stored as a call log entry.
7. Recap.

---

### Module 09 — Status, presence & privacy

#### 9.1 Status Updates (8 steps)
1. Alice posts a photo status.
2. Media encrypted & uploaded like any media.
3. Key distributed to viewers like a group (sender-key style). 🟢
4. Audience: My contacts / except / only share with.
5. Viewers fetch & decrypt.
6. Viewed-by list goes back to Alice as receipts.
7. **Expires after 24 hours** → deleted from devices; blob expires. 🟢
8. Recap.

#### 9.2 Privacy Controls (7 steps)
1. Last seen & online — who can see.
2. Profile photo, About.
3. Read receipts on/off.
4. Groups: who can add me.
5. Block a contact → messages, calls, status from them are not delivered.
6. Report → recent messages from that chat sent to WhatsApp (by user choice). 🟢
7. Recap. *Key idea: privacy settings filter what the server shares; E2E protects content.*

---

### Module 10 — Backups & restore

#### 10.1 Chat Backup (9 steps)
1. Local database packaged into a backup file.
2. Uploaded to **Google Drive** (Android) or **iCloud** (iPhone) — the user's cloud, not WhatsApp's. 🟢
3. Without E2E backup: protected by cloud provider only.
4. **E2E encrypted backup**: backup encrypted with a random key. 🟢
5. Key protected by user **password** stored via a hardware security module (HSM) vault, or a **64-digit key** the user keeps. 🟢
6. Daily / weekly / monthly schedule.
7. Include videos toggle.
8. What deleted messages mean for backups (next backup overwrites).
9. Recap.

#### 10.2 New Phone, Restore & Transfer (7 steps)
1. Same number → verify SMS.
2. Restore from cloud backup (enter password/key if E2E).
3. Direct phone-to-phone transfer (QR, local network).
4. Android ↔ iPhone transfer.
5. New keys on new phone → "security code changed" for contacts.
6. Messages sent while switching wait in queue (≤30 days).
7. Recap.

#### 10.3 Chat Export (4 steps)
1. Export chat → text file (+ media).
2. Shared via any app — leaves WhatsApp's protection.
3. Privacy implications.
4. Recap.

---

### Module 11 — Security & trust

#### 11.1 End-to-End Encryption Explained (10 steps)
1. Lock & key analogy: public key = open padlock, private key = key.
2. Identity keys, signed pre-keys, one-time pre-keys. 🟢
3. Session setup (X3DH-style). 🟢
4. Double Ratchet: new key per message. 🟢
5. Forward secrecy: stealing today's key doesn't open yesterday's messages.
6. Server only sees envelopes: who → whom, when, size.
7. Transport encryption (Noise) on top. 🟢
8. What E2E does **not** hide: metadata.
9. Business chats: content may be handled by a business's provider.
10. Recap.

#### 11.2 Security Codes & Key Changes (6 steps)
1. Each chat has a safety number / QR.
2. Scan to verify in person.
3. Reinstall/new phone → key change notice.
4. Key transparency (auditable key directory). 🟡 verify
5. Why warnings matter (man-in-the-middle).
6. Recap.

#### 11.3 Account Protection (6 steps)
1. SMS OTP risks (SIM swap).
2. Two-step verification PIN.
3. Passkeys / email for account recovery.
4. Linked-device alerts.
5. Spam & abuse detection from metadata and user reports. 🟡
6. Recap.

---

### Module 12 — Scale & the whole system

#### 12.1 Numbers that Matter (6 steps) — napkin math
1. Billions of users, many billions of messages per day. 🟡
2. Average message size → bandwidth estimate.
3. Connections per server (historic "~2M per box" talks). 🟡
4. Offline queue size estimate.
5. Media dominates bytes.
6. Recap.

#### 12.2 Scaling the Connection Layer (8 steps) — ⚪
1. Millions of persistent connections → edge servers.
2. Load balancer assigns phones to edge servers.
3. Session registry: user → server.
4. Server dies → phones reconnect elsewhere.
5. Regions & data centers.
6. Sharding users by ID.
7. Backpressure when a region is overloaded.
8. Recap.

#### 12.3 Design WhatsApp in an Interview (12 steps)
1. Requirements: 1:1, groups, media, receipts, presence, offline, E2E.
2. Non-functional: low latency, high availability, durability until delivery.
3. API: connect, send, ack, receipts.
4. Data model: users, devices, groups, queue.
5. HLD diagram.
6. Message flow (online).
7. Message flow (offline).
8. Groups fan-out.
9. Media path.
10. Scaling & failure handling.
11. Trade-offs (store-and-forward vs server history like other apps).
12. Recap: full system map.

---

## 9. Interactive "What if?" playground

A sandbox with Alice, Bob (+ linked laptop), Carol, and the servers. Users toggle conditions and press **Run**:

| Toggle | Options |
|---|---|
| Bob online | on / off / comes back after N days |
| Bob read receipts | on / off |
| Bob devices | phone / phone + laptop |
| Chat type | 1:1 / group |
| Disappearing | off / 24h / 7d / 90d |
| Action | send text / send photo / view once / edit / delete for me / delete for everyone |
| Time since sent | slider 0 → 3 days (shows when "delete for everyone" disappears) |
| Backup | none / before delete / after delete |

**Output panel:** live data map — where every copy of the message exists right now (Alice phone, Bob phone, Bob laptop, server queue, blob store, backup), with ✓/✓✓/blue ticks and the final bubble text on each device.

Example scenario cards:
- "Bob is offline, Alice deletes for everyone after 1 hour, Bob returns."
- "Bob already backed up, then Alice deletes for everyone."
- "Disappearing 24h, Bob forwards to Carol before expiry."

---

## 10. Practice quizzes

5 questions per module, multiple choice with explanations. Samples:

1. **After Bob's phone receives a message, where does WhatsApp keep a copy?**
   a) Server for 30 days b) Server forever c) **Nowhere on the server** d) Only in backups
2. **Alice uses Delete for everyone while Bob's phone is off. What most likely happens?**
   a) Server erases the message b) **The revoke queues and is applied when Bob reconnects** c) Nothing d) Bob gets an error
3. **Why does a group message use Sender Keys?**
   **To encrypt once and let the server fan out the same ciphertext.**
4. **What can WhatsApp see when you send a photo?**
   **Encrypted bytes, size, who sent to whom, when — not the image.**
5. **What does single grey ✓ mean?** **Reached WhatsApp's server.**

---

## 11. Cheatsheets

One-page printable cards:
- **Ticks & receipts**
- **All delete types** (table from 5.6)
- **Data map** (table from 3.1)
- **Encryption terms** — identity key, pre-key, session, ratchet, sender key, media key
- **Time limits** — delete for everyone ~2 days, edit ~15 min, undelivered ≤30 days, view-once unopened 14 days, status 24 h, disappearing 24h/7d/90d (each with "last verified" date)

---

## 12. Tech stack & file structure

| Layer | Choice |
|---|---|
| Framework | React + Vite (or vanilla + Web Components for a single-file build) |
| Diagrams | SVG with isometric helper functions |
| Animation | GSAP timelines or Framer Motion; one timeline per step |
| State | Zustand / simple store; progress in `localStorage` (try/catch) |
| Content | JSON/MDX lesson files (format in §7) |
| Search | Fuse.js over lesson titles & step text |
| Hosting | Static (Vercel / Netlify / GitHub Pages) |
| Accessibility | Keyboard nav, ARIA live region for step text, reduced-motion mode, colour + icon for every flow |

```
/src
  /engine
    iso.ts            # isometric projection helpers
    actors.tsx        # Phone, Server, Cylinder, Cloud, Vault…
    primitives.ts     # send, encrypt, store, erase, fanout, tick…
    player.tsx        # step player, timeline, replay/pause
  /ui
    Sidebar.tsx  StepPanel.tsx  MetricChips.tsx  Legend.tsx  SearchDialog.tsx
  /lessons
    01-foundations/*.json
    02-messaging/*.json
    … 12-scale/*.json
  /playground
    Playground.tsx  scenarioEngine.ts
  /quizzes/*.json
  /cheatsheets/*.mdx
  theme.css          # tokens from §3.1
```

---

## 13. Build plan

| Phase | Scope | Output |
|---|---|---|
| 1 | Engine + theme + layout + Module 01 | Working shell, 3 lessons |
| 2 | Module 02 (Messaging) + Module 05 (Deleting) | Core 12 lessons — the most-asked questions |
| 3 | Modules 03, 04 (Data, Media) | Data map + media flow |
| 4 | Modules 06, 07 (Groups, Multi-device) | Fan-out lessons |
| 5 | Modules 08–10 (Calls, Status, Backups) | |
| 6 | Modules 11–12 (Security, Scale) | Interview lesson |
| 7 | Playground, quizzes, cheatsheets, search, mobile polish | |
| 8 | Fact re-check against Help Center & whitepaper, badges, "last verified" dates | Release |

**Definition of done for every lesson:** all steps animate forward and back, every step has a badge, text ≤ 120 words per step, works on mobile, reduced-motion tested.

---

## 14. Sources

- WhatsApp Encryption Overview (technical whitepaper) — https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
- WhatsApp Privacy Policy — https://www.whatsapp.com/legal/privacy-policy
- WhatsApp Help Center: How to delete messages — https://faq.whatsapp.com/1370476507114859
- WhatsApp Blog: Deleting messages for everyone — https://blog.whatsapp.com/deleting-messages-for-everyone
- Albrecht, Dowling, Jones — *Formal Analysis of Multi-Device Group Messaging in WhatsApp* (2025) — https://eprint.iacr.org/2025/794
- Style reference: Designed to Scale — https://designed-to-scale.vercel.app/

*Independent educational project. Not affiliated with or endorsed by WhatsApp or Meta.*
