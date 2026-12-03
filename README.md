# Inside a Chat App

**Live course:** https://sandeepbangaru17.github.io/inside-a-chat-app/

An interactive, step-through course on how a WhatsApp-style chat app works under the hood: where messages live, how they travel, how they are encrypted, stored and deleted. 12 modules, 43 lessons. Each lesson is an animated isometric diagram with a step panel.

## What's inside

| Section | What it does |
|---|---|
| **Learn** | 43 step-by-step lessons, from sending a message to scaling to billions of connections. Progress is saved in your browser. |
| **What if?** | A playground. Change one condition (offline, deleted, edited, view once, group, backup, disappearing timer, linked laptop) and see every copy of the message that exists afterwards. |
| **Practice** | Five questions per module, shuffled on every attempt, each with an explanation and a link back to the lesson. |
| **Cheatsheets** | Printable reference cards: ticks, every way to delete, the data map, encryption terms, time limits. |
| **Search** | `Ctrl K` or `/` searches every lesson step and cheatsheet and jumps straight to the match. |
| **Sources** | Every specific fact checked against official sources, with the result and the date. |

## Accuracy

Every step carries a badge:

- **Documented**: stated by WhatsApp (security whitepaper, privacy policy, Help Center)
- **Widely reported**: engineering talks, research papers, reputable reporting
- **Model**: a simplification to teach the idea (internal server design is not public)

Product limits change. The course's numbers were last checked against the Help Center, the privacy policy and the encryption whitepaper (v10, Oct 2026) on **2026-12-03**. The full list of checked claims and their sources is on the in-app [Sources page](https://sandeepbangaru17.github.io/inside-a-chat-app/#/sources) and in [`src/content/sources.ts`](src/content/sources.ts). If something is out of date, the official Help Center wins. Corrections are welcome.

The original course plan is in [whatsapp-system-design-simulator.md](whatsapp-system-design-simulator.md).

## Develop

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

No runtime dependencies beyond React. Everything is static and works offline once loaded.

**Links:** `#/lesson/1.1` opens a lesson and `#/lesson/1.1/4` opens step 4 (the address follows the step you're on). Other sections are `#/whatif`, `#/practice`, `#/practice/05`, `#/cheatsheets` and `#/sources`.

**Keyboard:** ← → steps, `R` replay, `Space` pause, `Ctrl K` or `/` search.

## Project layout

```
src/
  engine/        isometric projection, actor drawings, diagram + animation timeline, types
  content/
    lessons/     one file per lesson (picked up automatically), plus shared cast/stages
    curriculum.ts  modules and lesson order
    quizzes.ts     practice questions
    cheatsheets.ts reference cards
    whatif.ts      the What if? model: settings in, copies + story + diagram out
    sources.ts     official sources and the result of each fact check
  ui/            pages and components (lesson view, step panel, What if?, practice, search…)
  lib/           hash routing, search index, progress and theme (localStorage with safe fallbacks)
  styles/        theme tokens (light/dark), layout, diagram
```

**Adding a lesson:** create `src/content/lessons/<id>-<slug>.ts` (e.g. `05-2-delete-for-everyone.ts` for lesson 5.2) exporting a `Lesson`. Files in that folder are registered automatically and each loads on demand as its own small chunk. Menus read titles and step counts from `curriculum.ts` without loading lessons, so keep that entry's title and step count in line with the file; the dev server warns in the console if they drift. If the lesson states a specific limit or number, add a check for it to `sources.ts` so it appears on the Sources page.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes to GitHub Pages. In the repository settings, set **Pages → Source** to **GitHub Actions**. The build uses a relative base path, so it works under any repository name.

---

Independent educational project. Not affiliated with or endorsed by WhatsApp or Meta.
